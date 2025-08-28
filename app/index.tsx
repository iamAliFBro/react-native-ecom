import { myColors } from '@/constants/Colors'
import { useAuth } from '@clerk/clerk-expo'
import { FontAwesome5 } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { Redirect, Stack, useRouter } from 'expo-router'
import React from 'react'
import { ActivityIndicator, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'

const WelcomeScreen = () => {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth()

  // 🔑 Wait until Clerk finishes loading
  if (!isLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isSignedIn) {
    return <Redirect href={'/(tabs)'} />
  }

  return (
    <View style={{
      flex: 1,
      backgroundColor: "white"
    }}>
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <ImageBackground
          source={require("../assets/images/ecommerce-splash.jpg")}
          style={styles.bg}
          resizeMode='cover'
        >
          <LinearGradient
            colors={["transparent", "rgba(255,255,255,0.9)", "rgba(255,255,255,1)"]}
            style={styles.gradient}
          />

          <Animated.View style={styles.center} entering={FadeInDown.delay(200).duration(200)}>
            <Text style={styles.text}>Welcome</Text>
            <Text style={styles.description}>Only Solution For Your Daily Life Shopping</Text>

            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", padding: 10, gap: 10 }}>
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  gap: 10,
                  justifyContent: "center",
                  alignItems: "center",
                  paddingVertical: 20,
                  paddingHorizontal: 30,
                  backgroundColor: myColors.primary,
                  borderRadius: 10
                }}
                onPress={() => router.push("/signin")}
              >
                <Text style={{ fontSize: 20, color: myColors.white, fontWeight: "400" }}>
                  GET STARTED
                </Text>
                <FontAwesome5 name="arrow-right" size={20} color={myColors.white} />
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ImageBackground>
      </>
    </View>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  bg: { flex: 1 },
  gradient: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  center: {
    gap: 10,
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 100,
    paddingHorizontal: 20
  },
  text: {
    fontSize: 28,
    letterSpacing: 2,
    fontWeight: "bold",
    color: myColors.primary,
  },
  description: {
    fontSize: 14,
    letterSpacing: 0.5,
    fontWeight: "bold",
    color: myColors.lightGray,
  }
})
