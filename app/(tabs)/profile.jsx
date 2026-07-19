import React from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, SafeAreaView, Pressable, Alert , useColorScheme} from "react-native";
import { FontAwesome5 } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAuth } from '../AuthContext';
import { router } from 'expo-router';

export default function ProfileScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { user, logout } = useAuth();

    const handleLogout = () => {
        Alert.alert(
            "Log Out",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Log Out", 
                    style: "destructive", 
                    onPress: async () => {
                        await logout();
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Profile</Text>
            </View>
            <View style={styles.content}>
                <View style={styles.avatarContainer}>
                    {user?.profilePic ? (
                        <Image source={{ uri: user.profilePic }} style={{ width: 100, height: 100, borderRadius: 50 }} />
                    ) : (
                        <FontAwesome5 name="user-circle" size={100} color="#2563EB" />
                    )}
                    <Text style={styles.name}>{user?.name || 'Guest'}</Text>
                    <Text style={styles.role}>Field Surveyor</Text>
                </View>
                
                <View style={styles.card}>
                    <View style={styles.row}>
                        <FontAwesome5 name="id-card" size={20} color="#6B7280" style={styles.icon} />
                        <View>
                            <Text style={styles.label}>ID</Text>
                            <Text style={styles.value}>{user?.id || 'N/A'}</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <FontAwesome5 name="graduation-cap" size={20} color="#6B7280" style={styles.icon} />
                        <View>
                            <Text style={styles.label}>Course</Text>
                            <Text style={styles.value}>{user?.course || 'N/A'}</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <FontAwesome5 name="book" size={20} color="#6B7280" style={styles.icon} />
                        <View>
                            <Text style={styles.label}>Semester</Text>
                            <Text style={styles.value}>{user?.semester || 'N/A'}</Text>
                        </View>
                    </View>
                </View>

                <Pressable style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </Pressable>
            </View>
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
    content: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
    },
    avatarContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    name: {
        fontSize: 24,
        fontWeight: "700",
        color: colors.text,
        marginTop: 15,
    },
    role: {
        fontSize: 16,
        color: colors.textSecondary,
        marginTop: 5,
    },
    card: {
        width: '100%',
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 20,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    icon: {
        width: 30,
        marginRight: 10,
        textAlign: 'center',
    },
    label: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    value: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.text,
        marginTop: 2,
    },
    logoutBtn: {
        marginTop: 40,
        paddingVertical: 15,
        paddingHorizontal: 40,
        backgroundColor: "#FEE2E2",
        borderRadius: 12,
    },
    logoutText: {
        color: "#EF4444",
        fontWeight: "700",
        fontSize: 16,
    }
});
