import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  ScrollView,
  Pressable,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import Feather from 'react-native-vector-icons/Feather';
import ProductCard from '../components/cards/ProductCard';
import {Modal, Portal, Button, PaperProvider} from 'react-native-paper';
import ProductFilter from '../components/ProductFilter';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import {CategoriesApi} from '../services/UserApi';
import {useSelector} from 'react-redux';

let limit = 10;
let lodMore = true;
const Product = () => {
  const Navigation = useNavigation();

  const [visible, setVisible] = React.useState(false);
  const [data, setData] = useState([]);
  // console.log(data,'====');
  const [skip, setSkip] = useState(0);
 // console.log(skip, ' check skip out side');
  const [showLoader, setShowLoader] = useState(true);
  const [catData, setCatData] = useState([]);
  const [filterSelect, setFilterSelect] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchData, setSearchData] = useState([]);
  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  // useEffect(() => {
  //   const filterData = filterSelect.join(',');
  //   console.log(filterData, 'filter item');
  //   let catFilter = `&category_id=${filterData}`;
  //   setIsFilter(catFilter);
  // }, [filterSelect]);

  const handleFilterApply = () => {
    setSkip(0);
    setShowLoader(true);
    setData([]); // Clear the data when applying filters
    ProductData();
    setVisible(false);
  };
  const handleFilterClear = () => {
    setData([]);
    setSkip(0);
    setFilterSelect([]);
    ProductData();

    // setVisible(false);
  };
  const ProductData = async () => {
    try {
      let filterData = filterSelect.join(',');
      let filData = `&category_id=${filterData}`;
      // console.log('skip', skip);
      const res = await axios.post(
        `https://orangebiotech.in/orangeapp/wp-json/ogb/v1/getAllProduct?pro_offset=${skip}${
          filterSelect?.length > 0 ? filData : ''
        }`,
      );
      //console.log('res.data', res.data);
      if (res.data.status === 1) {
       // console.log(res.data.total, 'total =========');
        if (res?.data?.data?.length === 0) {
          lodMore = false;
        }
        setData([...data, ...res.data.data]);
        setSkip(skip + 10);
        // setShowLoader(false);
      }
      setShowLoader(false);
    } catch (error) {
      console.log(error);
      setShowLoader(true);
    } finally {
      setShowLoader(false);
    }
  };

  const renderItem = useCallback(({item}) => {
    if (!item.image) {
      return null;
    }
    return <ProductCard title={item.title} image={item.image} id={item.id} />;
  });

  const keyExtractor = useCallback((item, index) => `${item.id}-${index}`);
  const ListFooterComponent = useCallback(() => {
    return (
      <ActivityIndicator
        size="large"
        color="#ff6d02"
        style={{marginVertical: 16}}
      />
    );
  });
  const ItemSeparatorComponent = useCallback(() => {
    return <View style={{height: 12}} />;
  });
  const onEndReached = () => {
    if (lodMore) {
      setShowLoader(true);
      ProductData();
    }
  };
  useEffect(() => {
    getCatAData();
  }, []);
  const getCatAData = async () => {
    try {
      const res = await axios.get(CategoriesApi);
      // console.log(res.data.result, '=============');
      setCatData(res.data.result);
      // const allCategoryIds = res.data.result.map(item => item.id);
      // setSelectAll(allCategoryIds);
    } catch (error) {
      console.log(error);
    }
  };

  const handleClickFilter = itemSelect => {
    setFilterSelect(preselected => {
      if (preselected.includes(itemSelect)) {
        return preselected.filter(item => item !== itemSelect);
      } else {
        return [...preselected, itemSelect];
      }
    });
  };

  useEffect(() => {
    ProductData();
  }, []);

  const getSearchData = async () => {
    try {
      const res = await axios(
        `https://orangebiotech.in/orangeapp/wp-json/ogb/v1/search-products/?product_name=${searchTerm}`,
      );
      setSearchData(res.data.products);
      // console.log(res.data.products, 'search api data');
    } catch (error) {}
  };

  useEffect(() => {
    getSearchData();
  }, [searchTerm]);

  return (
    <PaperProvider>
      <SafeAreaView className="flex-1">
        {/* <Portal>
        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={containerStyle}>
          <Text>Example Modal.  Click outside this area to dismiss.</Text>
        </Modal>
      </Portal> */}
        <ProductFilter
          visible={visible}
          hideModal={hideModal}
          catData={catData}
          filterSelect={filterSelect}
          setFilterSelect={setFilterSelect}
          handleClickFilter={handleClickFilter}
          setVisible={setVisible}
          handleFilterApply={handleFilterApply}
          handleFilterClear={handleFilterClear}
        />
        <View className="bg-white  px-3 py-4">
          <View className="flex-row  space-x-2">
            <Text className="text-[#FF6D02] font-extrabold text-3xl">
              Orange
            </Text>
            <Text className="text-[#FF6D02] font-light text-xl mt-1">
              Biotech
            </Text>
          </View>
          <View className="justify-between flex-row mt-4">
            <Pressable
              onPress={() => Navigation.goBack()}
              className="bg-[#ff6d02] px-2   rounded-md justify-center items-center">
              <AntDesign name="left" size={30} color="#ffff" />
              {/* <Image source={require('../assets/images/less.png')} /> */}
            </Pressable>
            <View
              style={{width: '63%'}}
              className="bg-[#F3F3F3] rounded-lg flex-row items-center justify-center">
              <TextInput
                className=" "
                style={{width: '82%'}}
                value={searchTerm}
                onChangeText={text => setSearchTerm(text)}
                placeholder="Search here...."
              />
              <Feather name="search" size={25} color={'#ff6d02'} className="" />
            </View>
            <Pressable
              onPress={showModal}
              className="bg-[#ff6d02]  px-2.5 py-2 rounded-md justify-center items-center">
              <Feather name="sliders" size={25} color={'#ffff'} />
            </Pressable>
          </View>

          {/* <View>
            <ScrollView horizontal>
              <View className="flex-row space-x-4 mt-3">
                <Text
                  onPress={() => handleCatItemClick(null)}
                  className="bg-[#ff6d02] font-medium py-1 px-3 text-white rounded-lg text-base">
                  All
                </Text>
                {catData.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleCatItemClick(item.id)}>
                      <Text
                        style={{
                          backgroundColor: selectedCats.includes(item.id)
                            ? '#ff6d02'
                            : '#E9E9E9',
                          color: selectedCats.includes(item.id)
                            ? 'white'
                            : '#585858',
                        }}
                        className="bg-[#E9E9E9] font-medium py-1 px-3 text-[#585858] rounded-lg text-base">
                        {decodeHTMLEntities(item.name)}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View> */}
        </View>
        <View
          className="mt-4 justify-between"
          style={{flex: 1, backgroundColor: '#ffff'}}>
          <FlatList
            style={{paddingHorizontal: hp(1)}}
            data={searchTerm?.length > 0 ? searchData : data}
            numColumns={2}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            ItemSeparatorComponent={ItemSeparatorComponent}
            onEndReached={onEndReached}
            ListFooterComponent={showLoader && ListFooterComponent}
          />
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default Product;

const styles = StyleSheet.create({});
