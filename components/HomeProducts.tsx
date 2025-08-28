import SingleProduct from '@/components/singleProduct'
import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'

const HomeProducts = ({ products }) => {
  return (
    <View>

      <FlatList
        numColumns={2}
        showsVerticalScrollIndicator={false}
        data={products || []}

        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <SingleProduct item={item} />}
        contentContainerStyle={{
          paddingVertical: 5,
          alignItems: "center",   // 🔑 this keeps both columns centered
        }}
        ListHeaderComponent={
          <View style={{
            marginTop: 10,
            flexDirection: "row",
            justifyContent: "space-between"
          }}>
            <Text style={{
              fontSize: 16, fontWeight: 600,
            }}>For You</Text>
            <Text style={{
              fontSize: 14, fontWeight: 400,
            }}>See All</Text>
          </View>

        }
      />
    </View>
  )
}

export default HomeProducts

const styles = StyleSheet.create({})