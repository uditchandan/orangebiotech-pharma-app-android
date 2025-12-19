import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Pressable,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header from '../components/Header';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import { PaperProvider } from 'react-native-paper';

const OfferPage = () => {
  const Navigation = useNavigation();
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const isRegister = useSelector(item => item.login.isRegister);
  const loginData = useSelector(item => item.login.isLogin);
  const getOfferData = async () => {

    try {
      setLoading(true)
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/spcial-offer-list',
      );
      console.log(res.data.products);
      setData(res.data.products);
      setLoading(false);
    } catch (error) {}
  };
  const handleNavigation = id => {
    if (isRegister || loginData) {
      Navigation.navigate('Root', {
        screen: 'ProductView',
        params: {id},
      });
    } else {
      Navigation.navigate('Register');
    }
  };
  useEffect(() => {
    getOfferData();
  }, []);
  const renderItem = ({item}) => {
    return (
      <Pressable onPress={() => handleNavigation(item.id)}>
        <Image
          source={{uri: item.image}}
          resizeMode='contain'
          style={{width: '100%', height: 170}}
          className="mb-5 rounded-md"
        />
      </Pressable>
    );
  };
  return (
    <PaperProvider>
    <SafeAreaView className="bg-white flex-1">
      <Header />
      <View className="px-3 py-3">
        <Text className="text-2xl font-semibold text-[#FF6C02]">
          Offers on Products
        </Text>
        {/* <View className="space-y-3 mt-3 ">
          <View
            className="flex-row justify-between w-[100%] items-center py-2"
            style={{borderBottomWidth: 0.5}}>
            <View className=" w-[28%] rounded-lg">
              <Image
                source={require('../assets/images/img2.png')}
                resizeMode="stretch"
                style={{width: '100%', height: 110}}
                className='rounded-lg'
              />
            </View>
            <View className=" flex-col w-[68%]">
              <Text className="text-lg text-black font-semibold">
                Product Name
              </Text>
              <Text className="text-ellipsis text-[#7A7A7A] text-sm font-light">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                is thfevbtrewtnwretma4m5tm ....
              </Text>
              <Text className="text-lg text-[#ff6c02] font-semibold">
                Offer Here
              </Text>
            </View>
          </View>
          <View
            className="flex-row justify-between w-[100%] items-center py-2"
            style={{borderBottomWidth: 0.5}}>
            <View className=" w-[28%]">
              <Image
                source={require('../assets/images/img2.png')}
                resizeMode="stretch"
                style={{width: '100%', height: 110}}
              />
            </View>
            <View className=" flex-col w-[68%]">
              <Text className="text-lg text-black font-semibold">
                Product Name
              </Text>
              <Text className="text-ellipsis text-[#7A7A7A] text-sm font-light">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                is thfevbtrewtnwretma4m5tm ....
              </Text>
              <Text className="text-lg text-[#ff6c02] font-semibold">
                Offer Here
              </Text>
            </View>
          </View>
        </View> */}
        <View className="mt-4">
          {isLoading ? (
            <ActivityIndicator size={'large'} color={'#FF6C02'} />
          ) : (
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              // extraData={selectedId}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
    </PaperProvider>
  );
};

export default OfferPage;

const styles = StyleSheet.create({});
