import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import SingleProduct from './singleProduct';

const FlashSaleProducts = ({ products }) => {
    const productList = products.slice(5, 16);
    return (
        <View>
            <Text
                style={{
                    fontSize: 20,
                    fontWeight: 600,
                    marginTop: 10
                }}
            >Flash Sale</Text>
            <FlatList
    
                horizontal
                showsHorizontalScrollIndicator={false}
                data={productList}
                renderItem={({ item }) => <SingleProduct item={item} />}
            >

            </FlatList>
        </View>
    )
}

export default FlashSaleProducts

const styles = StyleSheet.create({})