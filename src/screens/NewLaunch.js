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
import React, {useEffect, useRef, useState, useCallback} from 'react';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import Header from '../components/Header';
import UpcomingCard from '../components/cards/UpcomingCard';
import axios from 'axios';
import ImageViewer from 'react-native-image-zoom-viewer';
import {Modal, Portal, PaperProvider} from 'react-native-paper';
import NewProduct from '../components/cards/NewProduct';

const NewLaunch = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getProductData = async () => {
    try {
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/get-launch-product?pro_offset=0',
      );
      // console.log(res.data.data);
      setData(res.data.products);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getProductData();
  }, []);
  const ItemSeparatorComponent = () => {
    return <View style={{height: 12}} />;
  };

  const [visible, setVisible] = React.useState(false);
  const [isImg, setIsImg] = useState();

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = {backgroundColor: 'white', width: '100%', height: 400};

  const handleVisualViewImage = img => {
    // console.log(img, 'id visual aid');
    setIsImg(img);
    setVisible(true);
  };
  return (
    <PaperProvider>
      <SafeAreaView className="flex-1 bg-white">
        {/* <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            contentContainerStyle={containerStyle}>
            <ImageViewer
              imageUrls={[{url: isImg}]}
              style={{width: '100%', height: 400}}
            />
            <Image source={{uri:product?.image}} resizeMode='contain' style={{width:'100%',height:200}}/>
          </Modal>
        </Portal> */}
        <Header />
        <View className="px-3 py-3">
          <Text className="text-2xl font-semibold text-[#FF6C02] py-3">
            New Launch Products
          </Text>
        </View>

        {isLoading ? (
          <ActivityIndicator size={'large'} color={'#FF6C02'} />
        ) : (
          <FlatList
            style={{paddingHorizontal: hp(1)}}
            data={data}
            numColumns={2}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <NewProduct
                title={
                  item.title?.length > 12
                    ? item.title?.substring(0, 12) + '...'
                    : item.title
                }
                image={item.image}
                id={item.id}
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

export default NewLaunch;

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
