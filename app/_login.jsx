import React, { useState } from 'react';
import { useTheme } from './ThemeContext';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, SafeAreaView, Alert, KeyboardAvoidingView, Platform, useColorScheme } from 'react-native';
import { Image } from 'expo-image';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from './AuthContext';
import { router } from 'expo-router';
import { Colors } from './theme';

export default function LoginScreen() {
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
    
    const { login } = useAuth();
    const [name, setName] = useState('');
    const [course, setCourse] = useState('');
    const [semester, setSemester] = useState('');
    const [studentId, setStudentId] = useState('');
    const [profilePic, setProfilePic] = useState(null);

    const handleCamera = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Sorry, we need camera permissions to take a profile picture!');
            return;
        }

        let result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setProfilePic(result.assets[0].uri);
        }
    };

    const handleGallery = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to upload a profile picture!');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setProfilePic(result.assets[0].uri);
        }
    };

    const pickImage = () => {
        Alert.alert(
            "Profile Picture",
            "Choose an option",
            [
                { text: "Take Photo", onPress: handleCamera },
                { text: "Choose from Gallery", onPress: handleGallery },
                { text: "Cancel", style: "cancel" }
            ]
        );
    };

    const handleLogin = async () => {
        if (!name.trim() || !course.trim() || !semester.trim() || !studentId.trim()) {
            Alert.alert("Missing Fields", "Please fill out all basic details.");
            return;
        }

        const userData = {
            name,
            course,
            semester,
            id: studentId,
            profilePic
        };

        await login(userData);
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
                            <FontAwesome5 name="clipboard-check" size={40} color="#FFF" />
                        </View>
                        <Text style={styles.title}>Welcome to Smart Field</Text>
                        <Text style={styles.subtitle}>Register to start your surveys</Text>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.imagePickerContainer}>
                            <Pressable style={styles.imagePicker} onPress={pickImage}>
                                {profilePic ? (
                                    <Image source={{ uri: profilePic }} style={styles.profileImage} />
                                ) : (
                                    <View style={styles.placeholderImage}>
                                        <Feather name="camera" size={30} color="#9CA3AF" />
                                        <Text style={styles.addPhotoText}>Add Photo</Text>
                                    </View>
                                )}
                            </Pressable>
                        </View>

                        <Text style={styles.label}>Full Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Himmat"
                            value={name}
                            onChangeText={setName}
                        />

                        <Text style={styles.label}>Course</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. B.E. Computer Engineering"
                            value={course}
                            onChangeText={setCourse}
                        />

                        <Text style={styles.label}>Semester</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. 2nd Year"
                            value={semester}
                            onChangeText={setSemester}
                        />

                        <Text style={styles.label}>Student ID</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. CE2025A1007"
                            value={studentId}
                            onChangeText={setStudentId}
                        />

                        <Pressable style={styles.loginBtn} onPress={handleLogin}>
                            <Text style={styles.btnText}>Start App</Text>
                            <Feather name="arrow-right" size={20} color="#FFF" />
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary, // Login screen uses primary color background
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 20,
    },
    iconContainer: {
        width: 80,
        height: 80,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#FFF", // keep white for contrast on primary color
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        color: "rgba(255, 255, 255, 0.8)", // keep white for contrast
        marginTop: 5,
        textAlign: "center",
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 24,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    imagePickerContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    imagePicker: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.input,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: colors.primary,
        borderStyle: 'dashed',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    placeholderImage: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    addPhotoText: {
        fontSize: 12,
        color: colors.icon,
        marginTop: 5,
        fontWeight: "500",
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.textSecondary,
        marginBottom: 8,
    },
    input: {
        backgroundColor: colors.input,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 15,
        color: colors.text,
        marginBottom: 20,
    },
    loginBtn: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
        gap: 10,
    },
    btnText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "bold",
    },
});
