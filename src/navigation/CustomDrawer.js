import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Share,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {DrawerContentScrollView, DrawerItem} from '@react-navigation/drawer';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Foundation from 'react-native-vector-icons/Foundation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useDispatch, useSelector} from 'react-redux';
import {
  setIsLoginRedux,
  setIsRegisterRedux,
  setIsTokenRedux,
} from '../redux/action';
import axios from 'axios';
import RNFetchBlob from 'rn-fetch-blob';

const CustomDrawer = props => {
  // const pdfUrl = 'https://www.africau.edu/images/default/sample.pdf';
  const dispatch = useDispatch();
  const loginData = useSelector(item => item.login.isLogin);

  const [isToken, setIsToken] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const [pfdData, setPdfData] = useState();
  const [isDownload, setIsDownload] = useState(false);
  // const [isLogin, setIsLogin] = useState(false);
  const [isDiv, setIsDiv] = useState(false);

  useEffect(() => {
    getToken();
  }, []);

  const getToken = async () => {
    try {
      const Token = await AsyncStorage.getItem('token');
      const Register = await AsyncStorage.getItem('register');
      console.log(Register, 'register token');
      if (Token !== null) {
        // setIsLogin(true);
        setIsToken(Token);
        dispatch(setIsTokenRedux(Token));
        dispatch(setIsLoginRedux(true));
      }
      if (Register !== null) {
        // setIsLogin(true);
        dispatch(setIsRegisterRedux(true));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogoutButton = () => {
    Alert.alert('Logout', 'Do you want to logout ?', [
      {
        text: 'Cancel',
        onPress: () => {
          console.log('Cancel');
        },
        style: 'cancel',
      },
      {
        text: 'Ok',
        onPress: () => handleLogout(),
      },
    ]);
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      const res = await axios.post(
        `https://orangebiotech.in/orangeapp/wp-json/ogb/v1/userLogout/?access_token=${isToken}`,
      );
      if (res.data.status === 1) {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('register');
        await AsyncStorage.removeItem('cart');
        await AsyncStorage.removeItem('userData');
        // console.log(res, 'logout api');
        // setIsLogin(false);
        dispatch(setIsLoginRedux(false));
        dispatch(setIsRegisterRedux(false));
      } else if (res.data.status === 0) {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('register');
        await AsyncStorage.removeItem('cart');
        await AsyncStorage.removeItem('userData');

        // console.log(res, ' else logout api');
        // setIsLogin(false);
        dispatch(setIsLoginRedux(false));
        dispatch(setIsRegisterRedux(false));
      } else {
        Alert.alert('Multiple device login !');
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPdfData();
  }, []);
  const getPdfData = async () => {
    try {
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/get-pdf-link?location=primary&menu_item_title=Open PDF',
      );
      setPdfData(res.data.url);
      // console.log(res.data, 'pdf data ================');
    } catch (error) {}
  };
  const handlePdfDownload = async () => {
    const {config, fs} = RNFetchBlob;
    const downloadDir = fs.dirs.DownloadDir;
    const randomFileName = `orange_${Math.random()}.pdf`;
    const downloadPath = `${downloadDir}/${randomFileName}`;

    config({
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        path: downloadPath,
      },
    })
      .fetch('GET', pfdData)
      .then(res => {
        Alert.alert('Pdf Download successful!!');
        // console.log('Download successful', res.path());
      })
      .catch(error => {
        // console.log('Download error', error);
      });
  };
  const handleShare = () => {
    Share.share({
      message: 'https://orangebiotech.page.link/V9Hh',
    });
  };
  return (
    <View style={{flex: 1}}>
      <View
        style={{
          height: hp(15),
          backgroundColor: '#ffff',
        }}>
        <TouchableOpacity
          onPress={() => props.navigation.closeDrawer()}
          className=" items-end px-1">
          <MaterialIcons name="close" size={25} color={'black'} className="" />
        </TouchableOpacity>
        <View className="px-3">
          <Image
            source={require('../assets/images/orange_drawer.png')}
            className="mx-3"
            resizeMode="contain"
            style={{width: '60%', height: hp(10)}}
          />
        </View>
      </View>
      <View
        style={{
          borderWidth: 0.5,
          borderBottomColor: '#fdfdfd',
          borderBottomWidth: StyleSheet.hairlineWidth,
        }}
      />
      {isLoading ? (
        <ActivityIndicator size={'large'} color={'#FF6C02'} />
      ) : (
        <DrawerContentScrollView {...props}>
          <View className="space-y-[-2]">
            <DrawerItem
              label={'Home'}
              labelStyle={{
                color: '#2D2D2D',
                fontWeight: '500',
                fontSize: 14,
              }}
              icon={() => (
                <View
                  className="bg-[#FF6C02] justify-center items-center rounded-full"
                  style={{width: 35, height: 35, marginRight: -15}}>
                  <FontAwesome
                    name="home"
                    size={25}
                    color={'#ffff'}
                    className=""
                  />
                </View>
              )}
              onPress={() => props.navigation.navigate('BottomTab')}
            />
            {loginData && (
              <DrawerItem
                label={'Profile'}
                labelStyle={{
                  color: '#2D2D2D',
                  fontWeight: '500',
                  fontSize: 14,
                }}
                icon={() => (
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35, marginRight: -15}}>
                    <FontAwesome
                      name="user"
                      size={25}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                )}
                onPress={() => props.navigation.navigate('ProfileDrawer')}
              />
            )}
            {loginData && (
              <DrawerItem
                label={'My Order'}
                labelStyle={{
                  color: '#2D2D2D',
                  fontWeight: '500',
                  fontSize: 14,
                }}
                icon={() => (
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35, marginRight: -15}}>
                    <FontAwesome
                      name="shopping-cart"
                      size={25}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                )}
                onPress={() => props.navigation.navigate('MyOrder')}
              />
            )}

            <DrawerItem
              label={'About'}
              labelStyle={{
                color: '#2D2D2D',
                fontWeight: '500',
                fontSize: 14,
              }}
              icon={() => (
                <View
                  className="bg-[#FF6C02] justify-center items-center rounded-full"
                  style={{width: 35, height: 35, marginRight: -15}}>
                  <FontAwesome
                    name="info-circle"
                    size={25}
                    color={'#ffff'}
                    className=""
                  />
                </View>
              )}
              onPress={() => props.navigation.navigate('About')}
            />
            <DrawerItem
              label={'Contact'}
              labelStyle={{
                color: '#2D2D2D',
                fontWeight: '500',
                fontSize: 14,
              }}
              icon={() => (
                <View
                  className="bg-[#FF6C02] justify-center items-center rounded-full"
                  style={{width: 35, height: 35, marginRight: -15}}>
                  <FontAwesome
                    name="phone"
                    size={25}
                    color={'#ffff'}
                    className=""
                  />
                </View>
              )}
              onPress={() => props.navigation.navigate('Contact')}
            />
            {/* {loginData && (
              <DrawerItem
                label={'Downloads'}
                labelStyle={{
                  color: '#2D2D2D',
                  fontWeight: '500',
                  fontSize: 14,
                }}
                icon={() => (
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35, marginRight: -15}}>
                    <MaterialCommunityIcons
                      name="file-download"
                      size={25}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                )}
                onPress={handlePdfDownload}
              />
             
                         )} */}
            {loginData && (
              <Pressable
                className="flex-row space-x-3 px-5 py-2.5 items-center  justify-between"
                onPress={() => setIsDownload(!isDownload)}>
                <View className="flex-row items-center space-x-4">
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35}}>
                    <MaterialCommunityIcons
                      name="file-download"
                      size={25}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                  <Text
                    style={{color: '#2D2D2D', fontWeight: '500', fontSize: 14}}>
                    Downloads
                  </Text>
                </View>

                <Feather
                  name={isDownload ? 'chevron-down' : 'chevron-right'}
                  size={20}
                  color={'black'}
                  className=""
                />
              </Pressable>
            )}

            <View>
              {isDownload && (
                <View className="w-[100%] px-3 rounded-md space-y-3 pl-[70] py-1">
                  <TouchableOpacity
                    className="flex-row space-x-2"
                    onPress={handlePdfDownload}>
                    <FontAwesome
                      name="caret-right"
                      size={20}
                      color={'#747476'}
                      className=""
                    />
                    <Text style={styles.textList}>Price List</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="flex-row space-x-2"
                    onPress={handlePdfDownload}>
                    <FontAwesome
                      name="caret-right"
                      size={20}
                      color={'#747476'}
                      className=""
                    />
                    <Text style={styles.textList}>MRP Price List</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <DrawerItem
              label={'Share App'}
              labelStyle={{
                color: '#2D2D2D',
                fontWeight: '500',
                fontSize: 14,
              }}
              icon={() => (
                <View
                  className="bg-[#FF6C02] justify-center items-center rounded-full"
                  style={{width: 35, height: 35, marginRight: -15}}>
                  <FontAwesome
                    name="share-alt"
                    size={25}
                    color={'#ffff'}
                    className=""
                  />
                </View>
              )}
              onPress={handleShare}
            />
            <DrawerItem
              label={'Feedback'}
              labelStyle={{
                color: '#2D2D2D',
                fontWeight: '500',
                fontSize: 14,
              }}
              icon={() => (
                <View
                  className="bg-[#FF6C02] justify-center items-center rounded-full"
                  style={{width: 35, height: 35, marginRight: -15}}>
                  <MaterialIcons name="feedback" size={25} color="#ffff" />
                </View>
              )}
              // onPress={() => props.navigation.navigate('Home')}
            />
            {loginData && (
              <DrawerItem
                label={'Transporter List'}
                labelStyle={{
                  color: '#2D2D2D',
                  fontWeight: '500',
                  fontSize: 14,
                }}
                icon={() => (
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35, marginRight: -15}}>
                    <Foundation
                      name="clipboard-notes"
                      size={25}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                )}
                // onPress={() => props.navigation.navigate('Home')}
              />
            )}
            <View className="px-5 py-2.5">
              <TouchableOpacity
                onPress={() => setIsDiv(!isDiv)}
                className="justify-between flex-row items-center">
                <View className="flex-row space-x-2.5 items-center">
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35}}>
                    <Entypo
                      name="add-to-list"
                      size={20}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                  <Text
                    style={{color: '#2D2D2D', fontWeight: '500', fontSize: 14}}>
                    Other Divisions
                  </Text>
                </View>

                <Feather
                  name={isDiv ? 'chevron-down' : 'chevron-right'}
                  size={20}
                  color={'black'}
                  className=""
                />
              </TouchableOpacity>
              {isDiv && (
                <View className="w-[100%] px-3 rounded-md space-y-3 pl-[70] py-1">
                  <Pressable className="flex-row space-x-2 ">
                    <FontAwesome
                      name="caret-right"
                      size={20}
                      color={'#747476'}
                      className=""
                    />
                    <Text style={styles.textList}>Koro Lifecare</Text>
                  </Pressable>
                  <Pressable className=" flex-row space-x-2">
                    <FontAwesome
                      name="caret-right"
                      size={20}
                      color={'#747476'}
                      className=""
                    />
                    <Text style={styles.textList}>Coskin Care</Text>
                  </Pressable>
                </View>
              )}
            </View>

            {loginData ? (
              <DrawerItem
                label={'Logout'}
                labelStyle={{
                  color: '#2D2D2D',
                  fontWeight: '500',
                  fontSize: 14,
                }}
                icon={() => (
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35, marginRight: -15}}>
                    <AntDesign
                      name="login"
                      size={22}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                )}
                onPress={handleLogoutButton}
              />
            ) : (
              <DrawerItem
                label={'Login'}
                labelStyle={{
                  color: '#2D2D2D',
                  fontWeight: '500',
                  fontSize: 14,
                }}
                icon={() => (
                  <View
                    className="bg-[#FF6C02] justify-center items-center rounded-full"
                    style={{width: 35, height: 35, marginRight: -15}}>
                    <AntDesign
                      name="logout"
                      size={22}
                      color={'#ffff'}
                      className=""
                    />
                  </View>
                )}
                onPress={() => props.navigation.navigate('Login')}
              />
            )}
          </View>
        </DrawerContentScrollView>
      )}
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  textList: {
    color: '#2D2D2D',
    fontWeight: '500',
    fontSize: 14,
  },
});
