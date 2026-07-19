import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, Alert, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform , useColorScheme} from "react-native";
import { FontAwesome5, Feather } from '@expo/vector-icons';
import { useSurvey } from '../SurveyContext';
import { router } from 'expo-router';

export default function HistoryScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { surveys, deleteSurvey } = useSurvey();
    const [searchQuery, setSearchQuery] = useState('');
    const [filterPriority, setFilterPriority] = useState('All');

    const priorities = ['All', 'High', 'Medium', 'Low'];

    const filteredSurveys = surveys.filter(survey => {
        const matchesSearch = survey.siteName?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              survey.clientName?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPriority = filterPriority === 'All' || survey.priority === filterPriority;
        return matchesSearch && matchesPriority;
    });

    const handleDelete = (id) => {
        Alert.alert(
            "Delete Survey",
            "Are you sure you want to delete this survey record?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: () => deleteSurvey(id) }
            ]
        );
    };

    const showDetails = (survey) => {
        router.push(`/(tabs)/survey/${survey.id}`);
    };

    const getPriorityColor = (priority) => {
        if (priority === 'High') return '#EF4444';
        if (priority === 'Medium') return '#F59E0B';
        if (priority === 'Low') return '#10B981';
        return '#6B7280';
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.cardTitle}>{item.siteName}</Text>
                    <Text style={styles.cardSubtitle}>{item.clientName}</Text>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) + '20' }]}>
                    <Text style={[styles.priorityText, { color: getPriorityColor(item.priority) }]}>{item.priority}</Text>
                </View>
            </View>
            <View style={styles.cardFooter}>
                <Text style={styles.dateText}>{new Date(item.submittedAt).toLocaleString()}</Text>
                <View style={styles.actions}>
                    <Pressable style={styles.actionBtn} onPress={() => showDetails(item)}>
                        <Feather name="eye" size={18} color="#2563EB" />
                    </Pressable>
                    <Pressable style={styles.actionBtn} onPress={() => handleDelete(item.id)}>
                        <Feather name="trash-2" size={18} color="#EF4444" />
                    </Pressable>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView 
                style={{ flex: 1 }} 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Survey History</Text>
                </View>

                <View style={styles.searchContainer}>
                    <Feather name="search" size={20} color="#9CA3AF" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by Site or Client..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <Pressable onPress={() => setSearchQuery('')}>
                            <Feather name="x-circle" size={20} color="#9CA3AF" />
                        </Pressable>
                    )}
                </View>

                <View style={styles.filterContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {priorities.map(p => (
                            <Pressable 
                                key={p} 
                                style={[styles.filterChip, filterPriority === p && styles.filterChipActive]}
                                onPress={() => setFilterPriority(p)}
                            >
                                <Text style={[styles.filterText, filterPriority === p && styles.filterTextActive]}>{p}</Text>
                            </Pressable>
                        ))}
                    </ScrollView>
                </View>

                {filteredSurveys.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <FontAwesome5 name="clipboard-list" size={50} color="#D1D5DB" />
                        <Text style={styles.emptyText}>No surveys found</Text>
                    </View>
                ) : (
                    <FlatList
                        data={filteredSurveys}
                        keyExtractor={item => item.id}
                        renderItem={renderItem}
                        contentContainerStyle={styles.list}
                    />
                )}
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        padding: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: colors.text,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        marginHorizontal: 20,
        marginBottom: 15,
        borderRadius: 16,
        paddingHorizontal: 15,
        height: 50,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: colors.text,
    },
    filterContainer: {
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: colors.border,
        borderRadius: 20,
        marginRight: 10,
    },
    filterChipActive: {
        backgroundColor: "#2563EB",
    },
    filterText: {
        color: "#4B5563",
        fontWeight: "600",
    },
    filterTextActive: {
        color: "#FFF",
    },
    list: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 15,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        borderBottomWidth: 1,
        borderBottomColor: colors.input,
        paddingBottom: 12,
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: colors.text,
    },
    cardSubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
    },
    priorityBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    priorityText: {
        fontWeight: "700",
        fontSize: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 12,
        color: colors.icon,
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
    },
    actionBtn: {
        padding: 6,
        backgroundColor: colors.input,
        borderRadius: 8,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        marginTop: 15,
        fontSize: 16,
        color: colors.textSecondary,
    }
});
