import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Image,
  ImageBackground,
  Pressable,
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';

import {useNavigation} from '@react-navigation/native';
const About = () => {
  const Navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#ffff'}}>
      <ScrollView className="">
        <ImageBackground
          source={require('../assets/images/contact.png')}
          resizeMode="cover"
          style={{width: '100%', height: hp(25)}}>
          <View
            className=""
            style={{
              backgroundColor: 'rgba(1, 1, 1, 0.40)',
              flex: 1,
            }}>
            <Pressable
              onPress={() => Navigation.goBack()}
              className="bg-[#ff6d02]  py-3 m-4 rounded-md justify-center items-center"
              style={{width: hp(5)}}>
               <AntDesign name="left" size={30} color={'#ffff'} />
              {/* <Image source={require('../assets/images/less.png')} /> */}
            </Pressable>
            <View className="justify-center items-center">
              <Text className="font-bold text-4xl text-white">About Us</Text>
            </View>
          </View>
        </ImageBackground>

        <View className="pt-4 px-3">
          <Text className=" text-ellipsis text-[#212121] font-light text-sm">
            Started in the year 2010, Orange Biotech Private Limited holds
            expertise in offering certified Pharma Medicines. We are recognized
            as a reliable Pharmaceutical Medicines Exporter and Supplier in
            Ambala (Haryana). These Pharmaceutical Medicines are distributed in
            the market of India – Bihar, Chhattisgarh, Goa, Gujarat, Haryana,
            Jammu and Kashmir, Jharkhand, Kerala, Madhya Pradesh, Maharashtra,
            Orissa, Punjab, Rajasthan, Tamil Nadu, Telangana, Uttar Pradesh,
            Uttarakhand, West Bengal, Baddi, Chandigarh, Hyderabad, Pondicherry,
            Delhi, Bangalore, Ahmedabad, Kolkata and Jaipur.
          </Text>
          <View className="mt-3 flex-row">
            <Text className="text-[#FF6C02] text-base font-semibold">
              Our Vision{' '}
            </Text>
            <Entypo name="chevron-small-right" size={25} color="#FF6C02" />
          </View>

          <Text className="text-ellipsis text-[#212121] font-light text-sm">
            To serve as a leader in the Pharma To serve as a leader in the
            Pharma industry nationally by contributing safe and effective
            pharmaceuticals therapies to improve the quality of life.
          </Text>

          <View className="py-3 pb-6 space-y-2">
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Orange Family strives to enable that the product of Orange Biotech Pvt. Ltd. exceeds the expectation of our customers in terms of quality, delivery and value.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Orange operates from the premise that our people are our greatest asset.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Orange will operate as a collaborative partnership of employees, customers, and suppliers while providing superior earning for reinvestment in and growth of Orange and provide a safe, secured, enriching and rewarding career for the Orange Parivar.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Orange cultivates a prosperous business that offers increasing value for our shareholders.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Orange strives to anticipate and meet the evolving needs of our customers externally and internally by developing innovative services, strategies, and utilizing state of the art technology and maintaining a high level of cooperation and teamwork among all Orange family.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Quality, innovation, science, and services are the foundation of our customers satisfaction.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Customers are the focus of everything we do; being the first to understand and respond to the need of our customers is the basic of our success.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Continual improvement in all areas of our operation and our products will ensure the continued attainment of our goals.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Trust and respect are the key attributes of team work. Team Work encourages involvement and empowerment.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {
                '\u25CF Partnership should characterize our relationship with all internal and external business contacts. All partnership should be mutually beneficial.'
              }
            </Text>
            <Text className=" text-ellipsis text-[#212121] font-light text-sm">
              {'\u25CF Integrity must never be compromised.'}
            </Text>
            {/* <Text className=" text-ellipsis text-[#212121] font-light text-sm">
               
               {
                 '\u25CF Customers are the focus of everything we do; being the first to understand and respond to the need of our customers is the basic of our success'
               }
             </Text> */}
            <Text className="text-ellipsis text-[#212121] font-light text-sm">
              <Text className="text-ellipsis text-[#212121] font-bold text-sm">
                Orange Family
              </Text>{' '}
              must conduct themselves in a manner that commands respect. All
              Orange Family with the commitment, involvement, enthusiasm, and
              discipline will translate the vision into the mission and plans
              into reality.
            </Text>
            <Text className="text-ellipsis text-[#212121] font-bold text-sm">
              ORANGE BIOTECH Healthy Future
            </Text>
            <Text className="text-ellipsis text-[#212121] font-bold text-sm">
              ORANGE FAMILY Wealthy Future
            </Text>
            <Text className="text-ellipsis text-[#212121] font-bold text-sm">
              Code Of Business Conduct
            </Text>

            <Text className="text-ellipsis text-[#212121] font-light text-sm">
              Trust, mutual respect, and ethical behavior are essential to
              Orange relationships with our Business Associates, our Customers,
              and our Employees. In these relationships, we conduct our business
              with the highest ethical standards always assuring that our
              behaviors are consistent with both the letter and the spirit of
              company policies, laws and regulations and with the exercise of
              good business judgment.
            </Text>
            <Text className="text-ellipsis text-[#212121] font-light text-sm">
              Orange Code of Business Conduct and Ethics sets forth the
              company’s expectations for our Business Associates, Employees, our
              Board of Directors, and our Suppliers. It was written with the
              intent to express clearly the principles by which we will conduct
              our business complying with laws, avoiding conflicts of interest,
              meeting our business goals the right way, treating our diverse
              employees fairly and with respect, and maintaining a safe and
              healthy work environment.
            </Text>
            <Text className="text-ellipsis text-[#212121] font-light text-sm">
              The Code is one of many tools we use to meet the expectations of
              the millions of customers who use our products every day.
            </Text>
            <View>
            <View className='flex-row space-x-2'>
                <Text className="text-ellipsis text-[#212121] font-extrabold text-sm">Name of Director:</Text>
                <Text className="text-ellipsis text-[#212121] font-light text-sm">Mr Inderjeet Singh</Text>
            </View>
            <View className='flex-row space-x-2'>
                <Text className="text-ellipsis text-[#212121] font-extrabold text-sm">Year of Establishment:</Text>
                <Text className="text-ellipsis text-[#212121] font-light text-sm">2010</Text>
            </View>
            <View className='flex-row space-x-2'>
                <Text className="text-ellipsis text-[#212121] font-extrabold text-sm">Nature of Business:</Text>
                <Text className="text-ellipsis text-[#212121] font-light text-sm">Exporter & Supplier</Text>
            </View>
            <View className='flex-row space-x-2'>
                <Text className="text-ellipsis text-[#212121] font-extrabold text-sm">Number of Employees:</Text>
                <Text className="text-ellipsis text-[#212121] font-light text-sm">15</Text>
            </View>
            <View className='flex-row space-x-2'>
                <Text className="text-ellipsis text-[#212121] font-extrabold text-sm">Market Covered: </Text>
                <Text className="text-ellipsis text-[#212121] font-light text-sm">All States and U.T’s of India</Text>
            </View>
             
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default About;

const styles = StyleSheet.create({});
