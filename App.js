import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {StackNavigator} from './scr/navigation/BasicNavigation';
import AuthStack from './scr/navigation/AuthStack';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  
  const isAuth = false;
  return (
    <NavigationContainer>
      { isAuth===false?<AuthStack/>: <StackNavigator />}
    </NavigationContainer>
    );
}
