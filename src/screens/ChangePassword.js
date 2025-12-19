import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import React, {useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import {useDispatch, useSelector} from 'react-redux';
import {ChangePasswordApi} from '../services/UserApi';
import {Button, Snackbar} from 'react-native-paper';
import {setIsLoginRedux} from '../redux/action';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChangePassword = () => {
  const dispatch = useDispatch();
  const token = useSelector(item => item.login.isToken);

  const cleanedString = token?.replace(/"/g, '');
 // console.log(cleanedString, '===');
  const Navigation = useNavigation();
  const [oldPassword, setOldPassword] = useState();
  const [newPassword, setNewPassword] = useState();
  const [confirmPassword, setConfirmPassword] = useState();
  const [msg, setMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [visible, setVisible] = React.useState(false);

  const onToggleSnackBar = () => setVisible(!visible);

  const onDismissSnackBar = () => setVisible(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    const userData = {
      access_token: cleanedString,
      oldPassword,
      newPassword,
    };
   // console.log(userData);
    try {
      const res = await axios.post(ChangePasswordApi, userData);
      //console.log(res.data);
      setMsg(res?.data?.message);
      onToggleSnackBar();
      setIsLoading(false);
      if (res.data.status == 1) {
        const resLogout = await axios.post(
          `https://orangebiotech.in/orangeapp/wp-json/ogb/v1/userLogout/?access_token=${cleanedString}`,
        );
        if (resLogout.data.status === 1) {
          await AsyncStorage.removeItem('token');
          //console.log(resLogout.data, 'logout api');
          // setIsLogin(false);
          dispatch(setIsLoginRedux(false));
        } else if (resLogout.data.status === 0) {
          await AsyncStorage.removeItem('token');
         // console.log(resLogout, ' else logout api');
          // setIsLogin(false);
          dispatch(setIsLoginRedux(false));
        }
        Navigation.replace('Login')
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SafeAreaView className="bg-white flex-1 px-4 py-4 relative">
      <Pressable
        onPress={() => Navigation.goBack()}
        className="bg-[#FF6C02] py-1.5 px-1.5 rounded-md mb-4"
        style={{width: '11%'}}>
        <AntDesign name="left" size={30} color="#ffff" />
      </Pressable>
      <Text className="font-normal text-2xl text-black">Change Password</Text>
      <View className="space-y-5 mt-3">
        <TextInput
          className="border rounded-xl px-2 border-[#FF6C02]"
          placeholder="Old Password *"
          onChangeText={text => setOldPassword(text)}
          value={oldPassword}
        />
        <TextInput
          className="border rounded-xl px-2 border-[#FF6C02]"
          placeholder="New Password *"
          value={newPassword}
          onChangeText={text => setNewPassword(text)}
        />
        <TextInput
          className="border rounded-xl px-2 border-[#FF6C02]"
          placeholder="Confirm Password *"
          value={confirmPassword}
          onChangeText={text => setConfirmPassword(text)}
        />
        <TouchableOpacity
          onPress={handleSubmit}
          className="bg-[#FF6C02] justify-center items-center rounded-full py-2.5 ">
          <Text className="text-white font-semibold text-base">
            Submit{' '}
            {isLoading && <ActivityIndicator size={'small'} color={'#ffff'} />}
          </Text>
        </TouchableOpacity>
      </View>
      <Snackbar
        visible={visible}
        onDismiss={onDismissSnackBar}
        action={{
          label: 'Undo',
          onPress: () => {
            // Do something
          },
        }}>
        {msg}
      </Snackbar>
    </SafeAreaView>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({});
