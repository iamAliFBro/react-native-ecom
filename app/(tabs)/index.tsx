import Categories from "@/components/Categories";
import FlashSale from "@/components/FlashSale";
import FlashSaleProducts from "@/components/FlashSaleProducts";
import HomeProducts from "@/components/HomeProducts";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, FlatList, View } from "react-native";

const width = Dimensions.get("window").width - 20;

export default function Index() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (error) {
        console.log("API Error:", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{
      backgroundColor: "#ffffff"
    }}>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => null} // we will render products in HomeProducts
        ListHeaderComponent={
          <View style={{ width, alignSelf: "center" }}>
            <FlashSale image={
              {
                image: (require("@/assets/images/summer-banner.png")),
                height: 100,
                title: "",
                seeMore: ""
              }
            } />
            <Categories products={products} />
            <FlashSaleProducts products={products}></FlashSaleProducts>
            <FlashSale image={
              {
                image: (require("@/assets/images/off-sale.jpg")),
                height: 180,
                title: "50% OFF",
                seeMore: "See More"
              }
            } />
            <HomeProducts products={products} />
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
