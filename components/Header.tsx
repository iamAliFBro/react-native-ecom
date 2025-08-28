import { myColors } from '@/constants/Colors';
import { MainContext } from '@/ContextAPI';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Header = () => {

  const { contextCart } = useContext(MainContext);

  const insets = useSafeAreaInsets();
  return (
    <View style={{
      gap: 10,
      paddingHorizontal: 20,
      flexDirection: "row",
      paddingTop: insets.top,
      justifyContent: 'space-between',
      alignItems: "center",
    }}>
      <Text style={{
        color: myColors.primary,
        fontSize: 24,
        elevation: 3,
        fontWeight: "600"
      }}>
        ECShop
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/cart")}
        style={{
          borderRadius: 20,
          alignItems: "center",
          paddingVertical: 7,
          paddingHorizontal: 10,
          backgroundColor: "#f3f3f3",
        }}
      >
        <MaterialCommunityIcons name="shopping-outline" size={24} color="black" />

        {contextCart?.length > 0 && (
          <Text style={{
            position: "absolute",
            top: 2,
            right: 4,
            fontSize: 12,
            backgroundColor: myColors.primary,
            color: "white",
            paddingHorizontal: 4,
            borderRadius: 10
          }}>
             {contextCart.reduce((total, item) => total + item.quantity, 0)}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({});
