import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Image,
  ImageBackground,
  Pressable,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import {VisualApi} from '../services/UserApi';
import ImageViewer from 'react-native-image-zoom-viewer';
import {Modal, Portal, PaperProvider} from 'react-native-paper';


import VisualCart from '../components/cards/VisualCart';

const VisualAid = () => {
  const Navigation = useNavigation();
  const [visualData, setVisualData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visible, setVisible] = React.useState(false);
  
  const [isImg, setIsImg] = useState();
   //console.log(visualData, '=visual adi');

  useEffect(() => {
    getVisualData();
  }, []);
  const getVisualData = async () => {
    try {
      const res = await axios.get(
        'https://orangebiotech.in/orangeapp/wp-json/ogb/v1/visual-aid',
        {
          headers: {
            'Cache-Control': 'no-cache'
          }
        }
      );
      setVisualData(res.data.data);
      //console.log(res.data, 'console data===');
      setIsLoading(false);
    } catch (error) {
      console.error(error);
    }
  };
  
 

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
      <SafeAreaView className="flex-1  bg-white">
        <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            contentContainerStyle={containerStyle}>
            <ImageViewer
              imageUrls={[{url: isImg}]}
              style={{width: '100%', height: 400}}
            />
            {/* <Image source={{uri:product?.image}} resizeMode='contain' style={{width:'100%',height:200}}/> */}
          </Modal>
        </Portal>
        <View className="px-3 py-4">
          <Pressable
            onPress={() => Navigation.navigate('Home')}
            className="bg-[#ff6d02]  py-2.5 rounded-md justify-center items-center"
            style={{width: hp(5.2)}}>
            {/* <FontAwesome6 name="less-than" size={30} color={'#ffff'} /> */}
            <Image source={require('../assets/images/less.png')} />
          </Pressable>

          <Text className="text-[#ff6d02] font-bold text-3xl mt-5">
            Visual Aid
          </Text>
          <Text className="text-ellipsis text-[#212121] font-light text-sm">
            Designed to provide you with informative and engaging visuals that
            enhance your understanding of our pharmaceutical products.
          </Text>
        </View>
        <View className="flex-1" style={{}}>
          {isLoading ? (
            <ActivityIndicator size={'large'} color={'#ff6d02'} />
          ) : (
            <FlatList
              style={{paddingHorizontal: hp(1)}}
              numColumns={2}
              data={visualData}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => (
                <VisualCart
                  CardImg={item.image}
                  onPress={() => handleVisualViewImage(item.image)}
                />
              )}
            />
          )}
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default VisualAid;

const styles = StyleSheet.create({});
