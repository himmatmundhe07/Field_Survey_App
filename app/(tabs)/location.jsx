import React, { useState, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, Pressable, ActivityIndicator, Alert, SafeAreaView, ScrollView , useColorScheme} from "react-native";
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { FontAwesome5, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSurvey } from '../SurveyContext';
import { router } from 'expo-router';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';

export default function LocationScreen() {
    
    const { theme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
const { currentSurvey, updateSurveyField } = useSurvey();
    const [location, setLocation] = useState(currentSurvey?.location || null);
    const [address, setAddress] = useState(currentSurvey?.location?.address || null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [loading, setLoading] = useState(false);
    const [mapType, setMapType] = useState('standard');

    const fetchLocation = async () => {
        setLoading(true);
        setErrorMsg(null);
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                Alert.alert('Permission Denied', 'Please allow location access to get your coordinates.');
                setLoading(false);
                return;
            }

            let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
            
            let reverseGeocode = await Location.reverseGeocodeAsync({
                latitude: loc.coords.latitude,
                longitude: loc.coords.longitude
            });
            
            let addressString = 'Address not available';
            if (reverseGeocode && reverseGeocode.length > 0) {
                const p = reverseGeocode[0];
                addressString = [p.name, p.street, p.city, p.region, p.country].filter(Boolean).join(', ');
            }
            
            const locationData = { ...loc.coords, address: addressString };
            setLocation(locationData);
            setAddress(addressString);
            updateSurveyField('location', locationData);
        } catch (error) {
            setErrorMsg('Failed to fetch location');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!location) {
            fetchLocation();
        }
    }, []);

    const copyToClipboard = async () => {
        if (location) {
            const locString = `Lat: ${location.latitude}, Lng: ${location.longitude}\nAddress: ${address || 'N/A'}`;
            await Clipboard.setStringAsync(locString);
            Alert.alert("Copied!", "Location and address copied to clipboard.");
        }
    };

    const toggleMapType = () => {
        setMapType(prev => prev === 'standard' ? 'satellite' : 'standard');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Current Location</Text>
                <Text style={styles.subtitle}>Get your precise coordinates for the survey.</Text>

                <View style={styles.card}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#2563EB" style={{ marginVertical: 40 }} />
                    ) : location ? (
                        <>
                            <View style={styles.mapContainer}>
                                <MapView
                                    provider={PROVIDER_DEFAULT}
                                    style={styles.map}
                                    mapType={mapType}
                                    region={{
                                        latitude: location.latitude,
                                        longitude: location.longitude,
                                        latitudeDelta: 0.005,
                                        longitudeDelta: 0.005,
                                    }}
                                >
                                    <Marker
                                        coordinate={{
                                            latitude: location.latitude,
                                            longitude: location.longitude,
                                        }}
                                        title="Survey Location"
                                    />
                                </MapView>
                                <Pressable style={styles.mapTypeToggle} onPress={toggleMapType}>
                                    <MaterialCommunityIcons 
                                        name={mapType === 'standard' ? 'satellite-variant' : 'map'} 
                                        size={20} 
                                        color="#111827" 
                                    />
                                    <Text style={styles.mapTypeText}>
                                        {mapType === 'standard' ? 'Satellite' : 'Standard'}
                                    </Text>
                                </Pressable>
                            </View>

                            <View style={styles.detailsContainer}>
                                <View style={styles.row}>
                                    <FontAwesome5 name="map-marker-alt" size={24} color="#EF4444" style={styles.icon} />
                                    <View style={styles.textBlock}>
                                        <Text style={styles.label}>Address</Text>
                                        <Text style={styles.value}>{address}</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <FontAwesome5 name="compass" size={24} color="#2563EB" style={styles.icon} />
                                    <View style={styles.textBlock}>
                                        <Text style={styles.label}>Coordinates</Text>
                                        <Text style={styles.value}>{location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <FontAwesome5 name="bullseye" size={24} color="#10B981" style={styles.icon} />
                                    <View style={styles.textBlock}>
                                        <Text style={styles.label}>Accuracy</Text>
                                        <Text style={styles.value}>{location.accuracy ? `${location.accuracy.toFixed(2)} meters` : 'N/A'}</Text>
                                    </View>
                                </View>
                            </View>
                        </>
                    ) : (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.errorText}>{errorMsg || 'No location data'}</Text>
                        </View>
                    )}
                </View>

                <View style={styles.actionRow}>
                    <Pressable style={styles.button} onPress={fetchLocation} disabled={loading}>
                        <Feather name="refresh-cw" size={18} color="#FFF" />
                        <Text style={styles.buttonText}>Refresh</Text>
                    </Pressable>

                    <Pressable style={[styles.button, styles.copyButton]} onPress={copyToClipboard} disabled={!location}>
                        <Feather name="copy" size={18} color="#FFF" />
                        <Text style={styles.buttonText}>Copy</Text>
                    </Pressable>
                </View>
                
                <Pressable style={styles.saveButton} onPress={() => router.push('/(tabs)/contacts')}>
                    <Feather name="check" size={18} color="#FFF" />
                    <Text style={styles.saveButtonText}>Next: Contacts</Text>
                </Pressable>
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
        paddingBottom: 40,
    },
    title: {
        fontSize: 30,
        fontWeight: '700',
        color: colors.text,
        marginTop: 10,
    },
    subtitle: {
        fontSize: 15,
        color: colors.textSecondary,
        marginTop: 6,
        marginBottom: 20,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        marginBottom: 25,
    },
    mapContainer: {
        height: 200,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        position: 'relative'
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    mapTypeToggle: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        gap: 6
    },
    mapTypeText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text
    },
    detailsContainer: {
        gap: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        width: 32,
        textAlign: 'center',
        marginRight: 16,
    },
    textBlock: {
        flex: 1,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    value: {
        fontSize: 15,
        color: colors.text,
        fontWeight: '500',
        marginTop: 4,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        width: '48%',
        backgroundColor: '#2563EB',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 54,
        borderRadius: 14,
        gap: 8,
    },
    copyButton: {
        backgroundColor: '#4B5563',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    saveButton: {
        width: '100%',
        backgroundColor: '#10B981',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 58,
        borderRadius: 16,
        marginTop: 25,
        gap: 8,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '700',
    },
    errorText: {
        color: '#EF4444',
        fontSize: 16,
        textAlign: 'center',
    },
    emptyContainer: {
        paddingVertical: 30,
        alignItems: 'center'
    }
});
