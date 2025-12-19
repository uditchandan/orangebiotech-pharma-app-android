import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
// import NavigationService from '../navigation/NavigationService';


export async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  
    if (enabled) {
     // console.log('Authorization status:', authStatus);
      getDeviceToken();
    }
  }

  const getDeviceToken = async () => {
    try {
      let token = await messaging().getToken();
     // console.log('tokennnnn',token)
      await AsyncStorage.setItem('fcmToken', token);
    } catch (error) {
      console.log('Error:', error);
    }
  };

  export const backgroundHandler = () => {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      //console.log('Message handled in the background!', remoteMessage);
      // Handle background messages
  
    //console.log(remoteMessage,'=============')
    });
  };