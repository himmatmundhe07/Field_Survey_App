import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, TextInput, Pressable, Alert, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform , useColorScheme} from "react-native";
import * as Clipboard from 'expo-clipboard';
import { FontAwesome5, Feather } from '@expo/vector-icons';
import { useSurvey } from '../SurveyContext';
import { router } from 'expo-router';

export default function ClipboardScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { currentSurvey, updateSurveyField } = useSurvey();
    const [notes, setNotes] = useState(currentSurvey?.notes || '');

    React.useEffect(() => {
        setNotes(currentSurvey?.notes || '');
    }, [currentSurvey?.notes]);

    const copyData = async (type) => {
        let textToCopy = '';
        if (type === 'id') {
            // Assume random ID for preview if not submitted
            textToCopy = currentSurvey.id || `SURV-${Date.now().toString().slice(-6)}`;
        } else if (type === 'contact') {
            textToCopy = currentSurvey.contact?.number || 'No Contact Number';
        } else if (type === 'location') {
            textToCopy = currentSurvey.location 
                ? `${currentSurvey.location.latitude}, ${currentSurvey.location.longitude}`
                : 'No Location';
        }

        await Clipboard.setStringAsync(textToCopy);
        Alert.alert("Copied!", `${textToCopy} copied to clipboard.`);
    };

    const pasteNotes = async () => {
        const text = await Clipboard.getStringAsync();
        if (text) {
            setNotes(prev => prev ? `${prev}\n${text}` : text);
        } else {
            Alert.alert("Clipboard Empty", "Nothing to paste.");
        }
    };

    const clearClipboard = async () => {
        await Clipboard.setStringAsync('');
        Alert.alert("Cleared", "Clipboard data has been cleared.");
    };

    const saveNotes = () => {
        updateSurveyField('notes', notes);
        router.push('/(tabs)/preview');
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView 
                style={{ flex: 1 }} 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.header}>
                        <View style={styles.iconContainer}>
                            <FontAwesome5 name="clipboard-list" size={30} color="#2563EB" />
                        </View>
                        <View>
                            <Text style={styles.title}>Clipboard & Notes</Text>
                            <Text style={styles.subtitle}>Copy data or add survey notes</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Quick Copy</Text>
                        
                        <Pressable style={styles.copyCard} onPress={() => copyData('id')}>
                            <View style={styles.copyLeft}>
                                <FontAwesome5 name="hashtag" size={20} color="#6B7280" />
                                <View style={styles.copyTextContainer}>
                                    <Text style={styles.copyLabel}>Survey ID</Text>
                                    <Text style={styles.copyValue}>
                                        {currentSurvey.id || 'Not Generated'}
                                    </Text>
                                </View>
                            </View>
                            <Feather name="copy" size={20} color="#2563EB" />
                        </Pressable>

                        <Pressable style={styles.copyCard} onPress={() => copyData('contact')}>
                            <View style={styles.copyLeft}>
                                <FontAwesome5 name="phone" size={20} color="#6B7280" />
                                <View style={styles.copyTextContainer}>
                                    <Text style={styles.copyLabel}>Contact Number</Text>
                                    <Text style={styles.copyValue}>
                                        {currentSurvey.contact?.number || 'No Contact'}
                                    </Text>
                                </View>
                            </View>
                            <Feather name="copy" size={20} color="#2563EB" />
                        </Pressable>

                        <Pressable style={styles.copyCard} onPress={() => copyData('location')}>
                            <View style={styles.copyLeft}>
                                <FontAwesome5 name="map-marker-alt" size={20} color="#6B7280" />
                                <View style={styles.copyTextContainer}>
                                    <Text style={styles.copyLabel}>Coordinates</Text>
                                    <Text style={styles.copyValue}>
                                        {currentSurvey.location 
                                            ? `${currentSurvey.location.latitude.toFixed(4)}, ${currentSurvey.location.longitude.toFixed(4)}`
                                            : 'No Location'}
                                    </Text>
                                </View>
                            </View>
                            <Feather name="copy" size={20} color="#2563EB" />
                        </Pressable>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.notesHeader}>
                            <Text style={styles.sectionTitle}>Field Notes</Text>
                            <Pressable style={styles.pasteBtn} onPress={pasteNotes}>
                                <Feather name="clipboard" size={16} color="#4B5563" />
                                <Text style={styles.pasteText}>Paste</Text>
                            </Pressable>
                        </View>
                        
                        <TextInput
                            style={styles.notesInput}
                            placeholder="Type or paste any additional observations here..."
                            multiline
                            numberOfLines={6}
                            value={notes}
                            onChangeText={setNotes}
                            textAlignVertical="top"
                        />
                        
                        {notes.length > 0 && (
                            <Pressable style={styles.clearBtn} onPress={() => setNotes('')}>
                                <Text style={styles.clearText}>Clear Notes</Text>
                            </Pressable>
                        )}
                    </View>

                    <Pressable style={styles.saveBtn} onPress={saveNotes}>
                        <Feather name="eye" size={20} color="#FFF" />
                        <Text style={styles.saveBtnText}>Preview Survey</Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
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
        marginTop: 10,
    },
    subtitle: {
        fontSize: 15,
        color: colors.textSecondary,
        marginTop: 6,
        marginBottom: 25,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: colors.text,
        marginBottom: 15,
    },
    copyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.input,
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    copyLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    copyTextContainer: {
        marginLeft: 15,
        flex: 1,
    },
    copyLabel: {
        fontSize: 12,
        color: colors.textSecondary,
        fontWeight: "600",
        textTransform: 'uppercase',
    },
    copyValue: {
        fontSize: 15,
        color: colors.text,
        fontWeight: "500",
        marginTop: 4,
    },
    notesHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    pasteBtn: {
        backgroundColor: "#2563EB",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    pasteText: {
        color: "#FFF",
        fontWeight: "600",
        fontSize: 14,
    },
    notesInput: {
        backgroundColor: colors.input,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 15,
        minHeight: 120,
        fontSize: 16,
        color: colors.text,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 15,
    },
    clearBtn: {
        backgroundColor: "#EF4444",
        height: 55,
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
    },
    clearText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "600",
    },
    saveBtn: {
        backgroundColor: "#10B981",
        height: 58,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
        gap: 8,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
    },
    saveBtnText: {
        color: "#FFF",
        fontSize: 17,
        fontWeight: "700",
    }
});
