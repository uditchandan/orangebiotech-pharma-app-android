import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {Badge, Searchbar, Menu, Modal, Portal} from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Animated, {
  useSharedValue,
  withSpring,
  FadeInDown,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Autocomplete from 'react-native-autocomplete-input';
import axios from 'axios';
import {FlatList} from 'react-native-gesture-handler';
import ProductCard from './cards/ProductCard';

const Header = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isSearch, setIsSearch] = useState(false);
  const [query, setQuery] = useState('');

  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [visible, setVisible] = React.useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const handleIsSearch = () => {
    setIsSearch(true);
    setVisible(true);
  };
  useEffect(() => {
    getSearchData();
  }, [searchQuery]);

  const getSearchData = async () => {
    setIsLoading(true);
    try {
      const res = await axios(
        `https://orangebiotech.in/orangeapp/wp-json/ogb/v1/search-products/?product_name=${searchQuery}`,
      );
      setData(res.data.products);
      setIsLoading(false);
      // console.log(res.data.products, 'search api data');
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const containerStyle = {backgroundColor: 'white', padding: 20};

  const renderItem = ({item}) => {
    if (!item.image) {
      return null;
    }
    return <ProductCard title={item.title} image={item.image} id={item.id} />;
  };
  const ItemSeparatorComponent = () => {
    return <View style={{height: 12}} />;
  };
  return (
    <View>
      <Portal>
        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={{
            paddingHorizontal: 10,
            paddingVertical: 10,
            flex: 1,
            paddingBottom: hp(13),
            backgroundColor: '#ffff',
            justifyContent: 'flex-start',
          }}>
          <View>
            {/* <TextInput
              className="rounded-md h-10 border bg-white px-3"
              placeholder="Search..."
              onChangeText={text => setQuery(text)}
              value={query}
            /> */}
            <View className="flex-row justify-between px-2 items-center">
              <Searchbar
                className="w-[100%] bg-slate-200 text-black"
                placeholder="Search..."
                onChangeText={setSearchQuery}
                value={searchQuery}
                autoFocus
              />
              {/* <Text>h</Text> */}
            </View>

            <View style={{paddingVertical: 20}}>
              {isLoading ? (
                <ActivityIndicator color={'red'} size={'large'} />
              ) : data?.length === undefined ? (
                <Text className="text-center py-4 font-bold">
                  Data Not Found
                </Text>
              ) : (
                <FlatList
                  data={data}
                  numColumns={2}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={renderItem}
                  ItemSeparatorComponent={ItemSeparatorComponent}
                />
              )}
            </View>
          </View>
        </Modal>
      </Portal>
      <View className="bg-[#FF6C02]  justify-center  px-4" style={{height: 60}}>
        <View className=" justify-between items-center  flex-row">
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Feather name="menu" size={30} color={'#ffff'} />
          </TouchableOpacity>

          {/* {isSearch && (
          <Animated.View
            entering={FadeInDown.delay(100)
              .duration(600)
              .springify()
              .damping(15)}
            style={{width: '70%'}}>
            <TextInput
              className="rounded-md h-10 border-whites bg-white px-3"
              placeholder="Search..."
              onChangeText={text => setQuery(text)}
              value={query}
            />
          </Animated.View>
        )} */}

          <View className="flex-row space-x-2 items-center ">
            <Pressable onPress={handleIsSearch}>
              <Feather name="search" size={28} color={'#ffff'} />
            </Pressable>

            <Pressable
              onPress={() =>
                navigation.navigate('Root', {screen: 'Notifications'})
              }
              className="justify-end">
              <MaterialIcons
                name="notifications-none"
                size={30}
                color={'#ffff'}
              />
              <Badge className="absolute bottom-3 bg-[#042351]">0</Badge>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  autocompleteContainer: {
    flex: 1,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    //zIndex: 1,
  },
});
