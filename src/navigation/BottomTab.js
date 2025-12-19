import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  BackHandler,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Product from '../screens/Product';
import VisualAid from '../screens/VisualAid';
import Cart from '../screens/Cart';
import Profile from '../screens/Profile';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Login from '../screens/Login';
import {useSelector} from 'react-redux';
import Register from '../screens/Register';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  const loginData = useSelector(item => item.login.isLogin);
  const isRegister = useSelector(item => item.login.isRegister);
  return (
    <View
      style={{
        flex: 1,
         backgroundColor: '#ffff',
      }}>
      <Tab.Navigator
        initialRouteName="Home"
        initialRoute={'Home'}
        backBehavior="initialRoute"
        screenOptions={{
          tabBarShowLabel: false,
          // headerShown: false,
          tabBarStyle: {
            //  position: 'absolute',
            // bottom: 0,
            // right: 0,
            // left: 0,
            elevation: 0,
            height: hp(10),
            borderTopRightRadius: 30,
            borderTopLeftRadius: 30,
            backgroundColor: '#FF6C02',

            // borderRadius:30,
            paddingBottom: 0,
          },
          tabBarHideOnKeyboard: true,
          headerShown: false,
        }}>
        <Tab.Screen
          name={loginData ? 'Profile' : 'LoginProfile'}
          component={loginData ? Profile : Login}
          options={{
            headerShown: false,
            tabBarStyle: {display: 'none'},

            tabBarIcon: ({focused}) => {
              return (
                <View style={focused ? styles.activeBg : styles.inActive}>
                  <FontAwesome
                    name="user-o"
                    size={focused ? 20 : 25}
                    color={focused ? '#FF6C02' : '#ffff'}
                  />
                  <Text
                    style={focused ? styles.activeText : styles.inActiveText}>
                    Profile
                  </Text>
                </View>
              );
            },
          }}
        />
        <Tab.Screen
          name={'product'}
          component={Product}
          options={{
          //  tabBarStyle: {display: 'none'},
            headerShown: false,
            tabBarIcon: ({focused}) => {
              return (
                <View style={focused ? styles.activeBg : styles.inActive}>
                  <Feather
                    name="box"
                    size={focused ? 20 : 25}
                    color={focused ? '#FF6C02' : '#ffff'}
                  />
                  <Text
                    style={focused ? styles.activeText : styles.inActiveText}>
                    Products
                  </Text>
                </View>
              );
            },
          }}
        />
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            //tabBarStyle: {display: 'none'},
            tabBarIcon: ({focused}) => {
              return (
                <View
                  style={{
                    top: Platform.OS == 'ios' ? -10 : -30,
                    width: Platform.OS == 'ios' ? 50 : 60,
                    height: Platform.OS == 'ios' ? 50 : 60,
                    borderRadius: Platform.OS == 'ios' ? 25 : 35,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FF6C02',
                    borderColor: '#ffff',
                    borderWidth: 4,
                    // borderBottomWidth: 4,
                    // borderLeftWidth: 4,
                    // borderRightWidth: 4,
                  }}>
                  <FontAwesome name="home" size={25} color={'#ffff'} />
                  <Text style={{fontSize: 12, color: '#ffff'}}>Home</Text>
                </View>
              );
            },
          }}
        />

        {loginData || isRegister ? (
          <Tab.Screen
            name={'VisualAid'}
            component={VisualAid}
            options={{
              //tabBarStyle: {display: 'none'},
              headerShown: false,
              tabBarIcon: ({focused}) => {
                return (
                  <View style={focused ? styles.activeBg : styles.inActive}>
                    <AntDesign
                      name="picture"
                      size={focused ? 20 : 25}
                      color={focused ? '#FF6C02' : '#ffff'}
                    />
                    <Text
                      style={focused ? styles.activeText : styles.inActiveText}>
                      Visual Aid
                    </Text>
                  </View>
                );
              },
            }}
          />
        ) : (
          <Tab.Screen
            name={'RegisterVisual'}
            component={Register}
            options={{
               tabBarStyle: {display: 'none'},
              headerShown: false,
              tabBarIcon: ({focused}) => {
                return (
                  <View style={focused ? styles.activeBg : styles.inActive}>
                    <AntDesign
                      name="picture"
                      size={focused ? 20 : 25}
                      color={focused ? '#FF6C02' : '#ffff'}
                    />
                    <Text
                      style={focused ? styles.activeText : styles.inActiveText}>
                      Visual Aid
                    </Text>
                  </View>
                );
              },
            }}
          />
        )}

        {loginData ? (
          <Tab.Screen
            name={'Cart'}
            component={Cart}
            options={({route}) => ({
              tabBarIcon: ({focused}) => {
                return (
                  <View style={focused ? styles.activeBg : styles.inActive}>
                    <Feather
                      name="shopping-cart"
                      size={focused ? 20 : 25}
                      color={focused ? '#FF6C02' : '#ffff'}
                    />
                    <Text
                      style={focused ? styles.activeText : styles.inActiveText}>
                      Cart
                    </Text>
                  </View>
                );
              },
            })}
          />
        ) : (
          <Tab.Screen
            name={'loginPage'}
            component={Login}
            options={({route}) => ({
              tabBarStyle: {display: 'none'},

              tabBarIcon: ({focused}) => {
                return (
                  <View style={focused ? styles.activeBg : styles.inActive}>
                    <Feather
                      name="shopping-cart"
                      size={focused ? 20 : 25}
                      color={focused ? '#FF6C02' : '#ffff'}
                    />
                    <Text
                      style={focused ? styles.activeText : styles.inActiveText}>
                      Cart
                    </Text>
                  </View>
                );
              },
            })}
          />
        )}
      </Tab.Navigator>
    </View>
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  activeBg: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffff',
    borderRadius: 30,
    height: 55,
    width: 55,
    elevation: 4,
  },
  inActive: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeText: {
    fontSize: 10,
    color: '#FF6C02',
    textAlign: 'center',
  },
  inActiveText: {
    fontSize: 12,
    color: '#ffff',
    textAlign: 'center',
  },
});
