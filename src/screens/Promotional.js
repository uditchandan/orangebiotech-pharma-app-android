import {StyleSheet, Text, View, SafeAreaView, Image} from 'react-native';
import React from 'react';
import Header from '../components/Header';
import Entypo from 'react-native-vector-icons/Entypo';
import { PaperProvider } from 'react-native-paper';
const Promotional = () => {
  return (
    <PaperProvider>
    <SafeAreaView className="flex-1 bg-white">
      <Header />

      <View className="px-3 py-3 space-y-4">
        <Text className="text-2xl font-semibold text-[#FF6C02] mt-2">
          Promotional
        </Text>
        <View className="flex-row justify-between bg-[#E7E7E7] rounded-md px-2 py-2 items-center">
          <View className="w-[35%] items-center">
            <Image
              source={require('../assets/images/img2.png')}
              resizeMode="stretch"
              style={{width: '100%', height: 150}}
            />
          </View>
          <View className="flex-col w-[60%]">
            <Text className="text-black font-semibold text-lg">
              Product Name
            </Text>
            <Text className="text-[#7A7A7A] font-light text-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              is thfevbtrewtnwretma4m5tm ....
            </Text>
            <View className="flex-row">
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
            </View>
            <Text className="font-medium text-sm text-[#FF6C02]">
              This promotion is available on this product
            </Text>
          </View>
        </View>
        <View className="flex-row justify-between bg-[#E7E7E7] rounded-md px-2 py-2 items-center">
          <View className="w-[35%]">
            <Image
              source={require('../assets/images/img2.png')}
              resizeMode="stretch"
              style={{width: '100%', height: 150}}
            />
          </View>
          <View className="flex-col w-[60%]">
            <Text className="text-black font-semibold text-lg">
              Product Name
            </Text>
            <Text className="text-[#7A7A7A] font-light text-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              is thfevbtrewtnwretma4m5tm ....
            </Text>
            <View className="flex-row">
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
              <Entypo name="star" size={20} color="#FFCB44" />
            </View>
            <Text className="font-medium text-sm text-[#FF6C02]">
              This promotion is available on this product
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
    </PaperProvider>
  );
};

export default Promotional;

const styles = StyleSheet.create({});
