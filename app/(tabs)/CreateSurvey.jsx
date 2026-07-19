import React, { useState } from "react";
import { Colors } from '../theme';
import { useTheme } from '../ThemeContext';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    ScrollView,
    Alert,
    useColorScheme,
    KeyboardAvoidingView,
    Platform
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { FontAwesome5, Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSurvey } from '../SurveyContext';
import { router } from "expo-router";

const CreateSurvey = () => {
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);

    const { currentSurvey, updateSurveyField } = useSurvey();
    const [siteName, setSiteName] = useState(currentSurvey?.siteName || "");
    const [clientName, setClientName] = useState(currentSurvey?.clientName || "");
    const [description, setDescription] = useState(currentSurvey?.description || "");
    const [priority, setPriority] = useState(currentSurvey?.priority || "");
    const [date, setDate] = useState(currentSurvey?.date || new Date());
    
    React.useEffect(() => {
        setSiteName(currentSurvey?.siteName || "");
        setClientName(currentSurvey?.clientName || "");
        setDescription(currentSurvey?.description || "");
        setPriority(currentSurvey?.priority || "");
        setDate(currentSurvey?.date || new Date());
    }, [currentSurvey]);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const validateForm = () => {
        if (!siteName.trim()) {
            Alert.alert("Validation", "Please enter Site Name");
            return;
        }

        if (!clientName.trim()) {
            Alert.alert("Validation", "Please enter Client Name");
            return;
        }

        if (!description.trim()) {
            Alert.alert("Validation", "Please enter Description");
            return;
        }

        if (!priority) {
            Alert.alert("Validation", "Please select Priority");
            return;
        }

        updateSurveyField('siteName', siteName);
        updateSurveyField('clientName', clientName);
        updateSurveyField('description', description);
        updateSurveyField('priority', priority);
        updateSurveyField('date', date);

        router.push('/(tabs)/camera');
    };

    const formattedDate = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    style={styles.container}
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.headerCard}>
                        <Text style={styles.headerTitle}>Create Survey</Text>

                        <Text style={styles.headerSubtitle}>
                            Fill in all required information
                        </Text>
                    </View>

                    <View style={styles.formCard}>

                        {/* Site Name */}

                        <Text style={styles.label}>🏢 Site Name *</Text>

                        <View style={styles.inputContainer}>
                            <FontAwesome5
                                name="building"
                                size={20}
                                color="#2563EB"
                            />

                            <TextInput
                                style={styles.textInput}
                                placeholder="Enter Site Name"
                                placeholderTextColor="#A1A1AA"
                                value={siteName}
                                onChangeText={setSiteName}
                            />
                        </View>

                        {/* Client Name */}

                        <Text style={styles.label}>👤 Client Name *</Text>

                        <View style={styles.inputContainer}>
                            <Feather
                                name="user"
                                size={20}
                                color="#2563EB"
                            />

                            <TextInput
                                style={styles.textInput}
                                placeholder="Enter Client Name"
                                placeholderTextColor="#A1A1AA"
                                value={clientName}
                                onChangeText={setClientName}
                            />
                        </View>

                        {/* Description */}

                        <Text style={styles.label}>📝 Description *</Text>

                        <View style={styles.descriptionContainer}>

                            <Feather
                                name="file-text"
                                size={20}
                                color="#2563EB"
                                style={{ marginTop: 5 }}
                            />

                            <TextInput
                                style={styles.descriptionInput}
                                multiline
                                numberOfLines={6}
                                textAlignVertical="top"
                                maxLength={250}
                                placeholder="Enter Survey Description"
                                placeholderTextColor="#A1A1AA"
                                value={description}
                                onChangeText={setDescription}
                            />

                        </View>

                        <Text style={styles.counter}>
                            {description.length}/250
                        </Text>

                        {/* Priority */}

                        <Text style={styles.label}>⚡ Priority *</Text>

                        <View style={styles.priorityContainer}>

                            {/* High */}

                            <Pressable
                                style={[
                                    styles.priorityCard,
                                    styles.highBorder,
                                    priority === "High" && styles.highSelected
                                ]}
                                onPress={() => setPriority("High")}
                            >

                                <View style={[styles.circle, { backgroundColor: "#FEE2E2" }]}>
                                    <FontAwesome5
                                        name="chart-line"
                                        size={28}
                                        color="#EF4444"
                                    />
                                </View>

                                <Text style={[styles.priorityTitle, { color: "#EF4444" }]}>
                                    High
                                </Text>

                                <Text style={styles.prioritySubtitle}>
                                    Urgent
                                </Text>

                            </Pressable>

                            {/* Medium */}

                            <Pressable
                                style={[
                                    styles.priorityCard,
                                    styles.mediumBorder,
                                    priority === "Medium" && styles.mediumSelected
                                ]}
                                onPress={() => setPriority("Medium")}
                            >

                                <View style={[styles.circle, { backgroundColor: "#FEF3C7" }]}>
                                    <Feather
                                        name="activity"
                                        size={28}
                                        color="#F59E0B"
                                    />
                                </View>

                                <Text style={[styles.priorityTitle, { color: "#F59E0B" }]}>
                                    Medium
                                </Text>

                                <Text style={styles.prioritySubtitle}>
                                    Normal
                                </Text>

                            </Pressable>

                            {/* Low */}

                            <Pressable
                                style={[
                                    styles.priorityCard,
                                    styles.lowBorder,
                                    priority === "Low" && styles.lowSelected
                                ]}
                                onPress={() => setPriority("Low")}
                            >

                                <View style={[styles.circle, { backgroundColor: "#DCFCE7" }]}>
                                    <Feather
                                        name="arrow-down"
                                        size={28}
                                        color="#22C55E"
                                    />
                                </View>

                                <Text style={[styles.priorityTitle, { color: "#22C55E" }]}>
                                    Low
                                </Text>

                                <Text style={styles.prioritySubtitle}>
                                    Flexible
                                </Text>

                            </Pressable>

                        </View>

                        {/* Date */}

                        <Text style={styles.label}>📅 Survey Date *</Text>

                        <Pressable
                            style={styles.inputContainer}
                            onPress={() => setShowDatePicker(true)}
                        >

                            <Feather
                                name="calendar"
                                size={22}
                                color="#2563EB"
                            />

                            <Text style={styles.dateText}>
                                {formattedDate}
                            </Text>

                            <Feather
                                name="chevron-down"
                                size={22}
                                color="#6B7280"
                            />

                        </Pressable>

                        {showDatePicker && (
                            <DateTimePicker
                                value={date}
                                mode="date"
                                display="default"
                                minimumDate={new Date()}
                                onChange={(event, selectedDate) => {
                                    setShowDatePicker(false);

                                    if (selectedDate) {
                                        setDate(selectedDate);
                                    }
                                }}
                            />
                        )}

                    </View>

                    {/* Information */}

                    <View style={styles.infoBox}>

                        <Feather
                            name="info"
                            size={22}
                            color="#2563EB"
                        />

                        <View>

                            <Text style={styles.infoTitle}>
                                Required Information
                            </Text>

                            <Text style={styles.infoText}>
                                All fields marked with * are mandatory before creating a survey.
                            </Text>

                        </View>

                    </View>

                    {/* Button */}

                    <Pressable
                        style={styles.button}
                        onPress={validateForm}
                    >

                        <FontAwesome5
                            name="clipboard-check"
                            size={20}
                            color="#FFF"
                        />

                        <Text style={styles.buttonText}>
                            Next: Add Photo
                        </Text>

                    </Pressable>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );

};

