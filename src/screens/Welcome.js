import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  Pressable,
  ScrollView,
  SafeAreaView
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import Animated, {FadeInDown} from 'react-native-reanimated';
const Welcome = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
    <ImageBackground
      source={require('../assets/images/welcomebg.png')}
      resizeMode="cover"
      style={{width: '100%', height: '100%', position: 'relative'}}>
      <Pressable
        onPress={() => navigation.replace('Root')}
        style={{position: 'absolute', right: 0}}>
        <Text className=" text-neutral-100 px-5 py-4 font-medium  text-xl">
          Skip
        </Text>
      </Pressable>
      <View style={{flex: 1}}></View>
      <Animated.View
        entering={FadeInDown.delay(200).duration(600).springify().damping(10)}
        style={{
          flex: 1,
          backgroundColor: 'rgba(255, 108, 0.2, 0.7)',
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          paddingHorizontal: 20,
          paddingVertical: 40,
        }}>
        <Text className="text-center text-white text-4xl font-light mt-4">
          Welcome to
        </Text>
        <Text className="text-center text-white text-4xl font-extrabold">
          Orange Biotech
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          className="bg-white rounded-full py-2.5 items-center mt-5">
          <Text className="text-black font-medium text-base">Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
          className="bg-white rounded-full py-2.5 items-center mt-5">
          <Text className="text-black font-medium text-base">
            Register your Account
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </ImageBackground>
    </SafeAreaView>
  );
};

export default Welcome;

const styles = StyleSheet.create({});
