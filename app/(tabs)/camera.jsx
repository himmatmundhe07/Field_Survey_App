import React, { useRef, useState, useEffect } from "react";
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Alert,
    ActivityIndicator,
    ScrollView,
    SafeAreaView,
    useColorScheme
} from "react-native";
import { Image } from "expo-image";
import { CameraView, useCameraPermissions } from "expo-camera";
import { FontAwesome5, Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useSurvey } from '../SurveyContext';
import { router } from 'expo-router';

const SurveyImages = () => {
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);

    const { currentSurvey, updateSurveyField } = useSurvey();
    const cameraRef = useRef(null);
    const [permission, requestPermission] = useCameraPermissions();
    const [photos, setPhotos] = useState(currentSurvey?.images || []);
    const [loading, setLoading] = useState(false);
    const [capturing, setCapturing] = useState(false);
    const [showCamera, setShowCamera] = useState(false);
    const [flash, setFlash] = useState("off");
    const [facing, setFacing] = useState("back");

    useEffect(() => {
        if (currentSurvey?.images) {
            setPhotos(currentSurvey.images);
        }
    }, [currentSurvey?.images]);

    const openCamera = async () => {
        try {
            setLoading(true);

            if (!permission?.granted) {
                const response = await requestPermission();

                if (!response.granted) {
                    Alert.alert(
                        "Permission Required",
                        "Camera permission is required to capture survey images."
                    );
                    return;
                }
            }

            setShowCamera(true);
        } catch (error) {
            Alert.alert("Error", "Unable to open camera.");
        } finally {
            setLoading(false);
        }
    };

    const toggleFlash = () => {
        setFlash((current) => (current === "off" ? "on" : "off"));
    };

    const toggleFacing = () => {
        setFacing((current) => (current === "back" ? "front" : "back"));
    };

    const takePhoto = async () => {
        if (!cameraRef.current || capturing) return;

        try {
            setCapturing(true);

            const image = await cameraRef.current.takePictureAsync({
                quality: 0.8,
                skipProcessing: false,
            });

            setPhotos((prev) => [...prev, image.uri]);

        } catch (error) {
            Alert.alert("Error", "Failed to capture photo.");
        } finally {
            setCapturing(false);
        }
    };

    const deletePhoto = (index) => {
        Alert.alert(
            "Delete Photo",
            "Are you sure you want to delete this image?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        const newPhotos = [...photos];
                        newPhotos.splice(index, 1);
                        setPhotos(newPhotos);
                    },
                },
            ]
        );
    };

    const saveAndContinue = () => {
        updateSurveyField('images', photos);
        router.push('/(tabs)/location');
    };

    if (!permission) {
        return (
            <SafeAreaView style={styles.permissionContainer}>
                <ActivityIndicator size="large" color="#2563EB" />
            </SafeAreaView>
        );
    }

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.permissionContainer}>
                <Ionicons name="camera" size={90} color="#2563EB" />
                <Text style={styles.permissionTitle}>Camera Permission Required</Text>
                <Text style={styles.permissionSubtitle}>
                    Smart Field Survey needs camera access to capture inspection photos.
                </Text>
                <Pressable style={styles.permissionButton} onPress={requestPermission}>
                    <Text style={styles.permissionButtonText}>Grant Permission</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    if (showCamera) {
        return (
            <View style={{ flex: 1, backgroundColor: '#000' }}>
                <CameraView
                    ref={cameraRef}
                    style={StyleSheet.absoluteFillObject}
                    facing={facing}
                    flash={flash}
                />
                
                {/* Top Controls */}
                <SafeAreaView style={styles.cameraTopControls}>
                    <Pressable style={styles.iconButton} onPress={() => setShowCamera(false)}>
                        <Feather name="x" size={24} color="#FFF" />
                    </Pressable>
                    <View style={styles.topRightControls}>
                        <Pressable style={styles.iconButton} onPress={toggleFlash}>
                            <Ionicons name={flash === "on" ? "flash" : "flash-off"} size={24} color="#FFF" />
                        </Pressable>
                        <Pressable style={styles.iconButton} onPress={toggleFacing}>
                            <Ionicons name="camera-reverse" size={24} color="#FFF" />
                        </Pressable>
                    </View>
                </SafeAreaView>

                {/* Bottom Controls */}
                <SafeAreaView style={styles.cameraBottomControls}>
                    {/* Thumbnail of last taken photo to go back */}
                    <Pressable style={styles.thumbnailContainer} onPress={() => setShowCamera(false)}>
                        {photos.length > 0 ? (
                            <Image source={{ uri: photos[photos.length - 1] }} style={styles.thumbnail} />
                        ) : (
                            <View style={[styles.thumbnail, { backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' }]}>
                                <Ionicons name="images" size={20} color="#FFF" />
                            </View>
                        )}
                        {photos.length > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{photos.length}</Text>
                            </View>
                        )}
                    </Pressable>

                    <Pressable 
                        style={styles.captureButtonOuter} 
                        onPress={takePhoto} 
                        disabled={capturing}
                    >
                        {capturing ? (
                            <ActivityIndicator color="#000" />
                        ) : (
                            <View style={styles.captureButtonInner} />
                        )}
                    </Pressable>

                    <View style={{ width: 50 }} />
                </SafeAreaView>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Survey Photos</Text>
                <Text style={styles.subtitle}>Capture clear inspection images for your survey.</Text>

                <Pressable style={styles.openButton} onPress={openCamera}>
                    <Feather name="camera" size={22} color="#FFFFFF" />
                    <Text style={styles.buttonText}>Open Camera</Text>
                </Pressable>

                {loading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#2563EB" />
                        <Text style={styles.loadingText}>Opening Camera...</Text>
                    </View>
                )}

                {photos.length > 0 && (
                    <View style={styles.photosGrid}>
                        {photos.map((uri, index) => (
                            <View key={index} style={styles.photoWrapper}>
                                <Image source={{ uri }} style={styles.previewImage} />
                                <Pressable style={styles.deleteBadge} onPress={() => deletePhoto(index)}>
                                    <Feather name="x" size={14} color="#FFF" />
                                </Pressable>
                            </View>
                        ))}
                    </View>
                )}

                <Pressable style={[styles.saveButton, photos.length === 0 && { backgroundColor: '#9CA3AF' }]} onPress={saveAndContinue}>
                    <Feather name="check" size={18} color="#FFF" />
                    <Text style={styles.buttonText}>Next: Location</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
};

export default SurveyImages;

const getStyles = (colors) => StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20, paddingBottom: 40 },
    title: { fontSize: 30, fontWeight: "700", color: colors.text, marginTop: 10 },
    subtitle: { fontSize: 15, color: colors.textSecondary, marginTop: 6, marginBottom: 25, lineHeight: 22 },
    openButton: { height: 58, backgroundColor: "#2563EB", borderRadius: 16, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, elevation: 4, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
    buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
    loadingContainer: { marginTop: 60, alignItems: "center", justifyContent: "center" },
    loadingText: { marginTop: 12, fontSize: 16, color: colors.textSecondary, fontWeight: "500" },
    permissionContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: 25, backgroundColor: colors.background },
    permissionTitle: { fontSize: 26, fontWeight: "700", color: colors.text, marginTop: 25 },
    permissionSubtitle: { fontSize: 16, color: colors.textSecondary, textAlign: "center", marginTop: 12, lineHeight: 24 },
    permissionButton: { marginTop: 35, backgroundColor: "#2563EB", paddingHorizontal: 30, paddingVertical: 15, borderRadius: 14 },
    permissionButtonText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
    
    // Camera Full Screen Styles
    cameraTopControls: { position: 'absolute', top: 0, width: '100%', flexDirection: 'row', justifyContent: 'space-between', padding: 20, zIndex: 10 },
    topRightControls: { flexDirection: 'row', gap: 15 },
    iconButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    
    cameraBottomControls: { position: 'absolute', bottom: 30, width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 30, zIndex: 10 },
    thumbnailContainer: { width: 50, height: 50, borderRadius: 10, overflow: 'visible' },
    thumbnail: { width: 50, height: 50, borderRadius: 10, borderWidth: 2, borderColor: '#FFF' },
    badge: { position: 'absolute', top: -8, right: -8, backgroundColor: '#EF4444', width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },
    badgeText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
    
    captureButtonOuter: { width: 74, height: 74, borderRadius: 37, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
    captureButtonInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.card },
    
    // Photo Grid Styles
    photosGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 25 },
    photoWrapper: { width: '48%', aspectRatio: 1, position: 'relative' },
    previewImage: { width: '100%', height: '100%', borderRadius: 16 },
    deleteBadge: { position: 'absolute', top: 5, right: 5, backgroundColor: 'rgba(239, 68, 68, 0.9)', width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
    
    saveButton: { width: "100%", height: 58, backgroundColor: "#10B981", borderRadius: 16, marginTop: 30, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, elevation: 4 }
});