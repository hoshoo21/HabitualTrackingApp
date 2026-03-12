import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStaticNavigation } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';

import Login from '../screens/Login';
import Home from '../screens/Home';

const RootStack = createBottomTabNavigator({
    screenOptions:({route})=>({
        
        tabBarIcon:({focused, color,size})=>{
            console.log(route.name);
            let iconName;
            if (route.name === 'Home') {
                iconName = focused
                  ? 'information-circle'
                  : 'information-circle-outline';
              } else if (route.name === 'Login') {
                iconName = focused ? 'list' : 'list-outline';
              }
            return <Ionicons name={iconName} size={size} color={color}/>
        },
        tabBarActiveTintColor:'tomato',
        tabBarInactiveTintColor:'gray'
    }),
   
    screens:{
        Home:{
            screen:Home,
            options:{headerShown:false}
        },
        Login:{
            screen:Login
        }
    }
});

const BasicNavgiation = createStaticNavigation(RootStack);


export default BasicNavgiation;