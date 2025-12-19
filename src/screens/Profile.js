import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profile = () => {
  const Navigation = useNavigation();
  const [userName, setUserName] = useState();
  const [user, setUser] = useState();

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const UserData = await AsyncStorage.getItem('userData');
      //console.log(UserData, 'profile page api');
      const parsedUserData = JSON.parse(UserData);
      setUser(parsedUserData);
    } catch (error) {}
  };
  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={() => Navigation.goBack()}
        className="bg-[#FF6C02] py-1.5 rounded-md m-3 justify-center items-center"
        style={{width: hp(5.2)}}>
        <AntDesign name="left" size={30} color="#ffff" />
      </Pressable>
      <View
        className=" justify-center items-center"
        style={{width: '100%', height: hp(20), position: 'relative'}}>
        <Image
          source={require('../assets/images/user.png')}
          style={{width: hp(18)}}
          resizeMode="contain"
        />
        <View
          className="bg-[#FF6C02] rounded-full justify-center items-center"
          style={{
            width: hp(6.5),
            height: hp(6.5),
            position: 'absolute',
            bottom: 0,
            flex: 1,
            left: '53%',
          }}>
          <FontAwesome name="camera" size={25} color="#ffff" />
        </View>
      </View>

      <ScrollView className="bg-white">
        <View className="px-4 py-3 space-y-7 mt-3">
          <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-xl text-neutral-700">
              Username
            </Text>
            <Text className=" font-normal text-xl text-black">
              {user?.name}
            </Text>
          </View>
          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-xl text-neutral-700">Email</Text>
            <Text className=" font-normal text-xl text-black">
              {user?.email}
            </Text>
          </View>

          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-xl text-neutral-700">Phone</Text>
            <Text className=" font-normal text-xl text-black">
              {user?.phoneNumber}
            </Text>
          </View>

          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-xl text-neutral-700">
              Address
            </Text>
            <Text className=" font-normal text-xl text-black">
              {user?.district} {user?.state}
            </Text>
          </View>

          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          {/* <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-xl text-neutral-700">
              Working Areas
            </Text>
            <Text className=" font-normal text-xl text-black">
              {user?.working_area}
            </Text>
          </View> */}

          {/* <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} /> */}
          <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-xl text-neutral-700">
              License
            </Text>
            <Text className=" font-normal text-xl text-black">
              {user?.drug_license}
            </Text>
          </View>
        </View>
        <View className="px-4 space-y-4 mt-4">
          {/* <TouchableOpacity
            onPress={() => Navigation.navigate('ChangePassword')}
            className="justify-center items-center py-2.5 rounded-full "
            style={{borderColor: '#FF6C02', borderWidth: 1}}>
            <Text className="text-[#ff6c02] font-medium text-base">
              Change Password
            </Text>
          </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => Navigation.navigate('EditProfile')}
            className="bg-[#FF6C02] justify-center items-center py-2.5 rounded-full mb-10">
            <Text className="text-white font-medium text-base">
              Edit Profile
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    // paddingHorizontal: 15,
    // paddingVertical: 10,
  },
});
