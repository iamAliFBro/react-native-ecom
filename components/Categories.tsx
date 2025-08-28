import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const Categories = ({ products }) => {
  const category = [
    { id: 1, name: "Women's Clothing", image: require("../assets/images/women.png") },
    { id: 2, name: "Men's Clothing", image: require("../assets/images/men.png") },
    { id: 3, name: "Jewelery", image: require("../assets/images/jewelery.png") },
    { id: 4, name: "Electronics", image: require("../assets/images/electronics.png") },
  ];

  return (
    <>
      <Text
        style={{
          fontSize: 20,
          fontWeight: 600,
          marginTop: 10
        }}
      >Categories</Text>
      <View style={{
        flexDirection: "row",
        alignItems: "flex-start", // align images at top
        paddingBottom: 20,
        paddingTop: 10,
        justifyContent: "center"
      }}>

        {category.map((item) => (
          <TouchableOpacity key={item.id} style={{
            alignItems: "center",
            justifyContent: "flex-start",
            paddingHorizontal: 10
          }}>
            <View style={{
              padding: 11,
              borderWidth: 1,
              borderRadius: 40
            }}>
              <Image source={item.image} style={{ width: 35, height: 35 }} />
            </View>
            <View style={{
              width: 80,
              height: 35, // fixed height for 2 lines max
              marginTop: 5,
              justifyContent: "center"
            }}>
              <Text style={{ fontSize: 13, textAlign: "center" }} numberOfLines={2} ellipsizeMode="tail">
                {item.name}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};

export default Categories;
