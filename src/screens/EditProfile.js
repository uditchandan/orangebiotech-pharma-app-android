import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  TextInput,
  Pressable,
  Alert,
  ActivityIndicator,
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
import axios from 'axios';

const EditProfile = () => {
  const Navigation = useNavigation();
  const [user, setUser] = useState();
  // console.log(user?.name, 'user name  data');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [addressDist, setAddressDist] = useState('');
  const [workingArea, setWorkingArea] = useState('');
  const [license, setLicense] = useState('');
  const [state, setState] = useState('');
  // console.log(user, 'user data');
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const UserData = await AsyncStorage.getItem('userData');
      // console.log(UserData, 'profile page api');
      const parsedUserData = JSON.parse(UserData);
      setUser(parsedUserData);
      setName(parsedUserData.name);
      setEmail(parsedUserData.email);
      setLicense(parsedUserData.drug_license);
      setWorkingArea(parsedUserData.working_area);
      setAddressDist(parsedUserData.district);
      setState(parsedUserData.state);

      // setAddress(parsedUserData.district)
    } catch (error) {
      console.log(error);
    }
  };

  const updateProfile = async () => {
    setIsLoading(true);
    try {
      const userData = {
        access_token: user.access_token,
        personName: name,
        email: email,
        state: state,
        district: addressDist,
        working_area: workingArea,
        drug_license: license,
      };
     // console.log(userData, 'submit data');
      const res = await axios.put(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/ogbEditProfile',
        userData,
      );
      await AsyncStorage.setItem('userData', JSON.stringify(res.data.user));
      // console.log(res.data, 'edit data ->>');
      Alert.alert('Alert Title', res.data.message, [
        {text: 'OK', onPress: () => Navigation.navigate('Root')},
      ]);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={() => Navigation.goBack()}
        className="bg-[#FF6C02] py-1.5  rounded-md m-3 justify-center items-center"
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
        <View className="px-4  space-y-4 mt-3">
          <View className="flex-row space-x-5 justify-between items-center">
            <Text className="font-normal text-lg text-neutral-700">
              Username
            </Text>

            <TextInput
              style={styles.input}
              value={name}
              onChangeText={text => setName(text)}
              underlineColorAndroid={'#FF6C02'}
            />
          </View>

          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          <View className="flex-row space-x-5 justify-between items-center">
            <Text className="font-normal text-lg text-neutral-700">Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={text => setEmail(text)}
              underlineColorAndroid={'#FF6C02'}
            />
          </View>

          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          {/* <View className="flex-row space-x-5 justify-between ">
            <Text className="font-normal text-lg text-neutral-700">Phone</Text>
            <TextInput
              style={styles.input}
              value="9504386321"
              underlineColorAndroid={'#FF6C02'}
            />
          </View>
         */}
          {/* <View style={{borderWidth: 0.5,borderColor:'#E3E3E3'}} /> */}
          <View className="flex-row space-x-5 justify-between items-center ">
            <Text className="font-normal text-lg text-neutral-700">
              Address
            </Text>
            <TextInput
              style={styles.input}
              value={addressDist}
              onChangeText={text => setAddressDist(text)}
              underlineColorAndroid={'#FF6C02'}
            />
          </View>

          <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} />
          {/* <View className="flex-row space-x-5 justify-between items-center">
            <Text className="font-normal text-lg text-neutral-700">
              Working Areas
            </Text>

            <TextInput
              style={styles.input}
              value={workingArea}
              onChangeText={text => setWorkingArea(text)}
              underlineColorAndroid={'#FF6C02'}
            />
          </View> */}

          {/* <View style={{borderWidth: 0.5, borderColor: '#E3E3E3'}} /> */}
          <View className="flex-row space-x-5 justify-between items-center">
            <Text className="font-normal text-lg text-neutral-700 items-center">
              License
            </Text>
            <TextInput
              style={styles.input}
              value={license}
              onChangeText={text => setLicense(text)}
              underlineColorAndroid={'#FF6C02'}
            />
          </View>

          <TouchableOpacity
            onPress={updateProfile}
            className="bg-[#FF6C02] justify-center items-center py-2.5 rounded-full">
            <Text className="text-white font-medium text-base">
              Submit{' '}
              {isLoading && (
                <ActivityIndicator size={'small'} color={'#ffff'} />
              )}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    // paddingHorizontal: 15,
    // paddingVertical: 10,
  },
  input: {
    // borderBottomWidth: 1,
    // borderBottomColor: '#FF6C02',
    height: 45,
    color: 'black',
    fontWeight: '400',
    fontSize: 20,
  },
});
