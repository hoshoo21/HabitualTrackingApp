import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Auth from '../screens/Auth';

const AuthStack = () => {
  const Stack = createNativeStackNavigator();
  return (
        <Stack.Navigator>
            <Stack.Screen name="auth" component={Auth} />
        </Stack.Navigator>
    )
}

export default AuthStack

const styles = StyleSheet.create({})