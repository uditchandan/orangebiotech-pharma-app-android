import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Header from '../components/Header';
import {PaperProvider} from 'react-native-paper';

const CalculatorPage = () => {
  const [mrp, setMrp] = useState(100);
  const [retailPercentage, setRetailPercentage] = useState(20);
  const [stockistPercentage, setStockistPercentage] = useState(10);
  const [gstPercentage, setGstPercentage] = useState(12);
  const [netMargin, setNetMargin] = useState(0);
  const [ptr, setPtr] = useState(0);
  const [pts, setPts] = useState(0);

  const calculateValues = () => {
    const netMarginValue = mrp - mrp * (retailPercentage / 100);
    setNetMargin(netMarginValue);

    const gstFactor = 1 + gstPercentage / 100;
    const ptrValue = netMarginValue / gstFactor;
    setPtr(ptrValue);

    const ptsValue = ptrValue - ptrValue * (stockistPercentage / 100);
    setPts(ptsValue);
  };

  useEffect(() => {
    calculateValues();
  }, [mrp, retailPercentage, stockistPercentage, gstPercentage]);

  return (
    <PaperProvider>
      <SafeAreaView className="bg-white flex-1">
        <Header />
        <ScrollView>
          <View className="px-3 pxy-3">
            <Text className="text-2xl font-semibold text-[#FF6C02] py-3">
              PTR & PTS Calculator
            </Text>

            <View className="bg-[#FF6C02] rounded-md py-2 px-2 space-y-2">
              <View>
                <Text className="text-sm font-semibold text-white py-1">
                  MRP
                </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={text => setMrp(text)}
                  value={mrp.toString()}
                />
              </View>
              <View>
                <Text className="text-sm font-semibold text-white py-1">
                  GST %
                </Text>
                <TextInput
                  style={styles.input}
                  value={gstPercentage.toString()}
                  onChangeText={text => setGstPercentage(text)}
                />
              </View>
              <View>
                <Text className="text-sm font-semibold text-white py-1">
                  Retailer Margin %
                </Text>
                <TextInput
                  style={styles.input}
                  value={retailPercentage.toString()}
                  onChangeText={text => setRetailPercentage(text)}
                />
              </View>
              <View>
                <Text className="text-sm font-semibold text-white py-1">
                  Stock Margin %
                </Text>
                <TextInput
                  style={styles.input}
                  value={stockistPercentage.toString()}
                  onChangeText={text => setStockistPercentage(text)}
                />
              </View>
              <View>
                <Text className="text-sm font-semibold text-white py-1">
                  PTR
                </Text>
                <TextInput
                 style={styles.input}
                  value={ptr.toFixed(2).toString()}
                />
              </View>
              <View>
                <Text className="text-sm font-semibold text-white py-1">
                  PTS
                </Text>
                <TextInput
                style={styles.input}
                  value={pts.toFixed(2).toString()}
                />
              </View>
              <View className="items-center pb-3">
                {/* <TouchableOpacity className="bg-white rounded-full py-2 items-center mt-5 px-7">
              <Text className="text-black font-medium text-base">Calculate</Text>
            </TouchableOpacity> */}
              </View>
            </View>

            <Text className="text-[#545454] text-lg font-semibold py-2">
              Easily Evaluate Your Profit Through PTR & PTS Calculating Tool!
            </Text>
            <Text className="font-light text-sm text-[#444] pb-4">
              The rate computations for pharmaceutical wholesalers and
              pharmaceutical distributors have evolved as a result of GST
              implications. The PCD Calculator will show you how to calculate
              retail and stockist profit margins in general. PTR stands for
              Price to Retailer, while PTS stands for Price to Stockist. You can
              also do a net scheme calculation. For instance, if you want to
              donate a 10% scheme, this calculator will compute the net scheme
              value based on the percentage you supplied. You can compute your
              profit margins effortlessly with the help of these tools.
              Calculate now and derive your profit margin! If you want to start
              Pharma franchise Contact us now!
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default CalculatorPage;

const styles = StyleSheet.create({
  input: {
    backgroundColor: 'white',
    color: 'black',
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: 8,
    fontWeight: 'bold',
  },
});
