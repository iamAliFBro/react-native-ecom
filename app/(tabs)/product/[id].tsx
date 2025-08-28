import { myColors } from "@/constants/Colors";
import { MainContext } from "@/ContextAPI";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Stack, useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const width = Dimensions.get("window").width - 20;

export default function ProductPage() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const { contextCart, setContextCart } = useContext(MainContext);

  // Fetch product from API
  useEffect(() => {
    const getData = async () => {
      setProduct(null);
      setQuantity(1);
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.log("API Error:", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [id]);



  // Quantity functions
  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Add to Cart function
  const addToCart = async () => {
    setLoading(true);
    try {
      let updatedCart;
      const index = contextCart.findIndex(item => item.id === product.id);

      if (index !== -1) {
        // Create a new array with updated quantity
        updatedCart = contextCart.map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        updatedCart = [...contextCart, { ...product, quantity }];
      }

      // Update context
      setContextCart(updatedCart);

      setTimeout(async () => {
        await AsyncStorage.setItem("cart", JSON.stringify(updatedCart));

        Alert.alert("Success", "Product added to cart!");
        setLoading(false);
      }, 1000);

    } catch (error) {
      console.log("Cart Error:", error);
      Alert.alert("Error", "Could not add product to cart");
    }
  };


  return (
    <>
      <Stack.Screen options={{ headerShown: false, headerTitle: "" }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, backgroundColor: "#fff" }}
        contentContainerStyle={{ padding: 15, gap: 10 }}
      >
        {/* Product Image */}
        <View style={{ alignItems: "center" }}>
          <Image
            source={{ uri: product?.image }}
            style={{ width: width, height: 300, resizeMode: "contain" }}
          />
        </View>

        {/* Rating + Wishlist */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", gap: 5 }}>
            <AntDesign name="star" size={17} color={myColors.primary} />
            <Text>{product?.rating?.rate || ""}</Text>
            <Text>({product?.rating?.count || 0})</Text>
          </View>
          <AntDesign name="hearto" size={20} color={myColors.gray} />
        </View>

        {/* Product Info */}
        <Text style={{ fontSize: 22, fontWeight: "500" }}>
          {product?.title}
        </Text>
        <Text style={{ fontSize: 30, fontWeight: "600" }}>
          € {product?.price}
        </Text>
        <Text style={{ fontSize: 16, lineHeight: 22 }}>
          {product?.description}
        </Text>

        {/* Quantity Selector */}
        <View
          style={{
            marginVertical: 20,
            borderWidth: 1,
            borderColor: myColors.gray,
            padding: 1,
            borderRadius: 5,
            width: 120,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
        >
          <TouchableOpacity
            onPress={decrementQuantity}
            style={{
              padding: 5,
            }}
          >
            <AntDesign name="minus" size={16} color="black" />
          </TouchableOpacity>

          <TextInput
            style={{ textAlign: "center", width: 40 }}
            keyboardType="numeric"
            value={quantity.toString()}
            onChangeText={(text) =>
              setQuantity(Number(text.replace(/[^0-9]/g, "")) || 1)
            }
          />

          <TouchableOpacity
            onPress={incrementQuantity}
            style={{
              padding: 5,
            }}
          >
            <AntDesign name="plus" size={16} color="black" />
          </TouchableOpacity>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity
          style={{
            width: "100%",
            backgroundColor: myColors.primary,
            paddingVertical: 10,
            borderRadius: 10,
            marginVertical: 20,
          }}
          onPress={addToCart}
        >
          {loading ? <ActivityIndicator size="small" color="white"></ActivityIndicator> : <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: "white",
              textAlign: "center",
            }}
          >
            Add to Cart
          </Text>}
        </TouchableOpacity>

        {/* Features */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 20,
            marginHorizontal: 10,
          }}
        >
          <View style={{ alignItems: "center" }}>
            <MaterialIcons
              name="local-shipping"
              size={40}
              color={myColors.primary}
            />
            <Text style={{ fontSize: 17 }}>Free Shipping</Text>
          </View>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <MaterialIcons
              name="support-agent"
              size={40}
              color={myColors.primary}
            />
            <Text style={{ fontSize: 17 }}>24/7 Support</Text>
          </View>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Image
              source={{
                uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Klarna_Payment_Badge.svg/256px-Klarna_Payment_Badge.svg.png",
              }}
              resizeMode="contain"
              style={{ width: 50, height: 40 }}
            />
            <Text style={{ fontSize: 17 }}>Pay with Klarna</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
