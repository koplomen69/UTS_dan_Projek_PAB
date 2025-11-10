// App.js
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GluestackUIProvider, StyledProvider } from '@gluestack-ui/themed';
import { Home, Search } from 'lucide-react-native';

// Import config
import { config } from './gluestack-ui.config';

import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import DetailScreen from './screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeList" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

function SearchStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SearchMain" component={SearchScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StyledProvider config={config}>
        <GluestackUIProvider config={config}>
          <NavigationContainer>
            <Tab.Navigator 
              screenOptions={{ 
                headerShown: false,
                tabBarActiveTintColor: '#0ea5e9',
                tabBarInactiveTintColor: '#9ca3af',
                tabBarStyle: {
                  backgroundColor: 'white',
                  borderTopWidth: 1,
                  borderTopColor: '#e5e7eb',
                  paddingBottom: 5,
                  paddingTop: 5,
                  height: 60,
                },
                tabBarLabelStyle: {
                  fontSize: 12,
                  fontWeight: '500',
                },
              }}
            >
              <Tab.Screen 
                name="Home" 
                component={HomeStack} 
                options={{
                  tabBarIcon: ({ color, size }) => (
                    <Home size={size} color={color} />
                  ),
                  tabBarLabel: 'Home',
                }}
              />
              <Tab.Screen 
                name="Search" 
                component={SearchStack} 
                options={{
                  tabBarIcon: ({ color, size }) => (
                    <Search size={size} color={color} />
                  ),
                  tabBarLabel: 'Search',
                }}
              />
            </Tab.Navigator>
          </NavigationContainer>
        </GluestackUIProvider>
      </StyledProvider>
    </SafeAreaProvider>
  );
}