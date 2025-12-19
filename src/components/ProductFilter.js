import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import {Modal, Portal, Button, PaperProvider} from 'react-native-paper';
// import CheckBox from '@react-native-community/checkbox';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HTMLView from 'react-native-htmlview';
import { Checkbox } from 'react-native-paper';
const ProductFilter = ({
  hideModal,
  visible,
  catData,
  filterSelect,
  setFilterSelect,
  handleClickFilter,
  setVisible,
  handleFilterClear,
  handleFilterApply,
}) => {
  function decodeHTMLEntities(text) {
    const entities = {
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#039;': "'",
    };

    return text.replace(/&[^;]+;/g, match => {
      return entities[match] || match;
    });
  }
  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={{
          marginTop: 10,
          backgroundColor: '#ffff',
          padding: 10,
          flex: 1,
        }}
        style={{height: 550}}
        className="px-4">
        {/* <Text className="text-[#787777] font-normal text-xl">
          Filter by Segment
        </Text>
        <View className="flex-wrap flex-row pb-4">
          <View className="flex-row justify-center items-center">
            <CheckBox
              disabled={false}
              value={toggleCheckBox}
              onValueChange={newValue => setToggleCheckBox(newValue)}
            />
            <Text>Orthopedics</Text>
          </View>

          <View className="flex-row justify-center items-center">
            <CheckBox
              disabled={false}
              value={toggleCheckBox}
              onValueChange={newValue => setToggleCheckBox(newValue)}
            />
            <Text>Orthopedics</Text>
          </View>
          <View className="flex-row justify-center items-center">
            <CheckBox
              disabled={false}
              value={toggleCheckBox}
              onValueChange={newValue => setToggleCheckBox(newValue)}
            />
            <Text>Orthopedics</Text>
          </View>
        </View> */}
        <Pressable
          onPress={() => setVisible(false)}
          className="justify-end items-end">
          <MaterialIcons
            name="close"
            size={25}
            color={'black'}
            className=" text-end"
          />
        </Pressable>

        <Text className=" text-neutral-700 font-medium text-xl pb-1">
          Filter by Category
        </Text>
        <ScrollView className="flex-col">
          {catData.map((item, index) => {
            const isCheck = filterSelect.includes(item.id);
            {/* const valueName= <HTMLView value={item.name} /> */}
            return (
              <View key={index}>
                <Checkbox.Item
               color='#FF6C02'
               
               labelStyle={{fontSize:14,fontWeight:'700',color:'#3D3733'}}
                   label={decodeHTMLEntities(item.name)} // Assuming item.name is a string
                  // label={<HTMLView value={item.name} />}
                  status={isCheck ? 'checked' : 'unchecked'}
                  onPress={() => {
                    // Handle checkbox selection
                    const updatedSelection = isCheck
                      ? filterSelect.filter((id) => id !== item.id)
                      : [...filterSelect, item.id];
                    setFilterSelect(updatedSelection);
                  }}
                />
              </View>
            );
          })}
        </ScrollView>
        <View className="flex-row justify-center items-center space-x-4 mt-2">
          <TouchableOpacity
            onPress={handleFilterClear}
            className="bg-[#878585] rounded-full px-4 py-1">
            <Text className="text-white">Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleFilterApply}
            className="bg-[#FF6C02] rounded-full px-4 py-1">
            <Text className="text-white">Apply</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </Portal>
  );
};

export default ProductFilter;

const styles = StyleSheet.create({});
