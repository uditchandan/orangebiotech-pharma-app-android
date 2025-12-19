import {
  StyleSheet,
  Text,
  View,
  Platform,
  PermissionsAndroid,
  SafeAreaView,
  LogBox,
  Alert,
} from 'react-native';
import React, {useEffect} from 'react';
import {
  NavigationContainer,
  DarkTheme,
  useNavigation,
} from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
// import NavigationService from '../navigation/NavigationService';
import {requestUserPermission} from './src/utils/Notification_helper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {setIsLoginRedux} from './src/redux/action';
import NavigationService from './src/navigation/NavigationService';
import SplashScreen from 'react-native-splash-screen';

export async function notificationListener() {
  // const dispatch=useDispatch()
  const unsubscribe = messaging().onMessage(async remoteMessage => {
    // console.log('open app message', remoteMessage);
    //setNotification(dispatch(remoteMessage))
    // NavigationService.navigate('Notification')
  });

  messaging().onNotificationOpenedApp(remoteMessage => {
    // console.log(
    //   'Notification caused app to open from background state:',
    //   remoteMessage,
    // );
    // navigation.navigate(remoteMessage.data.type);
  });
  // Check whether an initial notification is available
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        // console.log(
        //   'Notification caused app to open from quit state:',
        //   remoteMessage.notification,
        // );
        // setInitialRoute(remoteMessage.data.type); // e.g. "Settings"
      }
      // setLoading(false);
    });
  return unsubscribe;
}
const App = () => {
  const linking = {
    prefixes: ['https://www.orangebiotech.in/app'],
    config: {
      screens: {
        Root: {
          screens: {
            // Home: 'Home', // Example route for DrawerNavigator
            ProductView: 'ProductView/:id', // Nested route inside Drawer
          },
        },
      },
    },
  };

  useEffect(() => {
    if (Platform.OS == 'android') {
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      )
        .then(res => {
          //console.log('res+++++', res);
          requestUserPermission();
          notificationListener();
        })
        .catch(error => {
          console.log(error);
        });
    } else {
      requestUserPermission();
      notificationListener();
    }
  }, []);
  // const HandleDeeLinking = () => {
  //   const Navigation = useNavigation();
  //   const loginData = useSelector(item => item.login.isLogin);
  //   const handleDynamicLink = link => {
  //     console.log(link, 'link');
  //     let id = link.url.split('=').pop();
  //     console.log(id, 'deep link id');
  //     if (link.url) {
  //       Navigation.navigate('Root', {screen: 'ProductView', params: {id}});
  //     } else {
  //       Alert.alert('Technical error');
  //     }
  //   };
  //   useEffect(() => {
  //     const handleInitialLink = async () => {
  //       const link = await dynamicLinks().getInitialLink();
  //       console.log(link, 'deep link');
  //       if (link) {
  //         let id = link.url.split('=').pop();
  //         Navigation.navigate('Root', {screen: 'ProductView', params: {id}});
  //       }
  //     };
  //     const unsubscribe = dynamicLinks().onLink(handleDynamicLink);
  //     setTimeout(() => {
  //       handleInitialLink();
  //     }, 2000);
  //     return () => {
  //       unsubscribe();
  //     };
  //   }, []);
  //   return null;
  // };
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  return (
    <NavigationContainer
      linking={linking}
      ref={ref => NavigationService.setTopLevelNavigator(ref)}>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
