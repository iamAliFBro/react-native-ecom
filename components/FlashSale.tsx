import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

const FlashSale = ({ image }) => {
    return (
        <View>
            <View style={{
                paddingVertical: 2,
                flexDirection: "row",
                justifyContent: "space-between"
            }}>
                <Text style={{
                    fontSize: 18, fontWeight: 600,
                }}>{image.title}</Text>
                <Text style={{
                    fontSize: 16, fontWeight: 400,
                }}>{image.seeMore}</Text>
            </View>
            <Image source={image.image} style={{
                width: "100%",
                height: image.height
            }}></Image>
        </View>
    )
}

export default FlashSale

const styles = StyleSheet.create({})