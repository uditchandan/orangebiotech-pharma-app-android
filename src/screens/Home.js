import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
  Text,
  ScrollView,
  Pressable,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import Header from '../components/Header';
// import Carousel from 'react-native-snap-carousel';
import Carousel from 'react-native-reanimated-carousel';
import NetInfo from '@react-native-community/netinfo';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {FAB, PaperProvider, Snackbar} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
const {width} = Dimensions.get('window');
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector} from 'react-redux';
import {createSelector} from '@reduxjs/toolkit';
import axios from 'axios';
import {HomeBannerApi} from '../services/UserApi';
import OfferCarousel from '../components/carousel/OfferCarousel';
import NewCarousel from '../components/carousel/NewCarousel';
import NoInternet from '../services/NoInternet';

const Home = () => {
  const Navigation = useNavigation();
  const loginData = useSelector(item => item.login.isLogin);
  const isRegister = useSelector(item => item.login.isRegister);
  const [carouseData, setCarouseData] = useState([]);
  // console.log(carouseData,'data');
  //  const item=createSelector((item)=>
  //  item)
  const [isConnect, setIsConnect] = useState(false);
  console.log(isConnect, '====');
  const onDismissSnackBar = () => setIsConnect(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnect(state.isConnected);
    });
    return () => {
      unsubscribe();
    };
  }, []);
  useEffect(() => {
    getCarouseData();
  }, []);
  const getCarouseData = async () => {
    try {
      const res = await axios.get(HomeBannerApi);
      setCarouseData(res.data.data);
      //console.log(res.data.data,'home');
    } catch (error) {}
  };

  return (
    <PaperProvider>
      {!isConnect && <NoInternet />}
      <SafeAreaView style={{backgroundColor: '#ffff', flex: 1}}>
        <StatusBar backgroundColor="#FF6C02" />
        <Header />
        <ScrollView vertical={true} scrollEnabled className="">
          <Carousel
            panGestureHandlerProps={{
              activeOffsetX: [-10, 10],
            }}
            loop
            width={width}
            height={width / 2}
            autoPlay={true}
            data={carouseData}
            scrollAnimationDuration={2500}
            //onSnapToItem={(index) => console.log('current index:', index)}
            renderItem={({index, item}) => (
              <View>
                <Image
                  source={{uri: item.image}}
                  style={{height: hp(25), width: width}}
                  className=""
                  resizeMode="stretch"
                />
              </View>
            )}
          />

          <Animated.View
            entering={FadeInDown.delay(100)
              .duration(600)
              .springify()
              .damping(12)}
            className="space-x-1.5 px-3 flex-row justify-between mt-2">
            <Pressable
              className="justify-center items-center"
              onPress={() => Navigation.navigate('About')}>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(255, 80, 125, 0.3)'},
                ]}>
                <Image
                  source={require('../assets/images/office.png')}
                  resizeMode="cover"
                  style={styles.boxImg}
                />
              </View>
              <Text style={[styles.newBoxText]}>About Us</Text>
            </Pressable>
            <Pressable
              className="justify-center items-center"
              onPress={() => Navigation.navigate('product')}>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(92, 162, 250, 0.39)'},
                ]}>
                <Image
                  source={require('../assets/images/medicine.png')}
                  resizeMode="cover"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>Products</Text>
            </Pressable>
            <Pressable
              className="justify-center items-center"
              onPress={() =>
                Navigation.navigate(
                  loginData || isRegister ? 'VisualAid' : 'Register',
                )
              }>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(134, 228, 188, 0.5)'},
                ]}>
                <Image
                  source={require('../assets/images/picture.png')}
                  resizeMode="cover"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>Visual Aid</Text>
            </Pressable>
            <Pressable
              className="justify-center items-center"
              onPress={() =>
                Navigation.navigate('Root', {screen: 'NewLaunch'})
              }>
              <View
                className="bg-[#FF507D4D] rounded-lg"
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(214, 166, 90, 0.49)'},
                ]}>
                <Image
                  source={require('../assets/images/new.png')}
                  resizeMode="cover"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>New Launch</Text>
            </Pressable>
          </Animated.View>
          <Animated.View
            entering={FadeInDown.delay(400)
              .duration(600)
              .springify()
              .damping(12)}
            className="space-x-1.5 px-3 pt-3 flex-row justify-between">
            <Pressable
              className="justify-center items-center"
              onPress={() =>
                Navigation.navigate('Root', {screen: 'CalculatorPage'})
              }>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(102, 102, 102, 0.63)'},
                ]}>
                <Image
                  source={require('../assets/images/calculator.png')}
                  resizeMode="cover"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>Calculator</Text>
            </Pressable>
            <Pressable
              className="justify-center items-center"
              onPress={() =>
                Navigation.navigate('Root', {screen: 'OfferPage'})
              }>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(254, 206, 102, 0.66)'},
                ]}>
                <Image
                  source={require('../assets/images/offer.png')}
                  resizeMode="contain"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>Offer</Text>
            </Pressable>
            <Pressable
              className="justify-center items-center"
              onPress={() =>
                Navigation.navigate('Root', {screen: 'Promotional'})
              }>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(1, 153, 141, 0.58)'},
                ]}>
                <Image
                  source={require('../assets/images/promotion.png')}
                  resizeMode="stretch"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>Promotional</Text>
            </Pressable>
            <Pressable
              className="justify-center items-center"
              onPress={() =>
                Navigation.navigate('Root', {screen: 'UpcomingProducts'})
              }>
              <View
                style={[
                  styles.newBox,
                  {backgroundColor: 'rgba(252, 130, 86, 0.58)'},
                ]}>
                <Image
                  source={require('../assets/images/upcoming.png')}
                  resizeMode="stretch"
                  style={styles.boxImg}
                />
              </View>
              <Text style={styles.newBoxText}>Upcoming</Text>
            </Pressable>
          </Animated.View>

          <View className=" px-4">
            <View className=" items-center">
              <Text className="font-semibold text-xl text-[#FF6C02] px-3 pt-4">
                OUR DIVISIONS
              </Text>
            </View>
            <View className=" flex-row justify-between">
              <Image
                source={require('../assets/images/coskin_icon.png')}
                style={styles.divImg}
                resizeMode="cover"
              />
              <Image
                source={require('../assets/images/krono_icon.png')}
                style={styles.divImg}
                resizeMode="cover"
              />
            </View>
          </View>
          <View>
            <Text className="font-semibold text-xl text-[#FF6C02] px-3 pt-4">
              Deal & Offers
            </Text>
            <OfferCarousel />
          </View>
          <View>
            <Text className="font-semibold text-xl text-[#FF6C02] px-3 pt-4">
              New Launch
            </Text>
            <NewCarousel />
          </View>
        </ScrollView>
        <Pressable
          onPress={() => Navigation.navigate('Root', {screen: 'Contact'})}>
          <FAB
            className="bg-[#FF6C02] rounded-full"
            icon="phone"
            color="white"
            style={styles.fab}
            // onPress={() => console.log('Pressed')}
          />
        </Pressable>
      </SafeAreaView>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    flex: 1,
  },
  carouselItem: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '50%',
    resizeMode: 'cover',
    borderRadius: 8,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    margin: 5,
  },
  box: {
    marginTop: 10,
    width: '48%',
    backgroundColor: '#F5F5F5',
    height: hp(17),
    borderRadius: 15,
    shadowColor: 'black',
    shadowOffset: {
      width: 2,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxText: {
    color: '#7D7D7D',
    fontSize: 20,
    marginTop: 10,
    fontWeight: '400',
  },
  boxImage: {
    resizeMode: 'cover',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: hp(2),
  },
  newBox: {
    width: wp('22%'),
    height: hp(11),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  newBoxText: {
    color: '#FF6C02',
    fontWeight: '500',
    fontSize: 12,
    marginTop: 2,
  },
  boxImg: {
    width: hp(7),
    height: hp(7),
  },
  divImg: {
    // width : '42%',
    height: 60,
    resizeMode: 'cover',
  },
});

export default Home;
