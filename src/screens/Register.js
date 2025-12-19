import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {
  RadioButton,
  DefaultTheme,
  PaperProvider,
  HelperText,
  TextInput,
} from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import Animated, {FadeInDown} from 'react-native-reanimated';
import axios from 'axios';
import {distStateApi, registerApi} from '../services/UserApi';
import {useDispatch} from 'react-redux';
import {setIsRegisterRedux} from '../redux/action';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {List} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import AntDesign from '@expo/vector-icons/AntDesign';

const Register = () => {
  const dispatch = useDispatch();
  const Navigation = useNavigation();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(generateRandomPassword(8));
  const [working_area, setWorking_area] = useState('');
  // const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [state, setState] = useState([]);
  const [openState, setOpenState] = useState(false);
  const [stateValue, setStateValue] = useState(null);
  const [isStateData, setIsStateData] = useState([]);
  const [district, setDistrict] = useState([]);
  const [openDist, setOpenDist] = useState(false);
  const [distValue, setDistValue] = useState(null);
  const [checked, setChecked] = useState('No');
  const [isLoading, setIsLoading] = useState(false);

  const [expanded, setExpanded] = React.useState(true);

  const handlePress = () => setExpanded(!expanded);
  //---- error validaion
  // const [nameError, setNameError] = useState(false);
  // const [mobileError, setMobileError] = useState(false);
  // const [emailError, setEmailError] = useState(false);
  // const [passwordError, setPasswordError] = useState(false);
  // const [stateError, setStateError] = useState(false);
  // const [distError, setDistError] = useState(false);
  // const [areaError, setAreaError] = useState(false);

  //-error
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let errors = {};
    if (!name) errors.name = 'Name is required';
    if (!mobile) errors.mobile = 'Mobile Number is required';
    if (!email) errors.email = 'Email is required';
    //if (!password) errors.password = 'password is required';
    if (!stateValue) errors.stateValue = 'State is required';
    if (!distValue) errors.distValue = 'District is required';
    //if (!working_area) errors.working_area = 'Working area is required';

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  useEffect(() => {
    getStateData();
  }, []);
  const getStateData = async () => {
    try {
      const res = await axios.get(distStateApi);
      //console.log(res.data);
      setIsStateData(res.data);
      const states = res.data;
      const filterState = states?.filter(
        (item, index, self) =>
          self.findIndex(el => el.state_name === item.state_name) === index,
      );
      const StateData = filterState?.map(item => ({
        label: item.state_name,
        value: item.state_name,
      }));

      //console.log(filterState,'filter state===');
      setState(StateData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    districtData();
  }, [stateValue]);

  const districtData = () => {
    try {
      const filterDist = isStateData?.filter(
        item => item.state_name === stateValue,
      );
      const distData = filterDist.map(item => ({
        label: item.district_name,
        value: item.district_name,
      }));
      setDistrict(distData);
    } catch (error) {
      console.log(error);
    }
  };
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: 'transparent', // Set the background color to transparent
    },
  };

  // const validateName = () => {
  //   const nameRegex = /^[a-zA-Z]+$/;
  //   const isValid = nameRegex.test(name) && name.length > 0;
  //   setNameError(!isValid);
  //   return isValid;
  // };

  // const validateEmail = () => {
  //   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  //   const isValid = emailRegex.test(email);
  //   setEmailError(!isValid);
  //   return isValid;
  // };

  // const validatePassword = () => {
  //   //const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  //   const isValid = password.length > 0;
  //   setPasswordError(!isValid);
  //   return isValid;
  // };
  // const validatePhoneNumber = () => {
  //   const phoneNumberRegex = /^\d{10}$/;
  //   const isValid = phoneNumberRegex.test(mobile);
  //   setMobileError(!isValid);
  //   return isValid;
  // };
  // const validateWorkingAreas = () => {
  //   const AreasRegex = /^[a-zA-Z]+$/;
  //   const isValid = AreasRegex.test(working_area) && working_area.length > 0;
  //   setAreaError(!isValid);
  //   return isValid;
  // };
  // const validateState = () => {
  //   const AreasRegex = /^[a-zA-Z]+$/;
  //   const isValid = AreasRegex.test(stateValue) && stateValue.length > 0;
  //   setStateError(!isValid);
  //   return;
  // };
  // const validateDistrict = () => {
  //   const AreasRegex = /^[a-zA-Z]+$/;
  //   const isValid = AreasRegex.test(distValue) && distValue.length > 0;
  //   setDistError(!isValid);
  //   return isValid;
  // };
  function generateRandomPassword(length) {
    const charset =
      'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return password;
  }
  const userData = {
    name,
    email,
    phoneNumber: mobile,
    password,
    state: stateValue,
    district: distValue,
    working_area,
    drug_license: checked,
  };

  const handleSubmit = async () => {
    try {
      if (validateForm()) {
        setIsLoading(true);
        const res = await axios.post(registerApi, userData);

        if (res.data.status === 1) {
          console.log(userData);
          Alert.alert('Alert Title', res.data.message, [
            {
              text: 'OK',
              onPress: () => Navigation.replace('Root', {screen: 'BottomTab'}),
            },
          ]);
          await AsyncStorage.setItem(
            'register',
            JSON.stringify(res.data.access_token),
          );
          Navigation.replace('Root', {screen: 'BottomTab'});
          dispatch(setIsRegisterRedux(true));
          setIsLoading(false);
        } else {
          Alert.alert('Network Error');
        }
        console.log(res.data);
      }

      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <PaperProvider>
      <SafeAreaView
        style={{flex: 1, paddingBottom: 0, marginBottom: 0, bottom: 0}}>
        <ImageBackground
          source={require('../assets/images/welcomebg.png')}
          resizeMode="cover"
          style={{flex: 1, width: '100%', height: '100%'}}>
          <ScrollView
            style={{
              flex: 1,
              backgroundColor: 'rgba(255, 108, 0.2, 0.7)',
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
              paddingHorizontal: 20,
              paddingVertical: 30,
              marginTop: 40,
            }}>
            <View>
              <Text className="text-white font-normal text-2xl">
                Register Now
              </Text>

              <Animated.View
                className="mt-3 space-y-3"
                entering={FadeInDown.delay(200)
                  .duration(600)
                  .springify()
                  .damping(8)}>
                <View>
                  <TextInput
                    style={{
                      width: '100%',
                      // backgroundColor: 'transparent',
                      //borderColor: '#fff',
                    }}
                    mode="flat"
                    theme={styles.textInputOutlineStyle}
                    label="Name *"
                    value={name}
                    onChangeText={text => setName(text)}
                  />
                  {errors.name ? (
                    <Text className="pl-2 text-sm text-white font-light">
                      {errors.name}
                    </Text>
                  ) : null}
                </View>
                <View>
                  <TextInput
                    style={{width: '100%'}}
                    mode="flat"
                    outlineStyle={{
                      borderRadius: 15,
                      borderColor: '#FF6C02',
                      height: 55,
                    }}
                    theme={styles.textInputOutlineStyle}
                    label="Mobile No. *"
                    value={mobile}
                    keyboardType="number-pad"
                    onChangeText={text => setMobile(text)}
                  />
                  {errors.mobile ? (
                    <Text className="pl-2 text-sm text-white font-light">
                      {errors.mobile}
                    </Text>
                  ) : null}
                </View>
                <View>
                  <TextInput
                    style={{width: '100%'}}
                    mode="flat"
                    outlineStyle={{
                      borderRadius: 15,
                      borderColor: '#FF6C02',
                      height: 55,
                    }}
                    theme={styles.textInputOutlineStyle}
                    label="Email ID *"
                    value={email}
                    onChangeText={text => setEmail(text)}
                  />
                  {errors.email ? (
                    <Text className="pl-2 text-sm text-white font-light">
                      {errors.email}
                    </Text>
                  ) : null}
                </View>
                {/* <View>
                  <TextInput
                    style={{width: '100%'}}
                    mode="outlined"
                    outlineStyle={{
                      borderRadius: 15,
                      borderColor: '#FF6C02',
                      height: 55,
                    }}
                    theme={styles.textInputOutlineStyle}
                    label="Password *"
                    value={password}
                    onChangeText={text => setPassword(text)}
                    right={
                      <TextInput.Icon
                        icon={isPasswordVisible ? 'eye' : 'eye-off'}
                        //name={isPasswordVisible ? 'eye-off' : 'eye'}
                        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                      />
                    }
                    secureTextEntry={!isPasswordVisible}
                  />
                  {errors.password ? (
                    <Text className="pl-2 text-sm text-white font-light">
                      {errors.password}
                    </Text>
                  ) : null}
                </View> */}
                <View className="pt-1">
                  <Dropdown
                    data={state}
                    style={[styles.dropdown]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    itemTextStyle={styles.itemTextStyle}
                    iconStyle={styles.iconStyle}
                    maxHeight={250}
                    labelField="label"
                    valueField="value"
                    placeholder={'State *'}
                    searchPlaceholder="Search..."
                    value={stateValue}
                    // onFocus={() => setIsFocus(true)}
                    // onBlur={() => setIsFocus(false)}
                    onChange={item => {
                      setStateValue(item.value);
                      // setIsFocus(false);
                    }}
                  />
                  {/* <DropDownPicker
                    zIndex={2000}
                    zIndexInverse={1000}
                    style={{
                      borderRadius: 2,
                      borderColor: '#ff6c02',
                      height: 55,
                    }}
                    placeholderStyle={{
                      fontSize: 16,
                      fontWeight: '400',
                      color: '#524747',
                    }}
                    open={openState}
                    value={stateValue}
                    items={state}
                    setOpen={setOpenState}
                    setValue={stateValue}
                    setItems={setState}
                    placeholder="State *"
                    listMode="SCROLLVIEW"
                  /> */}
                  {errors.stateValue ? (
                    <Text className="pl-2 text-sm text-white font-light">
                      {errors.stateValue}
                    </Text>
                  ) : null}
                </View>
                <View className="pt-1">
                  {/* <DropDownPicker
                    zIndex={1000}
                    zIndexInverse={2000}
                    style={{
                      borderRadius: 2,
                      borderColor: '#ff6c02',
                      height: 55,
                    }}
                    placeholderStyle={{
                      fontSize: 16,
                      fontWeight: '400',
                      color: '#524747',
                    }}
                    open={openDist}
                    value={distValue}
                    items={district}
                    setOpen={setOpenDist}
                    setValue={setDistValue}
                    setItems={setDistrict}
                    placeholder="District *"
                    listMode="SCROLLVIEW"
                  /> */}
                  <Dropdown
                    data={district}
                    style={[styles.dropdown]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    itemTextStyle={styles.itemTextStyle}
                    maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder={'District *'}
                    searchPlaceholder="Search..."
                    value={distValue}
                    // onFocus={() => setIsFocus(true)}
                    // onBlur={() => setIsFocus(false)}
                    onChange={item => {
                      setDistValue(item.value);
                      // setIsFocus(false);
                    }}
                  />
                  {errors.distValue ? (
                    <Text className="pl-2 text-sm text-white font-light">
                      {errors.distValue}
                    </Text>
                  ) : null}
                </View>
                {/* <View className="pt-1">
                <DropDownPicker
                  zIndex={3000}
                  style={{borderRadius: 15, borderColor: '#ff6c02', height: 55}}
                  open={open}
                  value={value}
                  items={items}
                  setOpen={setOpen}
                  setValue={setValue}
                  setItems={setItems}
                  placeholder="Working Areas"
                  listMode="SCROLLVIEW"
                />
              </View> */}

                {/* <TextInput
                  style={{width: '100%', marginBottom: 10}}
                  mode="outlined"
                  outlineStyle={{
                    borderRadius: 15,
                    borderColor: '#FF6C02',
                    height: 55,
                  }}
                  theme={styles.textInputOutlineStyle}
                  label="Working Areas *"
                  value={working_area}
                  onChangeText={text => setWorking_area(text)}
                /> */}
                {/* {errors.working_area ? (
                  <Text className="pl-2 text-sm text-white font-light">
                    {errors.working_area}
                  </Text>
                ) : null} */}

                <View
                  className="flex-row  justify-between  py-1.5 bg-white"
                  style={{
                    borderRadius: 2,
                    borderColor: '#ff6c02',
                    height: 58,
                  }}>
                  <Text className=" text-neutral-700 font-normal text-base px-2 mt-1.5">
                    Have drug license *
                  </Text>
                  <View className="flex-row justify-center items-center">
                    <Text className=" text-neutral-700 font-normal text-base">
                      Yes
                    </Text>
                    <RadioButton
                      value="Yes"
                      color="#ff6c02"
                      uncheckedColor="#ff6c02"
                      status={checked === 'Yes' ? 'checked' : 'unchecked'}
                      onPress={() => setChecked('Yes')}
                    />
                  </View>

                  <View className="flex-row justify-center items-center">
                    <Text className=" text-neutral-700 font-normal text-base">
                      No
                    </Text>
                    <RadioButton
                      value="No"
                      color="#ff6c02"
                      uncheckedColor="#ff6c02"
                      status={checked === 'No' ? 'checked' : 'unchecked'}
                      onPress={() => setChecked('No')}
                    />
                  </View>
                </View>

                <View className="items-center">
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="bg-white rounded-sm py-2.5 items-center mt-5 mb-10"
                    style={{width: wp('40%')}}>
                    <Text className="text-black font-medium text-base">
                      Sign Up{' '}
                      {isLoading && (
                        <ActivityIndicator size={'small'} color={'#ff6c02'} />
                      )}
                    </Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </View>
          </ScrollView>
        </ImageBackground>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default Register;

const styles = StyleSheet.create({
  textInputOutlineStyle: {
    colors: {
      placeholder: '#FF6C02',
      primary: '#FF6C02',
      surfaceVariant: 'white',
      onSurfaceVariant: '#353036',
    },
    roundness: 2,
  },
  dropdown: {
    backgroundColor: '#ffff',
    height: 55,
    borderColor: '#FF6C02',
    color: '#3D3733',
    borderWidth: 0.5,
    borderRadius: 2,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
    color: '#3D3733',
  },
  label: {
    color: '#3D3733',
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#3D3733',
    fontWeight: '400',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#3D3733',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  itemTextStyle: {
    color: '#3D3733',
    fontSize: 16,
    fontWeight: '400',
  },
});
