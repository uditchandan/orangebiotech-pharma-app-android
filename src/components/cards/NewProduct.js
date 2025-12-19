import {Image, Pressable, StyleSheet, Text, View, FlatList} from 'react-native';
import React, {useRef} from 'react';
import MasonryList from '@react-native-seoul/masonry-list';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const NewProduct = ({title, image, id}) => {
  const Navigation = useNavigation();
  const loginData = useSelector(item => item.login.isLogin);
  const isRegister = useSelector(item => item.login.isRegister);

  return (
    <View className="flex-1 px-2">
      <Pressable
        style={styles.box}
        onPress={
          loginData || isRegister
            ? () =>
                Navigation.navigate('Root', {
                  screen: 'ProductView',
                  params: {id},
                })
            : () => Navigation.navigate('Register')
        }>
        <View className="justify-center items-center px-2">
          <Image
            source={{uri: image}}
            resizeMode="stretch"
            className=""
            style={{
              width: '100%',
              height: hp(16),
              borderRadius: 10,
              marginTop: 5,
            }}
          />
        </View>

        <View className="px-4 mt-1">
          <Text className="font-bold  text-base text-black" numberOfLines={1}>{title}</Text>
          {/* <Text className="font-light text-xs text-[#7C7676]">60 Tablets</Text> */}
        </View>
        <View className="absolute right-0 mt-3 bg-[#FF6C02] px-3 py-0.5 rounded-l-md">
          <Text className="text-xs text-white  font-light">New</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default NewProduct;

const styles = StyleSheet.create({
  box: {
    position: 'relative',
    width: '100%',
    backgroundColor: '#ffff',
    height: hp(22),
    borderRadius: 15,
    shadowColor: 'black',
    shadowOffset: {
      width: 2,
      height: 6,
    },

    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,

    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
