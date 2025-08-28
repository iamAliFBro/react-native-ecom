import { myColors } from '@/constants/Colors';
import { MainContext } from '@/ContextAPI';
import { AntDesign } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Stack, useFocusEffect } from 'expo-router';
import React, { useCallback, useContext, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Cart = () => {
  const { contextCart, setContextCart } = useContext(MainContext);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    setTimeout(async () => {
      await AsyncStorage.removeItem("cart");
      setContextCart([]);
      setLoading(false);
      Alert.alert("Order Placed Successfully..!");
      router.replace("/(tabs)");
    }, 3000);

  }


  useFocusEffect(
    useCallback(() => {
      const loadCart = async () => {
        try {
          const storedCart = await AsyncStorage.getItem('cart');
          if (storedCart) {
            setContextCart(JSON.parse(storedCart));
          }
        } catch (error) {
          console.log('Error loading cart:', error);
        }
      };
      loadCart();
    }, [])
  );

  // Remove an item from cart
  const removeItem = async (id) => {
    const updatedCart = contextCart.filter(item => item.id !== id);
    setContextCart(updatedCart);
    await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text>€ {item.price} x {item.quantity}</Text>
        <Text style={styles.total}>Total: € {(item.price * item.quantity).toFixed(2)}</Text>
      </View>
      <TouchableOpacity onPress={() => removeItem(item.id)}>
        <AntDesign name="delete" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );

  const totalAmount = contextCart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Stack.Screen options={{
        headerShown: false, headerTitle: "",
        presentation: 'modal',


      }} />

      <View style={styles.container}>
        <Text style={styles.header}>Cart Summary</Text>
        {contextCart.length === 0 ? (
          <>
            <Text style={{ textAlign: 'center', marginTop: 20 }}>Your cart is empty</Text>
            <TouchableOpacity
              style={{

                justifyContent: "center",
                alignItems: "center",
                width: "100%",

                paddingVertical: 10,
                borderRadius: 10,
                marginVertical: 0
              }}
              onPress={() => router.push("/(tabs)")}
            >
              <Text style={{
                textDecorationLine: "underline",
                fontSize: 18,
                fontWeight: 600,
                color: "black",
                textAlign: "center"
              }}> <AntDesign name="arrowleft" size={24} color="black" /><Text>Continue Shopping</Text></Text>
            </TouchableOpacity></>
        ) : (
          <>
            <FlatList
              data={contextCart}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              contentContainerStyle={{ paddingBottom: 20 }}
            />

            <Text style={styles.totalAmount}>Grand Total: € {totalAmount.toFixed(2)}</Text>


            <TouchableOpacity
              style={{
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                backgroundColor: myColors.primary,
                paddingVertical: 10,
                borderRadius: 10,
                marginBottom: 40,
                marginTop: 10
              }}
              onPress={handleCheckout}
            >
              <Text style={{
                fontSize: 18,
                fontWeight: 600,
                color: "white",
                textAlign: "center"
              }}>
                {loading ? <View><ActivityIndicator size="small" color="white"
                ></ActivityIndicator></View> : <> Go to Checkout <AntDesign name="arrowright" size={24} color="white" /></>}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View></>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: '600', textAlign: 'center', marginBottom: 20 },
  itemContainer: { flexDirection: 'row', padding: 5, marginBottom: 15, alignItems: 'center' },
  image: { width: 80, height: 80, resizeMode: 'contain' },
  title: { fontSize: 16, fontWeight: '500' },
  total: { fontWeight: '600', marginTop: 5 },
  totalAmount: { fontSize: 18, fontWeight: '600', textAlign: 'center', marginTop: 20 }
});
