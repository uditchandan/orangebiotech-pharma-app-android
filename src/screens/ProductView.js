import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  Pressable,
  Share,
  ActivityIndicator,
  ImageBackground,
  Vibration,
} from 'react-native';
import React, {useEffect, useState, version} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import {useNavigation, useRoute} from '@react-navigation/native';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import AntDesign from 'react-native-vector-icons/AntDesign';
import axios from 'axios';
import {useDispatch, useSelector} from 'react-redux';
import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  loadCartFromStorage,
} from '../redux/reducer/AddCart';
import ImageViewer from 'react-native-image-zoom-viewer';
import {Modal, Portal, PaperProvider} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HTMLView from 'react-native-htmlview';

const ProductView = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const loginData = useSelector(item => item.login.isLogin);

  const Navigation = useNavigation();
  const route = useRoute();
  const {id} = route.params;
  // console.log(id, '====');

  const [product, setProduct] = useState();
  // console.log(product, '===');
  const [isLoading, setIsLoading] = useState(true);
  const [isStock, setIsStock] = useState(false);

  const generateLink = async () => {
    try {
      // Vibration.vibrate();
      const link = `https://www.orangebiotech.in/app/ProductView/${id}`;
      // const link = await dynamicLinks().buildShortLink(
      //   {
      //     link: `https://orangebiotech.in/?id=${id}`,
      //     domainUriPrefix: 'https://orangebiotech.page.link',
      //     android: {
      //       packageName: 'com.orangeapp',
      //     },
      //   },
      //   dynamicLinks.ShortLinkType.DEFAULT,
      // );
      // console.log('link:', link);
      return link;
    } catch (error) {
      console.log('Generating Link Error:', error);
    }
  };

  const shareProduct = async () => {
    const getLink = await generateLink();
    console.log(getLink,'====== get link')
    try {
      Share.share({
        url: getLink,
        message: getLink || product?.title,
      });
    } catch (error) {
      console.log('Sharing Error:', error);
    }
  };
  useEffect(() => {
    getProductData();
  }, [id]);
  const getProductData = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(
        `https://orangebiotech.in/orangeapp/wp-json/ogb/v1/getproductinfo?id=${id}`,
      );
      // console.log(res.data.data);
      setProduct(res?.data?.data);
      setIsLoading(false);
      if (res?.data?.data?.in_stock == 'In Stock') {
        setIsStock(true);
      } else {
        setIsStock(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddToCart = item => {
    if (loginData) {
      dispatch(addToCart(item));
    } else {
      Navigation.navigate('Login');
    }
  };
  const handleBuyNow = item => {
    dispatch(addToCart(item));
    Navigation.navigate('Root', {
      screen: 'BottomTab',
      params: {screen: 'Cart'},
    });
  };
  const getCartItemQuantity = productId => {
    const cartItem = cartItems.find(item => item?.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };
  const handleIncrement = () => {
    dispatch(incrementQuantity({id: product?.id}));
  };

  const handleDecrement = () => {
    dispatch(decrementQuantity({id: product?.id}));
  };

  const currentQuantity = getCartItemQuantity(product?.id);

  const [visible, setVisible] = React.useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = {backgroundColor: 'white', width: '100%', height: 400};
  useEffect(() => {
    const loadCartData = async () => {
      try {
        const storedCart = await AsyncStorage.getItem('cart');
        // console.log(storedCart, 'local store');

        const parsedCart = storedCart ? JSON.parse(storedCart) : [];
        dispatch(loadCartFromStorage(parsedCart));
      } catch (error) {
        console.error('Error loading cart data:', error);
      }
    };

    loadCartData();
  }, [dispatch]);

  const htmlContent = product?.description;
  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            contentContainerStyle={containerStyle}>
            <ImageViewer
              imageUrls={[{url: product?.image}]}
              style={{width: '100%', height: 400}}
            />
            {/* <Image source={{uri:product?.image}} resizeMode='contain' style={{width:'100%',height:200}}/> */}
          </Modal>
        </Portal>
        <Header />
        {isLoading ? (
          <ActivityIndicator
            size={'large'}
            color={'#ff6d02'}
            className="flex-1"
          />
        ) : (
          <ScrollView className="px-4 py-2">
            <View className="justify-center items-center relative">
              <ImageBackground
                source={{uri: product?.image}}
                resizeMode="stretch"
                imageStyle={{borderRadius: 10}}
                style={{
                  width: '100%',
                  height: undefined,
                  aspectRatio: 2 / 1.2,
                }}>
                <View className="flex-row justify-between items-center">
                  <Pressable
                    onPress={() => Navigation.goBack()}
                    className=" py-1.5 px-1.5 rounded-md justify-center items-center mx-2 my-1.5"
                    style={{
                      backgroundColor: 'rgba(255, 108, 0.2, 0.4)',
                    }}>
                    <AntDesign name="left" size={30} color="#ffff" />
                  </Pressable>
                  <Pressable
                    onPress={showModal}
                    className=" bg-neutral-400 rounded-full py-1 px-1 items-end mx-2">
                    <AntDesign name="eye" size={30} color="#ffff" />
                  </Pressable>
                </View>
              </ImageBackground>
            </View>
            <View>
              {/* <Text className="text-[#A7A7A7]  font-normal text-sm">
              This is a demo content
            </Text> */}
            </View>
            <View className="flex-row items-center">
              <Text className="text-[#FF6C02] font-medium text-2xl mt-2">
                {product?.title}
              </Text>
              <Text className="text-[#292929] font-medium text-2xl mt-2">
                {product?.price}
              </Text>
            </View>
            <View>
              {/* <Text className="text-[#A7A7A7]  font-normal text-sm">
                {product?.description}
              </Text> */}
              <HTMLView value={htmlContent} />
              {/* <RenderHtml
                source={source}
                contentWidth={width}
              /> */}
            </View>
            <View className="flex-row justify-between items-center">
              <View className="mt-2">
                <Text className="text-[#FF6C02] font-bold text-xl">
                  Category
                </Text>
                <Text className="text-[#A7A7A7]  font-normal text-sm">
                  {/* Orthopedic */}
                </Text>
              </View>
              {currentQuantity > 0 && (
                <View
                  className="flex-row my-3 space-x-3 justify-center items-center  rounded-full border-[#FF6C02]"
                  style={{borderWidth: 1, width: hp(12)}}>
                  <TouchableOpacity onPress={handleDecrement}>
                    <Text className="text-[#FF6C02] font-bold text-3xl">-</Text>
                  </TouchableOpacity>
                  <Text className="text-[#FF6C02] font-bold text-xl">
                    {getCartItemQuantity(product.id)}
                  </Text>
                  <TouchableOpacity onPress={handleIncrement}>
                    <Text className="text-[#FF6C02] font-bold text-2xl">+</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <View className=" py-1.5 rounded-lg ">
              <View>
                <Text className="text-neutral-800 text-sm font-semibold">
                  Packing
                </Text>
                <Text className="text-[#535252] text-sm font-normal">
                  {product?.packing}
                </Text>
              </View>
            </View>

            <View className=" py-1.5 rounded-lg  ">
              <View>
                <Text className=" text-neutral-800 text-sm font-semibold">
                  Composition
                </Text>
                <Text className="text-[#535252] text-sm font-normal">
                  {product?.composition}
                </Text>
              </View>
            </View>
            <View
              className="flex-row justify-between space-x-3 mt-6 mb-6"
              style={{width: '100%'}}>
              {isStock ? (
                <TouchableOpacity
                  onPress={() => handleAddToCart(product)}
                  className="bg-[#D9D9D9] rounded-full px-4 py-1 items-center justify-center"
                  style={{width: '38%'}}>
                  <Text className="text-black font-normal text-sm">
                    Add to Cart
                  </Text>
                  {/* <Text className="text-black font-normal text-sm">
                Not Available
              </Text> */}
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  className="bg-[#D9D9D9] rounded-full px-4 py-1 items-center justify-center"
                  style={{width: '38%'}}>
                  <Text className="text-black font-normal text-sm">
                    Out stock
                  </Text>
                  {/* <Text className="text-black font-normal text-sm">
                Not Available
              </Text> */}
                </TouchableOpacity>
              )}

              <TouchableOpacity
                disabled={isStock ? false : true}
                onPress={() => handleBuyNow(product)}
                className="bg-[#FF6C02] rounded-full px-4 py-1  items-center justify-center"
                style={{width: '38%'}}>
                <Text className="text-white font-normal text-sm">Buy Now</Text>
                {/* <Text className="text-white font-normal text-sm"> Not Available</Text> */}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={shareProduct}
                className="bg-[#FF6C02] rounded-full py-1 px-1  items-center justify-center"
                style={{width: '10%'}}>
                <Ionicons
                  name="share-social"
                  size={25}
                  color={'#ffff'}
                  className=""
                />
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </PaperProvider>
  );
};

export default ProductView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    // paddingHorizontal: 15,
    // paddingVertical: 10,
  },
});
