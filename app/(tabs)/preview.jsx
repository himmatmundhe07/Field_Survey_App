import React from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, ScrollView, Pressable, SafeAreaView, Alert , useColorScheme} from "react-native";
import { Image } from 'expo-image';
import { FontAwesome5, Feather } from '@expo/vector-icons';
import { useSurvey } from '../SurveyContext';
import { router } from 'expo-router';

export default function PreviewScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { currentSurvey, submitSurvey } = useSurvey();

    const handleSubmit = () => {
        if (!currentSurvey.siteName || !currentSurvey.clientName) {
            Alert.alert("Missing Details", "Site Name and Client Name are required.");
            return;
        }
        submitSurvey();
        Alert.alert("Success", "Survey submitted successfully!", [
            { text: "OK", onPress: () => router.push('/(tabs)') }
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Survey Preview</Text>
                <Text style={styles.subtitle}>Review your data before submitting.</Text>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>General Details</Text>
                    <View style={styles.row}>
                        <Text style={styles.label}>Site Name:</Text>
                        <Text style={styles.value}>{currentSurvey.siteName || 'Not Provided'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Client:</Text>
                        <Text style={styles.value}>{currentSurvey.clientName || 'Not Provided'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Priority:</Text>
                        <Text style={styles.value}>{currentSurvey.priority || 'Not Provided'}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Date:</Text>
                        <Text style={styles.value}>{currentSurvey.date?.toLocaleDateString()}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Desc:</Text>
                        <Text style={styles.value}>{currentSurvey.description || 'None'}</Text>
                    </View>
                </View>

                {currentSurvey.images && currentSurvey.images.length > 0 && (
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Photos ({currentSurvey.images.length})</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {currentSurvey.images.map((uri, index) => (
                                <Image key={index} source={{ uri }} style={[styles.image, { width: 200, height: 200, marginRight: 10, borderRadius: 12 }]} />
                            ))}
                        </ScrollView>
                    </View>
                )}

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Contact</Text>
                    <Text style={styles.value}>{currentSurvey.contact ? `${currentSurvey.contact.name} (${currentSurvey.contact.number})` : 'No contact selected'}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Location</Text>
                    {currentSurvey.location ? (
                        <>
                            {currentSurvey.location.address && (
                                <Text style={[styles.value, { marginBottom: 10, fontWeight: 'bold' }]}>
                                    {currentSurvey.location.address}
                                </Text>
                            )}
                            <Text style={styles.value}>
                                Lat: {currentSurvey.location.latitude.toFixed(6)}
                                {'\n'}Lng: {currentSurvey.location.longitude.toFixed(6)}
                            </Text>
                        </>
                    ) : (
                        <Text style={styles.value}>No location added</Text>
                    )}
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Notes</Text>
                    <Text style={styles.value}>{currentSurvey.notes || 'No notes added'}</Text>
                </View>

                <View style={styles.actionRow}>
                    <Pressable style={styles.editBtn} onPress={() => router.back()}>
                        <Feather name="edit" size={18} color="#FFF" />
                        <Text style={styles.btnText}>Edit</Text>
                    </Pressable>

                    <Pressable style={styles.submitBtn} onPress={handleSubmit}>
                        <Feather name="check-circle" size={18} color="#FFF" />
                        <Text style={styles.btnText}>Submit Survey</Text>
                    </Pressable>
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
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: colors.text,
    },
    subtitle: {
        fontSize: 15,
        color: colors.textSecondary,
        marginTop: 4,
        marginBottom: 20,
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
    actionRow: {
        flexDirection: 'row',
        gap: 15,
        marginTop: 10,
        marginBottom: 30,
    },
    editBtn: {
        flex: 1,
        backgroundColor: colors.textSecondary,
        height: 55,
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    submitBtn: {
        flex: 2,
        backgroundColor: "#10B981",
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
