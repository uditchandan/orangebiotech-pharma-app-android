import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, {useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {useNavigation} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {
  incrementQuantity,
  decrementQuantity,
  loadCartFromStorage,
} from '../../redux/reducer/AddCart';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartCard = ({
  item,
  dispatch,
  handleDecrementQuantity,
  handleIncrementQuantity,
}) => {
  // const dispatch = useDispatch();
  const Navigation = useNavigation();


  // const handleRemoveFromCart = id => {
  //   dispatch(removeFromCart({id}));
  // };

  // const handleIncrementQuantity = (id)=> {
  //   console.log('hello');
  //   // console.log(id,'== id get');
  //    dispatch(incrementQuantity({id}));
  // };

  // const handleDecrementQuantity = id => {
  //   dispatch(decrementQuantity({id}));
  // };
  // useEffect(() => {
  //   const loadCartData = async () => {
  //     try {
  //       const storedCart = await AsyncStorage.getItem('cart');
  //        console.log(storedCart,'local store');
  //       // const parsedCart = storedCart ? JSON.parse(storedCart) : [];
  //       // dispatch(loadCartFromStorage(parsedCart));
  //     } catch (error) {
  //       console.error('Error loading cart data:', error);
  //     }
  //   };

  //   loadCartData();
  // }, [dispatch]);
  return (
    <Animated.View
      entering={FadeInDown.delay(200).duration(600).springify().damping(12)}
      className="items-center justify-center rounded-xl bg-white pb-2"
      style={styles.shadow}>
      <View className="flex-row items-center justify-center px-2 ">
        <Pressable
          onPress={() =>
            Navigation.navigate('Root', {
              screen: 'ProductView',
              params: {id: item.id},
            })
          }
          style={{width: '30%'}}>
          <Image
            source={{uri: item.image}}
            style={{width: hp(12), height: hp(9)}}
            resizeMode="contain"
            className="rounded-md"
          />
        </Pressable>
        <View style={{width: '70%'}}>
          <TouchableOpacity
            onPress={() =>
              Navigation.navigate('Root', {
                screen: 'ProductView',
                params: {id: item.id},
              })
            }>
            <Text className="text-black font-medium text-xl mt-1 pb-3">
              {item.title?.substring(0, 12) + '...'}
            </Text>
          </TouchableOpacity>
          <View className="flex-row justify-between">
            <View className="">
              <Text className="text-[#FF6C02] font-bold  text-lg">
               {item?.price}
              </Text>
            </View>
            <View
              className="flex-row space-x-2 justify-center items-center  rounded-full border-[#FF6C02]"
              style={{borderWidth: 1, width: hp(10)}}>
              <TouchableOpacity
                onPress={() => handleDecrementQuantity(item.id)}>
                <Text className="text-[#FF6C02] font-bold text-xl">-</Text>
              </TouchableOpacity>
              <Text className="text-[#FF6C02] font-bold text-xl">
                {item.quantity}
              </Text>
              <TouchableOpacity
                onPress={() => handleIncrementQuantity(item.id)}>
                <Text className="text-[#FF6C02] font-bold text-xl">+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

export default CartCard;

const styles = StyleSheet.create({});
