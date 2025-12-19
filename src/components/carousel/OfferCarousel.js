import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import axios from 'axios';

import Carousel from 'react-native-reanimated-carousel';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
const {width} = Dimensions.get('window');
const OfferCarousel = () => {
  const Navigation = useNavigation();
  const [isData, setIsData] = useState([]);
  
  useEffect(() => {
    getOfferData();
  }, []);
  const getOfferData = async () => {
    try {
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/spcial-offer-list',
      );
    //  console.log(res.data, '==');
      setIsData(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <View>
      <Carousel
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
        
        loop
        width={width}
        height={width / 2}
        autoPlay={true}
        data={isData}
        scrollAnimationDuration={1500}
      
        //onSnapToItem={(index) => console.log('current index:', index)}
        mode="parallax"
        renderItem={({index, item}) => (
          <Pressable
            className=""
            onPress={() => Navigation.navigate('Root', {screen: 'OfferPage'})}>
            <Image
              source={{uri: item.image}}
              style={{height:200, width: '96%', borderRadius: 5}}
              resizeMode='cover'
              className='px-6'
            />
          </Pressable>
        )}
      />
    </View>
  );
};

export default OfferCarousel;

const styles = StyleSheet.create({});
