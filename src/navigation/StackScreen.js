import {StyleSheet, Text, View, Button, Pressable} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Product from '../screens/Product';
import ProductView from '../screens/ProductView';
import Profile from '../screens/Profile';
import EditProfile from '../screens/EditProfile';
import ChangePassword from '../screens/ChangePassword';
import ForgotPassword from '../screens/ForgotPassword';
import Home from '../screens/Home';
import Cart from '../screens/Cart';
import VisualAid from '../screens/VisualAid';

const AuthStack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();
const ProductStack = createNativeStackNavigator();
const VisualStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();

export const AuthStackScreen = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <AuthStack.Screen name="login" component={Login} />
      <AuthStack.Screen name="register" component={Register} />
      <AuthStack.Screen name="forgotPassword" component={ForgotPassword} />
    </AuthStack.Navigator>
  );
};

export const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <HomeStack.Screen name="HomeStack" component={Home} />
    </HomeStack.Navigator>
  );
};
export const ProductStackScreen = () => {
  return (
    <ProductStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <ProductStack.Screen name="Product" component={Product} />
      <ProductStack.Screen name="ProductViews" component={ProductView} />
    </ProductStack.Navigator>
  );
};

export const ProfileStackScreen = () => {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <ProfileStack.Screen name="ProfileStack" component={Profile} />
      <ProfileStack.Screen name="EditProfile" component={EditProfile} />
      <ProfileStack.Screen name="ChangePassword" component={ChangePassword} />
    </ProfileStack.Navigator>
  );
};
export const VisualStackScreen = () => {
  return (
    <VisualStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <VisualStack.Screen name="VisualAidStack" component={VisualAid} />
    </VisualStack.Navigator>
  );
};
export const CartStackScreen = () => {
  return (
    <CartStackScreen
      screenOptions={{
        headerShown: false,
      }}>
      <CartStack.Screen name="CartStack" component={Cart} />
    </CartStackScreen>
  );
};
