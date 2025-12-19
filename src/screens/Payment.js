import {StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native';
import React from 'react';
// import RNUpiPayment from 'react-native-upi-payment';
import {useRoute} from '@react-navigation/native';

const Payment = () => {
  const route = useRoute();
  const {totalPrice, totalItems} = route.params;

  const odid = Math.floor(10000000 + Math.random() * 9000000);

  const [amount, setAmount] = React.useState(100);
  const GooglePay = () => {
    // RNUpiPayment.initializePayment(
    //   {
    //     // vpa: '9034065534@okbizaxis', // or can be john@ybl or mobileNo@upi
    //     vpa: '9053777905@okbizaxis',
    //     payeeName: 'Orange Biotech ',
    //     amount: {totalPrice},
    //     transactionRef: 'aasf-332-aoei-00',
    //   },
    //   successCallback,
    //   failureCallback,
    // );

    Alert.alert('Temporarily disabled for security reasons.');
  };

  //   function successCallback(data) {
  //     // do whatever with the data
  //     console.log(data);
  //     Alert.alert('Payment Successfull');
  //   }

  //   function failureCallback(data) {
  //     // do whatever with the data
  //     console.log(data);
  //     Alert.alert('Payment Fail');
  //   }

  return (
    <View className=" flex-1  bg-white">
      <View className="border p-4 rounded-md m-6">
        <View className="flex-row justify-between">
          <Text className=" font-medium text-xl text-black">Total Item</Text>
          <Text className="font-medium text-base text-black">{totalItems}</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className=" font-medium text-xl text-black">Order no</Text>
          <Text className="font-medium text-base text-black">{odid}</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className=" font-medium text-xl text-black">Total Amount</Text>
          <Text className="font-medium text-base text-black">
            {totalPrice} /-
          </Text>
        </View>
      </View>
      <TouchableOpacity
        className=" bg-orange-500 py-3 px-3 rounded-md items-center mb-10"
        style={{
          width: '90%',
          alignSelf: 'center',
          position: 'absolute',
          bottom: 20,
        }}
        onPress={GooglePay}>
        <Text className="text-white font-semibold">Pay Now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Payment;

const styles = StyleSheet.create({});
