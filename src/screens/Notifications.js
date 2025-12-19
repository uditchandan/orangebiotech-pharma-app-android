import {StyleSheet, Text, View, ScrollView, SafeAreaView} from 'react-native';
import React from 'react';
import Header from '../components/Header';
import {PaperProvider} from 'react-native-paper';

const Notifications = () => {
  return (
    <PaperProvider>
      <SafeAreaView className="flex-1 bg-white">
        <Header />
        <View className="px-3 py-4">
          <Text className="text-2xl font-bold text-[#FF6C02]">
            All Notifications
          </Text>
          <View className=" justify-center items-center py-5">
            <Text className="font-semibold text-lg text-neutral-800 text-center">
              No notifications found.
            </Text>
          </View>
          {/* <View className="flex-col mt-2">
          <Text className="font-bold text-black text-lg">New Notification</Text>
          <Text className="text-neutral-600 font-light text-sm">
            Lorem Ipsum is simply dummy text of the printing and typesetting is
            th....
          </Text>
          <View
            className="  mt-3"
            style={{
              borderWidth: 0.5,
              borderBottomColor: '#9A969E',
              borderBottomWidth: StyleSheet.hairlineWidth,
            }}
          />
        </View> */}
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default Notifications;

const styles = StyleSheet.create({});
