import React, { useState } from "react";
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Pressable, Alert } from "react-native";
import { FontAwesome5, Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useSurvey } from '../SurveyContext';
import { useAuth } from "../AuthContext";
import { router, useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";

const Welcome = () => {
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors, theme);

    const navigation = useNavigation();
    const { surveys } = useSurvey();
    const { user } = useAuth();
    
    const student = {
        Name: user?.name || "Guest",
        Course: user?.course || "N/A",
        Semester: user?.semester || "N/A",
        ID: user?.id || "N/A",
        ProfilePic: user?.profilePic || null,
    };

    const todaySurveys = surveys.filter(s => {
        if (!s.submittedAt) return false;
        const submitDate = new Date(s.submittedAt);
        const today = new Date();
        return submitDate.getDate() === today.getDate() &&
               submitDate.getMonth() === today.getMonth() &&
               submitDate.getFullYear() === today.getFullYear();
    });
    
    const todayCount = todaySurveys.length;
    const recentSurveys = [...surveys].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 3);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            
            {/* Custom Header - Sticky at the top */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Pressable onPress={() => navigation.dispatch(DrawerActions.openDrawer())} style={{ marginRight: 15 }}>
                        <Feather name="menu" size={28} color="#FFFFFF" />
                    </Pressable>
                    <View style={styles.logo}>
                        <FontAwesome5 name="clipboard-check" size={26} color="#2563EB" />
                    </View>
                    <View>
                        <Text style={styles.headerTitle}>Smart Field</Text>
                        <Text style={styles.headerSubtitle}>Survey & Inspection App</Text>
                    </View>
                </View>
                <View style={styles.headerRight}>
                    <Pressable style={styles.profile} onPress={() => router.push('/(tabs)/profile')}>
                        {student.ProfilePic ? (
                            <Image source={{ uri: student.ProfilePic }} style={{ width: '100%', height: '100%', borderRadius: 20 }} />
                        ) : (
                            <FontAwesome5 name="user" size={20} color="#2563EB" />
                        )}
                    </Pressable>
                </View>
            </View>

            <ScrollView style={styles.container} contentContainerStyle={styles.content}>
                
                {/* Welcome */}
                <View style={styles.welcomeSection}>
                    <Text style={styles.text}>Welcome Back,</Text>
                    <Text style={styles.title}>{student.Name} 👋</Text>
                    <Text style={styles.text}>Ready to make an impact today?</Text>
                </View>

                {/* Student Details Card */}
                <View style={styles.card}>
                    <View style={styles.left}>
                        <Text style={styles.cardTitle}>Student Details</Text>
                        <View style={styles.row}>
                            <Text style={styles.label}>Name</Text>
                            <Text style={styles.value}>{student.Name}</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Course</Text>
                            <Text style={styles.value}>{student.Course}</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Semester</Text>
                            <Text style={styles.value}>{student.Semester}</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>ID</Text>
                            <Text style={styles.value}>{student.ID}</Text>
                        </View>
                    </View>
                    <View style={styles.iconContainer}>
                        <FontAwesome5 name="graduation-cap" size={34} color="#2563EB" />
                    </View>
                </View>

                {/* Survey Count */}
                <View style={styles.surveyCard}>
                    <View style={styles.surveyIcon}>
                        <FontAwesome5 name="chart-bar" size={28} color="#22C55E" />
                    </View>
                    <View style={styles.surveyContent}>
                        <Text style={styles.surveyTitle}>Today's Survey Count</Text>
                        <Text style={styles.surveyCount}>{todayCount}</Text>
                        <Text style={styles.surveySubtitle}>Surveys Completed</Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.quickContainer}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.quickGrid}>
                        <Pressable style={styles.quickCard} onPress={() => router.push('/(tabs)/CreateSurvey')}>
                            <View style={[styles.quickIcon, { backgroundColor: theme === 'dark' ? '#1E3A8A' : '#EAF2FF' }]}>
                                <FontAwesome5 name="clipboard-list" size={24} color="#3B82F6" />
                            </View>
                            <Text style={styles.quickTitle}>New Survey</Text>
                            <Text style={styles.quickSubtitle}>Start a new survey</Text>
                        </Pressable>

                        <Pressable style={styles.quickCard} onPress={() => router.push('/(tabs)/history')}>
                            <View style={[styles.quickIcon, { backgroundColor: theme === 'dark' ? '#064E3B' : '#EAFBF1' }]}>
                                <FontAwesome5 name="clipboard-check" size={24} color="#10B981" />
                            </View>
                            <Text style={styles.quickTitle}>My Surveys</Text>
                            <Text style={styles.quickSubtitle}>View assigned surveys</Text>
                        </Pressable>

                        <View style={styles.quickCard}>
                            <View style={[styles.quickIcon, { backgroundColor: theme === 'dark' ? '#7F1D1D' : '#FFF1EC' }]}>
                                <FontAwesome5 name="map-marker-alt" size={24} color="#EF4444" />
                            </View>
                            <Text style={styles.quickTitle}>Sync Data</Text>
                            <Text style={styles.quickSubtitle}>Upload offline data</Text>
                        </View>

                        <View style={styles.quickCard}>
                            <View style={[styles.quickIcon, { backgroundColor: theme === 'dark' ? '#4C1D95' : '#F4ECFF' }]}>
                                <FontAwesome5 name="chart-pie" size={24} color="#8B5CF6" />
                            </View>
                            <Text style={styles.quickTitle}>Reports</Text>
                            <Text style={styles.quickSubtitle}>View survey reports</Text>
                        </View>
                    </View>
                </View>

                {/* Recent Survey Summary */}
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryHeader}>
                        <Text style={styles.sectionTitle}>Recent Survey Summary</Text>
                        <Text style={styles.viewAll}>View All</Text>
                    </View>

                    {recentSurveys.length > 0 ? recentSurveys.map(survey => (
                        <View key={survey.id} style={styles.summaryCard}>
                            <View style={styles.summaryLeft}>
                                <View style={[styles.summaryIcon, { backgroundColor: theme === 'dark' ? '#1E3A8A' : '#EEF4FF' }]}>
                                    <FontAwesome5 name={survey.priority === 'High' ? "exclamation-circle" : "clipboard-check"} size={20} color={survey.priority === 'High' ? "#EF4444" : "#3B82F6"} />
                                </View>
                                <View style={styles.summaryInfo}>
                                    <Text style={styles.summaryTitle} numberOfLines={2}>{survey.siteName || "Survey"}</Text>
                                    <Text style={styles.summaryLocation}>👤 {survey.clientName || "Unknown Client"}</Text>
                                </View>
                            </View>
                            <View style={styles.summaryRight}>
                                <View style={styles.completedBadge}>
                                    <Text style={styles.completedText}>Completed</Text>
                                </View>
                                <Text style={styles.summaryTime}>
                                    {new Date(survey.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </Text>
                            </View>
                        </View>
                    )) : (
                        <Text style={{ textAlign: 'center', color: colors.textSecondary, marginVertical: 20 }}>No recent surveys yet.</Text>
                    )}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const getStyles = (colors, theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 30,
        paddingTop: 20,
    },
    header: {
        backgroundColor: "#2563EB",
        paddingVertical: 20,
        paddingHorizontal: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    logo: {
        width: 55,
        height: 55,
        borderRadius: 15,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },
    headerTitle: {
        color: "#FFF",
        fontSize: 22,
        fontWeight: "700",
    },
    headerSubtitle: {
        color: "rgba(255, 255, 255, 0.8)",
        fontSize: 13,
        marginTop: 3,
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
    },
    notification: {
        marginRight: 16,
    },
    profile: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
    },
    welcomeSection: {
        marginTop: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 8,
        color: colors.text,
    },
    text: {
        fontSize: 16,
        textAlign: "center",
        color: colors.textSecondary,
        marginBottom: 8,
    },
    card: {
        marginTop: 25,
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 22,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: colors.border,
    },
    left: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: colors.text,
        marginBottom: 15,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
        paddingRight: 20,
    },
    label: {
        fontSize: 15,
        color: colors.textSecondary,
        fontWeight: "500",
    },
    value: {
        fontSize: 15,
        color: colors.text,
        fontWeight: "600",
    },
    iconContainer: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: theme === 'dark' ? '#1E3A8A' : "#EAF2FF",
        justifyContent: "center",
        alignItems: "center",
    },
    surveyCard: {
        marginTop: 20,
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: colors.border,
    },
    surveyIcon: {
        width: 65,
        height: 65,
        borderRadius: 32.5,
        backgroundColor: theme === 'dark' ? '#064E3B' : "#EAFBF1",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 18,
    },
    surveyContent: {
        flex: 1,
    },
    surveyTitle: {
        fontSize: 15,
        color: colors.textSecondary,
        fontWeight: "500",
    },
    surveyCount: {
        fontSize: 34,
        fontWeight: "800",
        color: colors.text,
        marginVertical: 4,
    },
    surveySubtitle: {
        fontSize: 14,
        color: "#22C55E",
        fontWeight: "600",
    },
    quickContainer: {
        marginTop: 30,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: colors.text,
        marginBottom: 15,
    },
    quickGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 15,
    },
    quickCard: {
        width: "47%",
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.border,
    },
    quickIcon: {
        width: 54,
        height: 54,
        borderRadius: 27,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    quickTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: colors.text,
        marginBottom: 5,
    },
    quickSubtitle: {
        fontSize: 13,
        color: colors.textSecondary,
        lineHeight: 18,
    },
    summaryContainer: {
        marginTop: 30,
    },
    summaryHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },
    viewAll: {
        fontSize: 14,
        color: "#2563EB",
        fontWeight: "600",
    },
    summaryCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.border,
    },
    summaryLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    summaryIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    summaryInfo: {
        flex: 1,
        paddingRight: 10,
    },
    summaryTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.text,
        marginBottom: 4,
    },
    summaryLocation: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    summaryRight: {
        alignItems: "flex-end",
    },
    completedBadge: {
        backgroundColor: theme === 'dark' ? '#064E3B' : "#DCFCE7",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 8,
    },
    completedText: {
        color: theme === 'dark' ? '#34D399' : "#16A34A",
        fontSize: 11,
        fontWeight: "700",
    },
    summaryTime: {
        fontSize: 12,
        color: colors.textSecondary,
    }
});

export default Welcome;
