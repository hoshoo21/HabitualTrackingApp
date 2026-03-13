import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Auth from '../screens/Auth';
import { BottomTabNavigator } from './BottomTabNavigator';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

const RouteGuard=({children})=>{
    const isAuth = false;
    const navigation = useNavigation();
    useEffect(()=>{
        if (!isAuth){
            navigation.navigate("Auth");
        }
    },[]);
    return <>{children}</>

}

export const StackNavigator = () => {
  console.log("rendering basic stack");
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />

    </Stack.Navigator>
  );
};