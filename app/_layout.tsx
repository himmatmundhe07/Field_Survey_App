import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { FontAwesome5 } from '@expo/vector-icons';
import { SurveyProvider } from './SurveyContext';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from './AuthContext';
import { ThemeProvider as AppThemeProvider, useTheme } from './ThemeContext';
import LoginScreen from './_login';

export const unstable_settings = {
  anchor: '(tabs)',
};

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItem label="Dashboard" icon={({color}: any) => <FontAwesome5 name="home" size={20} color={color} />} onPress={() => router.push('/(tabs)' as any)} />
      <DrawerItem label="New Survey" icon={({color}: any) => <FontAwesome5 name="plus-circle" size={20} color={color} />} onPress={() => router.push('/(tabs)/CreateSurvey' as any)} />
      <DrawerItem label="Camera" icon={({color}: any) => <FontAwesome5 name="camera" size={20} color={color} />} onPress={() => router.push('/(tabs)/camera' as any)} />
      <DrawerItem label="Contacts" icon={({color}: any) => <FontAwesome5 name="address-book" size={20} color={color} />} onPress={() => router.push('/(tabs)/contacts' as any)} />
      <DrawerItem label="Location" icon={({color}: any) => <FontAwesome5 name="map-marker-alt" size={20} color={color} />} onPress={() => router.push('/(tabs)/location' as any)} />
      <DrawerItem label="Clipboard" icon={({color}: any) => <FontAwesome5 name="clipboard" size={20} color={color} />} onPress={() => router.push('/(tabs)/clipboard' as any)} />
      <DrawerItem label="Survey Preview" icon={({color}: any) => <FontAwesome5 name="eye" size={20} color={color} />} onPress={() => router.push('/(tabs)/preview' as any)} />
      <DrawerItem label="Settings" icon={({color}: any) => <FontAwesome5 name="cog" size={20} color={color} />} onPress={() => router.push('/(tabs)/settings' as any)} />
    </DrawerContentScrollView>
  );
}

function RootNavigation() {
  const { user, loading } = useAuth();
  const { theme } = useTheme();

  if (loading) return null;

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <SurveyProvider>
      <NavigationThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
        <Drawer screenOptions={{ headerShown: true }} drawerContent={(props) => <CustomDrawerContent {...props} />}>
          <Drawer.Screen name="(tabs)" options={{ headerShown: false, title: 'Smart Field Survey' }} />
        </Drawer>
        <StatusBar style={theme === 'dark' ? "light" : "dark"} />
      </NavigationThemeProvider>
    </SurveyProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <AppThemeProvider>
          <RootNavigation />
        </AppThemeProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
