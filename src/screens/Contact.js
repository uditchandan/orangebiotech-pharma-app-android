import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Image,
  ImageBackground,
  Pressable,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {TextInput, RadioButton, PaperProvider} from 'react-native-paper';
import axios from 'axios';
import {ContactApi} from '../services/UserApi';
import {useNavigation} from '@react-navigation/native';

const Contact = () => {
  const Navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let errors = {};
    if (!name) errors.name = 'Username is required';
    if (!email) errors.email = 'Email is required';
    if (!mobile) errors.mobile = 'Mobile Number is required';
    if (!message) errors.message = 'Message is required';

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };
  const handleSubmit = async () => {
    let userData = {
      name,
      email,
      phone: mobile,
      message,
    };

    try {
      if (validateForm()) {
        setErrors({});
        setIsLoading(true);
        const res = await axios.post(ContactApi, userData);
       // console.log(res.data);
        if (res.data.status === 1) {
          Alert.alert('Alert Title', res.data.message, [
            {text: 'OK', onPress: () => Navigation.navigate('Root')},
          ]);
        }
        setName('');
        setEmail('');
        setMobile('');
        setMessage('');
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const refInput = React.useRef(null);
  return (
    <PaperProvider>
      <SafeAreaView
        style={{flex: 1, backgroundColor: 'rgba(255, 108, 0.2, 0.8)'}}>
        <ScrollView style={{paddingHorizontal: 15, paddingVertical: 25}}>
          <Pressable
            onPress={() => Navigation.goBack()}
            className="bg-[#ffff]  py-1.5 rounded-md justify-center items-center"
            style={{width: hp(5.2)}}>
            <AntDesign name="left" size={30} color={'#FF842B'} />
            {/* <Image source={require('../assets/images/less.png')} /> */}
          </Pressable>
          <Text className="font-bold text-xl text-white text-ellipsis mt-4">
            Get in touch with us for more information
          </Text>

          <View className="space-y-3.5 mt-2">
            <View>
              <TextInput
                style={{width: '100%'}}
                mode="flat"
                label="Name *"
                value={name}
                onChangeText={text => setName(text)}
                theme={styles.textInputOutlineStyle}
              />
              {errors.name ? (
                <Text className="pl-2 text-sm text-white font-light">
                  {errors.name}
                </Text>
              ) : null}
            </View>
            <View>
              <TextInput
                style={{width: '100%'}}
                mode="flat"
                theme={styles.textInputOutlineStyle}
                label="Email *"
                value={email}
                onChangeText={text => setEmail(text)}
              />
              {errors.email ? (
                <Text className="pl-2 text-sm text-white font-light">
                  {errors.email}
                </Text>
              ) : null}
            </View>
            <View>
              <TextInput
                style={{width: '100%'}}
                mode="flat"
                theme={styles.textInputOutlineStyle}
                label="Mobile Number *"
                value={mobile}
                onChangeText={text => setMobile(text)}
              />
              {errors.mobile ? (
                <Text className="pl-2 text-sm text-white font-light">
                  {errors.mobile}
                </Text>
              ) : null}
            </View>
            <View>
              <TextInput
                style={{width: '100%'}}
                mode="flat"
                multiline
                numberOfLines={6}
                theme={styles.textInputOutlineStyle}
                label="Message *"
                value={message}
                onChangeText={text => setMessage(text)}
              />
              {errors.message ? (
                <Text className="pl-2 text-sm text-white font-light">
                  {errors.message}
                </Text>
              ) : null}
            </View>
            <View className="items-center pb-4">
              <TouchableOpacity
                onPress={handleSubmit}
                className="bg-white px-8 border-neutral-500 py-2.5 rounded-sm items-center justify-center">
                <Text className="text-lg text-neutral-800 font-bold">
                  Submit
                  {isLoading && (
                    <ActivityIndicator size={'small'} color={'#FF842B'} />
                  )}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default Contact;

const styles = StyleSheet.create({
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
