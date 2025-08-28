import { myColors } from '@/constants/Colors';
import { AntDesign } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CARD_WIDTH = Dimensions.get("window").width / 2 - 30;
// -30 leaves space for margins/padding between columns

const SingleProduct = ({ item }) => {
    const router = useRouter();
     const handleSingleProduct = () => {
        router.push(`/product/${item.id}`);   // ✅ navigate
    };
    return (
        <TouchableOpacity
            onPress={handleSingleProduct}
            style={styles.card}>
            <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="cover"
            />
            <AntDesign name="hearto" size={20} color={myColors.gray}
                style={styles.heartIcon}
            />

            <Text numberOfLines={2} style={styles.title}>{item.title}</Text>

            <View style={styles.bottomRow}>
                <Text style={styles.price}>${item.price}</Text>
                <View style={styles.rating}>
                    <AntDesign name="star" size={17} color={myColors.primary} />
                    <Text>{item?.rating?.rate || ""}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default SingleProduct;

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        borderRadius: 10,

        padding: 10,
        margin: 10,
        backgroundColor: "#fff"
    },
    image: {
        width: '100%',
        height: 180,
        borderRadius: 12,
        backgroundColor: '#ddd',
    },
    heartIcon: {
        position: "absolute",
        backgroundColor: "#f1f1f1",
        padding: 6,
        borderRadius: 20,
        top: 20,
        right: 20,
    },
    title: {
        marginVertical: 8,
        fontSize: 14,
        fontWeight: "500",
    },
    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    price: {
        fontSize: 16,
        fontWeight: "600",
    },
    rating: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    }
});
