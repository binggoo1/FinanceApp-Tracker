import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Splash from './src/screens/Splash';
import Home from './src/screens/Home';
import AddTransaction from './src/screens/AddTransaction';
import Budget from './src/screens/Budget';
import Settings from './src/screens/Settings';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0F0F1A',
    card: '#111827',
    text: '#FFFFFF',
    border: 'rgba(255,255,255,0.06)',
  },
};

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [foodLimit, setFoodLimit] = useState('0');
  const [studyLimit, setStudyLimit] = useState('0');
  const [playLimit, setPlayLimit] = useState('0');

  function MainTabs() {
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" translucent={false} />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Home') iconName = focused ? 'wallet' : 'wallet-outline';
              else if (route.name === 'Add') iconName = focused ? 'add-circle' : 'add-circle-outline';
              else if (route.name === 'Budget') iconName = focused ? 'pie-chart' : 'pie-chart-outline';
              else if (route.name === 'Settings') iconName = focused ? 'person' : 'person-outline';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#A78BFA',
            tabBarInactiveTintColor: '#374151',
            tabBarStyle: {
              height: 64,
              paddingBottom: 10,
              paddingTop: 8,
              backgroundColor: '#111827',
              borderTopWidth: 1,
              borderTopColor: 'rgba(255,255,255,0.06)',
            },
            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: '600',
            },
          })}
        >
          <Tab.Screen name="Home" options={{ tabBarLabel: 'Home' }}>
            {(props) => <Home {...props} transactions={transactions} />}
          </Tab.Screen>
          <Tab.Screen name="Add" options={{ tabBarLabel: 'Add' }}>
            {(props) => <AddTransaction {...props} setTransactions={setTransactions} />}
          </Tab.Screen>
          <Tab.Screen name="Budget" options={{ tabBarLabel: 'Budget' }}>
            {(props) => (
              <Budget
                {...props}
                transactions={transactions}
                foodLimit={foodLimit} setFoodLimit={setFoodLimit}
                studyLimit={studyLimit} setStudyLimit={setStudyLimit}
                playLimit={playLimit} setPlayLimit={setPlayLimit}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="Settings" options={{ tabBarLabel: 'Profile' }}>
            {(props) => <Settings {...props} setTransactions={setTransactions} />}
          </Tab.Screen>
        </Tab.Navigator>
      </>
    );
  }

  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false, cardStyle: { backgroundColor: '#0F0F1A' } }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}