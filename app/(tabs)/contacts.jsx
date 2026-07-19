import React, { useState, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, RefreshControl, Alert, SafeAreaView, ActivityIndicator, KeyboardAvoidingView, Platform , useColorScheme} from "react-native";
import * as Contacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { FontAwesome5, Feather } from '@expo/vector-icons';
import { useSurvey } from '../SurveyContext';
import { router } from 'expo-router';

export default function ContactsScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { updateSurveyField } = useSurvey();
    const [contacts, setContacts] = useState([]);
    const [filteredContacts, setFilteredContacts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadContacts = async () => {
        try {
            const { status } = await Contacts.requestPermissionsAsync();
            if (status === 'granted') {
                const { data } = await Contacts.getContactsAsync({
                    fields: [Contacts.Fields.PhoneNumbers],
                    sort: Contacts.SortTypes.FirstName,
                });

                if (data.length > 0) {
                    setContacts(data);
                    setFilteredContacts(data);
                }
            } else {
                Alert.alert("Permission Denied", "Cannot access contacts.");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadContacts();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadContacts();
    };

    const handleSearch = (text) => {
        setSearchQuery(text);
        if (text) {
            const filtered = contacts.filter(c => c.name?.toLowerCase().includes(text.toLowerCase()));
            setFilteredContacts(filtered);
        } else {
            setFilteredContacts(contacts);
        }
    };

    const copyNumber = async (number) => {
        if (number) {
            await Clipboard.setStringAsync(number);
            Alert.alert("Copied!", `Number ${number} copied to clipboard.`);
        }
    };

    const selectContact = (contact) => {
        const number = contact.phoneNumbers?.[0]?.number || 'No Number';
        updateSurveyField('contact', { name: contact.name, number });
        router.push('/(tabs)/clipboard');
    };

    const renderItem = ({ item }) => {
        const initial = item.name ? item.name.charAt(0).toUpperCase() : '?';
        const number = item.phoneNumbers && item.phoneNumbers.length > 0 ? item.phoneNumbers[0].number : 'No Number';
        
        // Generate a consistent color based on the name
        const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'];
        const colorIndex = item.name ? item.name.charCodeAt(0) % colors.length : 0;
        const avatarColor = colors[colorIndex];

        return (
            <Pressable style={({ pressed }) => [styles.contactCard, pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] }]} onPress={() => selectContact(item)}>
                <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
                    <Text style={styles.avatarText}>{initial}</Text>
                </View>
                <View style={styles.contactInfo}>
                    <Text style={styles.contactName} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.contactNumber}>{number}</Text>
                </View>
                <Pressable style={styles.copyBtn} onPress={() => copyNumber(item.phoneNumbers?.[0]?.number)}>
                    <View style={styles.copyBtnInner}>
                        <Feather name="copy" size={18} color="#2563EB" />
                    </View>
                </Pressable>
            </Pressable>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView 
                style={{ flex: 1 }} 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Contacts</Text>
                    <Pressable style={styles.refreshBtn} onPress={loadContacts}>
                        <Feather name="refresh-cw" size={20} color="#2563EB" />
                    </Pressable>
                </View>

                <View style={styles.searchContainer}>
                    <Feather name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search contacts..."
                        value={searchQuery}
                        onChangeText={handleSearch}
                        placeholderTextColor="#9CA3AF"
                    />
                    {searchQuery.length > 0 && (
                        <Pressable onPress={() => handleSearch('')}>
                            <Feather name="x-circle" size={20} color="#9CA3AF" />
                        </Pressable>
                    )}
                </View>

                <View style={styles.statsContainer}>
                    <Text style={styles.statsText}>{filteredContacts.length} Contacts Found</Text>
                </View>

                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color="#2563EB" />
                    </View>
                ) : filteredContacts.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <FontAwesome5 name="user-slash" size={40} color="#D1D5DB" />
                        <Text style={styles.emptyText}>No contacts found</Text>
                        <Text style={styles.emptySubtext}>Try a different search or grant permissions.</Text>
                    </View>
                ) : (
                    <FlatList
                        data={filteredContacts}
                        keyExtractor={(item) => item.id || Math.random().toString()}
                        renderItem={renderItem}
                        contentContainerStyle={styles.listContent}
                        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadContacts} />}
                    />
                )}
                
                <View style={styles.footer}>
                    <Pressable 
                        style={styles.nextBtn} 
                        onPress={() => router.push('/(tabs)/clipboard')}
                    >
                        <Text style={styles.nextBtnText}>Next Step: Clipboard</Text>
                        <Feather name="arrow-right" size={20} color="#FFF" />
                    </Pressable>
                </View>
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
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: colors.text,
        marginRight: 12,
    },
    counterBadge: {
        backgroundColor: "#E0E7FF",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    counterText: {
        color: "#4338CA",
        fontWeight: "700",
        fontSize: 14,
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
    list: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    contactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        padding: 15,
        borderRadius: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    avatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: "#2563EB",
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarText: {
        color: "#FFF",
        fontSize: 20,
        fontWeight: "600",
    },
    contactInfo: {
        flex: 1,
    },
    contactName: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.text,
    },
    contactNumber: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
    },
    copyBtn: {
        padding: 5,
    },
    copyBtnInner: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        marginTop: 15,
        fontSize: 16,
        color: colors.textSecondary,
    },
    nextButton: {
        backgroundColor: "#2563EB",
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: "center",
        justifyContent: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    nextButtonText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "700",
    }
});
