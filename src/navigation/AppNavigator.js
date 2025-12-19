import React, {useState, useEffect} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import DrawerNavigator from './DrawerNavigator';
import Welcome from '../screens/Welcome';
import Login from '../screens/Login';
import EditProfile from '../screens/EditProfile';
import ChangePassword from '../screens/ChangePassword';
import Register from '../screens/Register';
import ForgotPassword from '../screens/ForgotPassword';
import Payment from '../screens/Payment';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {

  return (
   
     <Stack.Navigator
      initialRouteName="Root"
      screenOptions={{
        headerShown: false,
        presentation: 'modal',
        animationTypeForReplace: 'push',
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="Root" component={DrawerNavigator} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen name="Payment" component={Payment} />
    </Stack.Navigator>
  
  );
};

export default AppNavigator;

const styles = StyleSheet.create({});
