import {StyleSheet, Text, View, Image, Pressable} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ImageViewer from 'react-native-image-zoom-viewer';
import {Modal, Portal, PaperProvider} from 'react-native-paper';
import FastImage from 'react-native-fast-image'
const VisualCart = ({CardImg,onPress}) => {
 
  // console.log(CardImg);
  return ( 
      <Pressable onPress={onPress} style={{flex: 1, paddingHorizontal: 7, paddingVertical: 5}}>
        <FastImage
          source={{
            uri: CardImg,
            headers: { Authorization: 'someAuthToken' },
            priority: FastImage.priority.normal,
          }}
          style={{width: '100%', height: hp(20), borderRadius: 15}}
          resizeMode={FastImage.resizeMode.contain}
        />
      </Pressable>
    
  );
};

export default VisualCart;

const styles = StyleSheet.create({});
