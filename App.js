import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import DetailsScreen from './src/screens/DetailsScreen';
import SearchScreen from './src/screens/SearchScreen';
import SplashScreen from './src/screens/SplashScreen';
import WatchlistScreen from './src/screens/WatchlistScreen';

const Stack = createNativeStackNavigator();


const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0F172A',
    card: '#1E293B',
    text: '#FFFFFF',
  },
};

export default function App() {
  return (
    <SafeAreaProvider style={{ backgroundColor: '#0F172A' }}>
      <StatusBar style="light" />
      
      <NavigationContainer theme={DarkTheme}>
        <Stack.Navigator 
          initialRouteName="Splash" 
          screenOptions={{
            headerShown: false,
            
            contentStyle: { backgroundColor: '#0F172A' }, 
            animation: 'fade',
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          
          <Stack.Screen 
            name="Search" 
            component={SearchScreen} 
            options={{ animation: 'fade' }} 
          />
          
          <Stack.Screen 
            name="Details" 
            component={DetailsScreen} 
            options={{ 
                animation: 'slide_from_bottom',
                contentStyle: { backgroundColor: '#0F172A' } 
            }} 
          />
          
          <Stack.Screen 
            name="Watchlist" 
            component={WatchlistScreen} 
            options={{ 
                animation: 'slide_from_right',
                contentStyle: { backgroundColor: '#0F172A' }
            }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}