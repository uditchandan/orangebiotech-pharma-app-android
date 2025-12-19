import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { FlatList } from 'react-native-gesture-handler';
import CartCard from '../components/cards/CartCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  incrementQuantity,
  decrementQuantity,
  loadCartFromStorage,
} from '../redux/reducer/AddCart';

const calculateTotalItemsAndPrice = items => {
  let totalItems = 0;
  let totalPrice = 0;

  items.forEach(item => {
    totalItems += item.quantity;
    totalPrice += item.quantity * item.price;
  });

  return { totalItems, totalPrice };
};
const ItemSeparatorComponent = () => {
  <View style={{ height: 8, backgroundColor: 'transparent' }} />;
};
const Cart = () => {
  const dispatch = useDispatch();
  const Navigation = useNavigation();
  const cartItem = useSelector(state => state.cart.items);
  const [localData, setLocalData] = useState([]);

  const handleIncrementQuantity = id => {
    console.log('hello');
    // console.log(id,'== id get');
    dispatch(incrementQuantity({ id }));
    loadCartData();
  };

  const handleDecrementQuantity = id => {
    dispatch(decrementQuantity({ id }));
    loadCartData();
  };
 // console.log(cartItem, '==');
  const loadCartData = async () => {
    try {
      const storedCart = await AsyncStorage.getItem('cart');
      //console.log(storedCart, 'local store page ======');
      setLocalData(JSON.parse(storedCart) || []);
      const parsedCart = storedCart ? JSON.parse(storedCart) : [];
      dispatch(loadCartFromStorage(parsedCart));
    } catch (error) {
      console.error('Error loading cart data:', error);
    }
  };
  useEffect(() => {
    loadCartData();
  }, [dispatch]);

  const { totalItems, totalPrice } = calculateTotalItemsAndPrice(cartItem);

  return (
    <SafeAreaView style={styles.container}>
      {/* <View className="flex-row px-3 pt-4 items-center">
        <View className="w-[40%]">
          <Pressable
            onPress={() => Navigation.goBack()}
            className="bg-[#FF6C02] py-1.5  items-center rounded-md"
            style={{width: '27%'}}>
            <AntDesign name="left" size={30} color="#ffff" />
          </Pressable>
        </View>
        <View className="w-[50%]">
        
          <Text className=" font-semibold text-2xl text-[#FF6C02]">
            My Cart
          </Text>
        </View>
      </View> */}

      <View
        className=" bg-[#FF6C02]"
        style={[
          styles.topShadow,
          {
            width: '100%',
            height: hp(19),
            // position: 'absolute',
            bottom: 0,
            // borderTopLeftRadius: 20,
            // borderTopRightRadius: 20,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            paddingHorizontal: 25,
            paddingVertical: 15,
            elevation: 3,
          },
        ]}>
        {/* <View className="flex-row justify-between  scroll-mt-32 items-center">
          <Text className="text-white font-medium text-xl mt-1">
            Select Item
          </Text>
          <Text className="text-[#ffff] font-bold text-xl">
            <FontAwesome name="rupee" size={20} color="#ffff" /> 2000 /-
          </Text>
        </View> */}
        {/* <View className=" my-4" style={{borderWidth: 0.5}} /> */}
        <View className="flex-row justify-between  scroll-mt-32 items-center">
          <Text className="text-white font-bold text-2xl mt-1">
            Subtotal {totalItems}
          </Text>
          <Text className="text-white font-bold text-2xl">
            <FontAwesome name="rupee" size={23} color="#ffff" />{' '}
            {totalPrice.toFixed(2)}/-
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => Navigation.navigate('Payment', { totalPrice,totalItems })}
          className="bg-white justify-center items-center py-2 mt-5 rounded-full mx-5"
          style={{ bottom: 25, position: 'absolute', width: '100%' }}>
          <Text className="font-medium text-xl text-black">Checkout</Text>
        </TouchableOpacity>
      </View>
      <View className="flex-1 space-y-4 mt-4 " >
        <FlatList
          data={cartItem || []}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <CartCard
              item={item}
              dispatch={dispatch}
              handleIncrementQuantity={handleIncrementQuantity}
              handleDecrementQuantity={handleDecrementQuantity}
            />
          )}
          ItemSeparatorComponent={ItemSeparatorComponent}
        />
      </View>
    </SafeAreaView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    // paddingHorizontal: 15,
    // paddingVertical: 10,
  },
  shadow: {
    shadowOffset: { width: -2, height: 2 },
    shadowColor: '#171717',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 2,
    width: '100%',
    height: hp(13),
  },
  topShadow: {
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowColor: '#000000',
    elevation: 10,
  },
});
