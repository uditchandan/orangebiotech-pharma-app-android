import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  Pressable,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

import Carousel from 'react-native-reanimated-carousel';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const NewCarousel = () => {
  const Navigation = useNavigation();
  const [isNewData, setIsNewData] = useState([]);

  useEffect(() => {
    getOfferData();
  }, []);
  const getOfferData = async () => {
    try {
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/get-launch-product',
      );
     // console.log(res.data, '== new data');
      setIsNewData(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <View style={{}}>
      <Carousel
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
        loop
        width={width}
        height={width / 2}
        autoPlay={true}
        data={isNewData}
        scrollAnimationDuration={2000}
        //onSnapToItem={(index) => console.log('current index:', index)}
        mode="parallax"
        renderItem={({ index, item }) => (
          <Pressable

            onPress={() => Navigation.navigate('Root', { screen: 'NewLaunch' })}>
            <Image
              source={{ uri: item.image }}
              style={{ height: hp(27), width: '96%', borderRadius: 5 }}
              resizeMode="stretch"
            />
          </Pressable>
        )}
      />
    </View>
  );
};

export default NewCarousel;

const styles = StyleSheet.create({});
