import React from 'react';
import { useTheme } from '../../ThemeContext';
import { Colors } from '../../theme';
import { View, Text, StyleSheet, ScrollView, Pressable, SafeAreaView , useColorScheme} from "react-native";
import { Image } from 'expo-image';
import { FontAwesome5, Feather } from '@expo/vector-icons';
import { useSurvey } from '../../SurveyContext';
import { router, useLocalSearchParams } from 'expo-router';

export default function SurveyDetailScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { id } = useLocalSearchParams();
    const { surveys } = useSurvey();
    
    const survey = surveys.find(s => s.id === id);

    if (!survey) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={[styles.content, { flex: 1, justifyContent: 'center', alignItems: 'center' }]}>
                    <Feather name="file-minus" size={40} color="#9CA3AF" />
                    <Text style={[styles.title, { marginTop: 15 }]}>Survey Not Found</Text>
                    <Pressable style={[styles.submitBtn, { marginTop: 20, width: '100%' }]} onPress={() => router.back()}>
                        <Text style={styles.btnText}>Go Back</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <Feather name="arrow-left" size={24} color="#111827" />
                    </Pressable>
                    <View>
                        <Text style={styles.title}>Survey Details</Text>
                        <Text style={styles.subtitle}>ID: {survey.id}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>General Details</Text>
                    <View style={styles.row}>
                        <Text style={styles.label}>Site Name:</Text>
                        <Text style={styles.value}>{survey.siteName || 'Not Provided'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Client:</Text>
                        <Text style={styles.value}>{survey.clientName || 'Not Provided'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Priority:</Text>
                        <Text style={styles.value}>{survey.priority || 'Not Provided'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Date:</Text>
                        <Text style={styles.value}>{new Date(survey.date).toLocaleDateString()}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Desc:</Text>
                        <Text style={styles.value}>{survey.description || 'None'}</Text>
                    </View>
                </View>

                {survey.images && survey.images.length > 0 && (
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Photos ({survey.images.length})</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {survey.images.map((uri, index) => (
                                <Image key={index} source={{ uri }} style={[styles.image, { width: 200, height: 200, marginRight: 10, borderRadius: 12 }]} />
                            ))}
                        </ScrollView>
                    </View>
                )}

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Contact</Text>
                    <Text style={styles.value}>{survey.contact ? `${survey.contact.name} (${survey.contact.number})` : 'No contact selected'}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Location</Text>
                    {survey.location ? (
                        <>
                            {survey.location.address && (
                                <Text style={[styles.value, { marginBottom: 10, fontWeight: 'bold' }]}>
                                    {survey.location.address}
                                </Text>
                            )}
                            <Text style={styles.value}>
                                Lat: {survey.location.latitude.toFixed(6)}
                                {'\n'}Lng: {survey.location.longitude.toFixed(6)}
                            </Text>
                        </>
                    ) : (
                        <Text style={styles.value}>No location added</Text>
                    )}
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Notes</Text>
                    <Text style={styles.value}>{survey.notes || 'No notes added'}</Text>
                </View>
            </ScrollView>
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
        marginBottom: 20,
        gap: 15,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 2 },
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: colors.text,
    },
    subtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 2,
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
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#2563EB",
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: colors.input,
        paddingBottom: 8,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    label: {
        width: 90,
        fontWeight: "600",
        color: colors.textSecondary,
    },
    value: {
        flex: 1,
        color: colors.text,
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 12,
    },
    submitBtn: {
        backgroundColor: "#2563EB",
        height: 55,
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    btnText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "700",
    }
});
