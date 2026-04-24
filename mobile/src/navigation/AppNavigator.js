import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import HomeScreen    from '../screens/HomeScreen'
import BorrowScreen  from '../screens/BorrowScreen'
import HistoryScreen from '../screens/HistoryScreen'
import LoginScreen   from '../screens/LoginScreen'

const Stack = createNativeStackNavigator()

const NAVY = '#1E3A5F'

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: NAVY },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
        }}
      >
        <Stack.Screen name="Login"   component={LoginScreen}   options={{ headerShown: false }} />
        <Stack.Screen name="Home"    component={HomeScreen}    options={{ title: 'Browse Books' }} />
        <Stack.Screen name="Borrow"  component={BorrowScreen}  options={{ title: 'Book Detail' }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'My Borrows' }} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
