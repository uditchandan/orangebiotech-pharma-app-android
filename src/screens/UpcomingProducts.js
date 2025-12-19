import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import MasonryList from '@react-native-seoul/masonry-list';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import UpcomingCard from '../components/cards/UpcomingCard';
import axios from 'axios';
import ImageViewer from 'react-native-image-zoom-viewer';
import { Modal, Portal, PaperProvider } from 'react-native-paper';
import { useSelector } from 'react-redux';

const UpcomingProducts = () => {
  const Navigation = useNavigation();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loginData = useSelector(item => item.login.isLogin);
  const isRegister = useSelector(item => item.login.isRegister);
  const getProductData = async () => {
    try {
      setIsLoading(true)
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/upcoming_product',
      );
      // console.log(res.data.data);
      setData(res.data.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getProductData();
  }, []);
  const ItemSeparatorComponent = () => {
    return <View style={{ height: 12 }} />;
  };

  const [visible, setVisible] = React.useState(false);
  const [isImg, setIsImg] = useState();

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = { backgroundColor: 'white', width: '100%', height: 400 };

  const handleVisualViewImage = img => {
    // console.log(img, 'id visual aid');
    if (loginData || isRegister) {
      setIsImg(img);
      setVisible(true);
    } else {
      Navigation.navigate('Register');
    }
  };
  return (
    <PaperProvider>
      <SafeAreaView className="flex-1 bg-white">
        <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            contentContainerStyle={containerStyle}>
            <ImageViewer
              imageUrls={[{ url: isImg }]}
              style={{ width: '100%', height: 400 }}
            />
            {/* <Image source={{uri:product?.image}} resizeMode='contain' style={{width:'100%',height:200}}/> */}
          </Modal>
        </Portal>
        <Header />
        <View className="px-3 py-3">
          <Text className="text-2xl font-semibold text-[#FF6C02] py-3">
            Upcoming Products
          </Text>
        </View>

        {isLoading ? (
          <ActivityIndicator size={'large'} color={'#FF6C02'} />
        ) : (
          <FlatList
            style={{ paddingHorizontal: hp(1) }}
            data={data}
            numColumns={2}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <UpcomingCard
                title={item.title}
                image={item.image}
                onPress={() => handleVisualViewImage(item.image)}
              />
            )}
            ItemSeparatorComponent={ItemSeparatorComponent}
          // onEndReached={onEndReached}
          // ListFooterComponent={showLoader && ListFooterComponent}
          />
        )}
      </SafeAreaView>
    </PaperProvider>
  );
};

export default UpcomingProducts;

const styles = StyleSheet.create({
  box: {
    width: '95%',
    backgroundColor: '#ffff',
    height: hp(23.5),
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
