import {
  StyleSheet,
  Text,
  View,
  DevSettings,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import NetInfo from '@react-native-community/netinfo';
import Feather from 'react-native-vector-icons/Feather';

const NoInternet = () => {
  return (
    <View
      style={{
        flex: 1,
        zIndex: 999,
       height:'100%',
       width:'100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(52, 52, 52, 0.8)',
        position: 'absolute',
        
      }}>
      <Feather name="wifi-off" size={35} color="#ffff" />
      <Text style={{fontSize: 17, color: '#ffff', fontWeight: 'bold'}}>
        Error in Fetching Data...{' '}
      </Text>
      <Text style={{fontSize: 17, color: '#fff', fontWeight: 'bold'}}>
        Please check your internet connect
      </Text>
      <TouchableOpacity onPress={() => DevSettings.reload()}>
        <Text style={{color: '#FFBE16', fontSize: 20, marginTop: 10}}>
          Refresh{' '}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default NoInternet;

const styles = StyleSheet.create({});
