import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  Pressable,
  TextInput,
  TouchableOpacity,
  Button,
} from 'react-native';
import React, {useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
const ForgotPassword = () => {
  const Navigation = useNavigation();
  const [confirm, setConfirm] = useState(null);
  console.log(confirm, '======');

  // Handle the button press
  const signInWithPhoneNumber = async phoneNumber => {
   // console.log(phoneNumber, 'phone===');
    try {
      const confirmation = await auth().signInWithPhoneNumber(phoneNumber);

      setConfirm(confirmation);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SafeAreaView
      style={{flex: 1, backgroundColor: 'rgba(255, 108, 0.2, 0.8)'}}
      className="px-3 py-4">
      <StatusBar hidden={false} backgroundColor="rgba(255, 108, 0.2, 0.8)" />
      <Pressable
        onPress={() => Navigation.goBack()}
        className="bg-[#ffff] py-1.5 px-1.5 rounded-md"
        style={{width: '11%'}}>
        <AntDesign name="left" size={30} color="#FF6C02" />
      </Pressable>
      <Text className="font-bold text-2xl text-white mt-5">
        Forgot Password
      </Text>
      <TextInput
        className="border rounded-xl px-2 border-[#FF6C02] bg-white mt-2"
        placeholder="Enter your phone number *"
      />
      <View
        style={{marginTop: 30, justifyContent: 'center', alignItems: 'center'}}>
        <TouchableOpacity
          onPress={() => signInWithPhoneNumber('+91 7979011230')}
          className="bg-white w-[25%] justify-center items-center py-2 rounded-lg">
          <Text className="font-medium text-lg">Submit</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({});
