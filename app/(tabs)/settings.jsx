import React from 'react';
import { useTheme } from '../ThemeContext';
import { Colors } from '../theme';
import { View, Text, StyleSheet, SafeAreaView, Switch , useColorScheme} from "react-native";
import { FontAwesome5 } from '@expo/vector-icons';

export default function SettingsScreen() {
    
    const { theme, toggleTheme } = useTheme();
    const colors = Colors[theme];
    const styles = getStyles(colors);
return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Settings</Text>
            </View>
            <View style={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Preferences</Text>
                    <View style={styles.row}>
                        <View style={styles.rowLeft}>
                            <FontAwesome5 name="bell" size={20} color="#6B7280" style={styles.icon} />
                            <Text style={styles.label}>Notifications</Text>
                        </View>
                        <Switch value={true} />
                    </View>
                    <View style={styles.row}>
                        <View style={styles.rowLeft}>
                            <FontAwesome5 name="moon" size={20} color="#6B7280" style={styles.icon} />
                            <Text style={styles.label}>Dark Mode</Text>
                        </View>
                        <Switch value={theme === 'dark'} onValueChange={toggleTheme} />
                    </View>
                    <View style={styles.row}>
                        <View style={styles.rowLeft}>
                            <FontAwesome5 name="map-marker-alt" size={20} color="#6B7280" style={styles.icon} />
                            <Text style={styles.label}>High Accuracy Location</Text>
                        </View>
                        <Switch value={true} />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <View style={styles.row}>
                        <View style={styles.rowLeft}>
                            <FontAwesome5 name="info-circle" size={20} color="#6B7280" style={styles.icon} />
                            <Text style={styles.label}>App Version</Text>
                        </View>
                        <Text style={styles.valueText}>1.0.0</Text>
                    </View>
                </View>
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
        padding: 20,
    },
    section: {
        marginBottom: 30,
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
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
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: colors.input,
        paddingBottom: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        width: 30,
    },
    label: {
        fontSize: 16,
        color: "#374151",
        fontWeight: "500",
    },
    valueText: {
        fontSize: 16,
        color: colors.icon,
    }
});
