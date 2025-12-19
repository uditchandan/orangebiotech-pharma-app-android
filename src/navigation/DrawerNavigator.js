import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import Home from '../screens/Home';
import CustomDrawer from './CustomDrawer';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ProductView from '../screens/ProductView';
import Profile from '../screens/Profile';
import BottomTab from './BottomTab';
import About from '../screens/About';
import Contact from '../screens/Contact';
import {CartStackScreen, ProfileStackScreen} from './StackScreen';
import Notifications from '../screens/Notifications';
import OfferPage from '../screens/OfferPage';
import UpcomingProducts from '../screens/UpcomingProducts';
import Promotional from '../screens/Promotional';
import CalculatorPage from '../screens/CalculatorPage';
import NewLaunch from '../screens/NewLaunch';
import MyOrder from '../screens/MyOrder';
const Drawer = createDrawerNavigator();
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        drawerActiveBackgroundColor: '#7abf49',
        drawerActiveTintColor: '#ffff',
        drawerInactiveTintColor: '#2D2D2D',
        // headerShown: false,

        drawerStyle: {
          width: hp(40),
        },
        drawerLabelStyle: {
          fontSize: 14,
          lineHeight: 15,
        },
        headerShown: false,
      }}>
      <Drawer.Screen name="BottomTab" component={BottomTab} />
      <Drawer.Screen name="About" component={About} />
      <Drawer.Screen name="Contact" component={Contact} />
      <Drawer.Screen name="ProfileDrawer" component={ProfileStackScreen} />
      <Drawer.Screen name="CartDrawer" component={CartStackScreen} />
      <Drawer.Screen name="ProductView" component={ProductView} />
      <Drawer.Screen name="Notifications" component={Notifications} />
      <Drawer.Screen name="OfferPage" component={OfferPage} />
      <Drawer.Screen name="UpcomingProducts" component={UpcomingProducts} />
      <Drawer.Screen name="Promotional" component={Promotional} />
      <Drawer.Screen name="CalculatorPage" component={CalculatorPage} />
      <Drawer.Screen name='NewLaunch' component={NewLaunch}/>
      <Drawer.Screen name='MyOrder' component={MyOrder}/>
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({});
