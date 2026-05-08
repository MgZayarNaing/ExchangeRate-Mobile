import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen'
import SettingScreen from '../screens/SettingScreen'
import {Colors} from '../constants/Colors'

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator 
                screenOptions={{
                    tabBarActiveTintColor: Colors.primary,
                    tabBarInactiveTintColor: Colors.gray,
                    headerShown: false,
                    tabBarStyle: {
                        paddingBottom: 5,
                        height: 60,
                        backgroundColor: Colors.background
                    }


                }}
            >
                {/* <Tab.Screen name="Home" component={HomeScreen} /> */}
                <Tab.Screen name='Home' component={HomeScreen}  options={{title: 'Home'}}/>
                <Tab.Screen name='Setting' component={SettingScreen} options={{title: 'Setting'}} />
            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default AppNavigator