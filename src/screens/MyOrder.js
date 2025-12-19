import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';
import React from 'react';
import Header from '../components/Header';
import {PaperProvider} from 'react-native-paper';

const MyOrder = () => {
  return (
    <PaperProvider>
      <SafeAreaView className="flex-1 bg-[#E5EAEB]">
        <Header />
        <ScrollView>
          <View className=' justify-center items-center py-5'>
           
            <Text className="font-semibold text-lg text-neutral-800 text-center"> No orders</Text>
          </View>
          {/* <View className="px-3 py-3">
            <View className="bg-white px-3 py-3 rounded-md">
              <View>
                <Text className="font-semibold text-lg text-neutral-800">
                  Order ID : 123456
                </Text>
                <Text className="text-xs font-normal text-neutral-500">
                  Order Data Feb 13,2024
                </Text>
              </View>
              <View style={styles.boxCart}>
                <View className="flex-row justify-between items-center">
                  <View className="rounded-md p-2">
                    <Image
                      source={require('../assets/images/medicine.png')}
                      resizeMode="stretch"
                      style={styles.boxImage}
                    />
                  </View>
                  <Text className="text-[#FF6C02] font-medium text-lg">
                    Product Demo
                  </Text>
                  <View>
                    <Text className="text-neutral-700 font-semibold text-base">
                      ₹ 2000
                    </Text>
                    <Text className="text-neutral-500 font-semibold text-xs">
                      Qty : 2
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.boxCart}>
                <View className="flex-row justify-between items-center">
                  <View className="rounded-md p-2">
                    <Image
                      source={require('../assets/images/medicine.png')}
                      resizeMode="stretch"
                      style={styles.boxImage}
                    />
                  </View>
                  <Text className="text-[#FF6C02] font-medium text-lg">
                    Product Demo
                  </Text>
                  <View>
                    <Text className="text-neutral-700 font-semibold text-base">
                      ₹ 2000
                    </Text>
                    <Text className="text-neutral-500 font-semibold text-xs">
                      Qty : 2
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View> */}
        </ScrollView>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default MyOrder;

const styles = StyleSheet.create({
  boxCart: {
    //backgroundColor: '#ffff',
    height: 80,
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
    borderBottomWidth: 0.5,
    borderColor: '#FF6C02',
    //elevation: 5,
  },
  boxImage: {
    width: 50,
    height: 50,
  },
});