export default CreateSurvey;

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerCard: {
        backgroundColor: "#2563EB",
        borderRadius: 24,
        paddingVertical: 26,
        paddingHorizontal: 24,
        marginBottom: 25,
        elevation: 6,
    },

    headerTitle: {
        color: "#FFF",
        fontSize: 30,
        fontWeight: "700",
    },

    headerSubtitle: {
        color: "#DBEAFE",
        fontSize: 16,
        marginTop: 6,
    },
    formCard: {
        backgroundColor: colors.card,
        borderRadius: 24,
        padding: 22,

        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 5,
    },

    counter: {
        textAlign: "right",
        color: colors.icon,
        marginTop: 8,
        fontSize: 13,
    },

    prioritySubtitle: {
        color: colors.textSecondary,
        fontSize: 13,
        marginTop: -6,
    },

    infoTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1E3A8A",
        marginLeft: 12,
    },

    // Update infoText
    infoText: {
        color: "#1E3A8A",
        marginLeft: 12,
        marginTop: 4,
        fontSize: 14,
        lineHeight: 20,
    },

    content: {
        padding: 20,
        paddingBottom: 40,
    },

    pageTitle: {
        fontSize: 34,
        fontWeight: "700",
        color: colors.text,
        marginBottom: 20,
    },

    label: {
        fontSize: 18,
        fontWeight: "600",
        color: colors.text,
        marginBottom: 10,
        marginTop: 18,
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: 16,
        height: 65,
    },

    textInput: {
        flex: 1,
        marginLeft: 15,
        fontSize: 17,
        color: colors.text,
    },

    descriptionContainer: {
        flexDirection: "row",
        backgroundColor: colors.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
        minHeight: 170,
        alignItems: "flex-start",
    },

    descriptionInput: {
        flex: 1,
        marginLeft: 15,
        fontSize: 17,
        color: colors.text,
        minHeight: 140,
    },

    priorityContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
    },

    priorityCard: {
        width: "31%",
        height: 150,
        backgroundColor: colors.card,
        borderRadius: 18,
        justifyContent: "space-evenly",
        alignItems: "center",
        borderWidth: 1.5,
    },

    circle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
    },

    priorityTitle: {
        fontSize: 20,
        fontWeight: "700",
    },

    highBorder: {
        borderColor: "#EF4444",
    },

    mediumBorder: {
        borderColor: "#F59E0B",
    },

    lowBorder: {
        borderColor: "#22C55E",
    },

    highSelected: {
        backgroundColor: "#FEF2F2",
        borderWidth: 2,
        transform: [{ scale: 1.05 }],
        shadowColor: "#EF4444",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 8,
    },

    mediumSelected: {
        backgroundColor: "#FFFBEB",
        borderWidth: 2,
        transform: [{ scale: 1.05 }],
        shadowColor: "#F59E0B",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 8,
    },

    lowSelected: {
        backgroundColor: "#F0FDF4",
        borderWidth: 2,
        transform: [{ scale: 1.05 }],
        shadowColor: "#22C55E",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 8,
    },



    dateText: {
        flex: 1,
        marginLeft: 15,
        fontSize: 17,
        color: "#374151",
    },

    infoBox: {
        marginTop: 25,
        backgroundColor: "#EFF6FF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#93C5FD",
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
    },

    button: {
        marginTop: 30,
        height: 65,
        borderRadius: 18,
        backgroundColor: "#2563EB",

        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",

        gap: 10,

        shadowColor: "#2563EB",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 8,
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "700",
        marginLeft: 10,
    },
});