import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  Pressable,
  Image,
  Alert,
  StatusBar,
  Dimensions,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {TextInput} from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Animated, {FadeInDown} from 'react-native-reanimated';
import AntDesign from 'react-native-vector-icons/AntDesign';
import axios from 'axios';
import {LoginApi} from '../services/UserApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const Navigation = useNavigation();
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');

  const navigation = useNavigation();
  const [text, setText] = React.useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messageAlert, setMessageAlert] = useState(false);
  const [fcmToken, setFcmToken] = useState();
  const [errors, setError] = useState({});

  // console.log(fcmToken, 'fcm token==');
  useEffect(() => {
    getFcmToken();
  }, []);

  const getFcmToken = async () => {
    try {
      const Token = await AsyncStorage.getItem('fcmToken');
      // console.log(Token, 'token=====');
      if (Token !== null) {
        setFcmToken(Token);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const validateForm = () => {
    let errors = {};
    if (!userName) errors.userName = 'Username is required';
    if (!password) errors.password = 'Password is required';
    setError(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    // setIsLoading(true);
    // setMessageAlert(false);
    try {
      const userData = {
        phoneNumber: userName,
        password,
        device_token: fcmToken,
      };
      if (validateForm()) {
        setIsLoading(true);
        setMessageAlert(false);
        setError({});
        const res = await axios.post(LoginApi, userData);
       // console.log(res.data);
        if (res.data.status === 1) {
          await AsyncStorage.setItem(
            'token',
            JSON.stringify(res.data.user.access_token),
          );
          await AsyncStorage.setItem('userData', JSON.stringify(res.data.user));
          Navigation.replace('Root');

          setIsLoading(false);
        } else {
          setMessageAlert(true);
         // console.log('password not correct');
          setIsLoading(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView className="flex-1">
      {/* <ScrollView > */}
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../assets/images/welcomebg.png')}
        resizeMode="stretch"
        style={{flex: 1, width: '100%', height: '100%'}}>
        <View style={{flex: 1}}>
          <Pressable
            onPress={() => navigation.replace('Root')}
            className="bg-[#ffff]  py-1.5 my-3 mx-3 rounded-md justify-center items-center"
            style={{width: hp(5.2)}}>
            <AntDesign name="left" size={30} color={'#FF842B'} />
            {/* <Image source={require('../assets/images/less.png')} /> */}
          </Pressable>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(255, 108, 0.2, 0.7)',
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
            paddingHorizontal: 20,
            paddingVertical: 30,
          }}>
          <ScrollView>
            <Text className="text-white font-normal text-2xl">
              Welcome Back!
            </Text>
            <Text className="text-white font-normal text-base">
              Login Your Account
            </Text>

            <Animated.View
              className="mt-3 space-y-4"
              entering={FadeInDown.delay(200)
                .duration(600)
                .springify()
                .damping(10)}>
              <View>
                <TextInput
                  style={{width: '100%'}}
                  mode="flat"
                  outlineStyle={{
                    borderRadius: 15,
                    borderColor: '#FF6C02',
                    height: 55,
                  }}
                  label="Username"
                  value={userName}
                  theme={styles.textInputOutlineStyle}
                  onChangeText={text => setUserName(text)}
                />
                {messageAlert && (
                  <Text className="pl-2 text-sm text-white font-light">
                    Phone number incorrect.
                  </Text>
                )}
                {errors.userName ? (
                  <Text className="pl-2 text-sm text-white font-light">
                    {errors.userName}
                  </Text>
                ) : null}
              </View>
              <View>
                <TextInput
                  style={{width: '100%'}}
                  mode="flat"
                  outlineStyle={{
                    borderRadius: 15,
                    borderColor: '#FF6C02',
                    height: 55,
                  }}
                  theme={styles.textInputOutlineStyle}
                  label="Password"
                  value={password}
                  onChangeText={text => setPassword(text)}
                  right={
                    <TextInput.Icon
                      icon={isPasswordVisible ? 'eye' : 'eye-off'}
                      //name={isPasswordVisible ? 'eye-off' : 'eye'}
                      onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    />
                  }
                  secureTextEntry={!isPasswordVisible}
                />
                {messageAlert && (
                  <Text className="pl-2 text-sm text-white font-light">
                    Password incorrect.
                  </Text>
                )}
                {errors.password ? (
                  <Text className="pl-2 text-sm text-white font-light">
                    {errors.password}
                  </Text>
                ) : null}
              </View>
              {/* <Pressable
                onPress={() => navigation.navigate('ForgotPassword')}
                className="items-end">
                <Text className="text-white ">Forgot Password?</Text>
              </Pressable> */}
              <View className="items-center">
                <TouchableOpacity
                  onPress={handleSubmit}
                  className="bg-white rounded-sm py-2.5 items-center mt-5 justify-center"
                  style={{width: wp('40%')}}>
                  <Text className="text-black font-medium text-base">
                    Sign In{' '}
                    {isLoading && (
                      <ActivityIndicator size={'small'} color={'red'} />
                    )}
                  </Text>
                </TouchableOpacity>
              </View>
              {/* <Pressable className="flex-row justify-center items-center pt-4">
                <Text className="text-base font-semibold text-white ">
                  Don’t have an account?{' '}
                </Text>
                <Pressable
                  className="justify-center"
                  onPress={() => navigation.navigate('Register')}>
                  <Text className="text-base font-semibold  text-neutral-700 ">
                    Register Now
                  </Text>
                </Pressable>
              </Pressable> */}
            </Animated.View>
          </ScrollView>
        </View>
      </ImageBackground>
      {/* </ScrollView> */}
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  // textInputOutlineStyle: {
  //   colors: {
  //     placeholder: 'black',
  //     onSurfaceVariant: '#a1531e',
  //     //    text: 'white',
  //     primary: 'black',
  //     underlineColor: 'transparent',
  //     // background: '#ffff',
  //     // backgroundColor: '#ffff',
  //   },
  // },
  textInputOutlineStyle: {
    colors: {
      placeholder: '#FF6C02',
      primary: '#FF6C02',
      surfaceVariant: 'white',
      onSurfaceVariant: '#353036',
    },
    roundness: 2,
  },
});
