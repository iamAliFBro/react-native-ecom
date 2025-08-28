import { myColors } from '@/constants/Colors';
import { useSignIn, useSSO } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Redirect, Stack, useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const SignIn = () => {
  const { startSSOFlow } = useSSO();
  const { signIn, setActive, isLoaded } = useSignIn()
  const router = useRouter();
  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoding] = React.useState(false)



  const handleGoogle = async () => {
    try {
      const { createdSessionId } = await startSSOFlow({
        strategy: 'oauth_google',
      });
      if (createdSessionId) {
        await setActive({ session: createdSessionId });
        <Redirect href="/(tabs)" />
      } else {
        console.warn("Google login failed: No session created");
      }
    } catch (err) {
      console.error("Google SSO Error:", err);
    }
  };



    const handleFB = async () => {
    try {
      const { createdSessionId } = await startSSOFlow({
        strategy: 'oauth_facebook',
      });
      if (createdSessionId) {
        await setActive({ session: createdSessionId });
        <Redirect href="/(tabs)" />
      } else {
        console.warn("fb login failed: No session created");
      }
    } catch (err) {
      console.error("fb SSO Error:", err);
    }
  };

  const handleSignIn = async () => {

    setLoding(true);
    try {
      const { createdSessionId } = await signIn.create({
        identifier: emailAddress,
        password,
      })

      await setActive({ session: createdSessionId });

      router.replace('/(tabs)');
    } catch (error) {
      setLoding(false)
      console.error(JSON.stringify(error, null, 2))
    } finally {
      setLoding(false)
    }
  }

  return (
    <>
      <Stack.Screen options={{
        headerShown: false,
        headerTitle: "Sign In",
        headerTitleAlign: "center"
      }} />

      <View style={{
        flex: 1,
        justifyContent: "center",

        paddingHorizontal: 20

      }}>
        <Text style={{
          fontSize: 25,
          fontWeight: 500,
          textAlign: "center",
          paddingVertical: 20
        }}>Welcome Back </Text>

        <TextInput
          value={emailAddress}
          onChangeText={setEmailAddress}
          style={{
            borderWidth: 0.5,
            borderRadius: 5,
            backgroundColor: "white",
            paddingVertical: 12,
            paddingHorizontal: 18,
            fontSize: 18,
            margin: 4,
            color: myColors.black
          }} placeholder='Email Address' placeholderTextColor={myColors.lightGray}></TextInput>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{
               borderWidth: 0.5,
            borderRadius: 5,
            backgroundColor: "white",
            paddingVertical: 12,
            paddingHorizontal: 18,
            fontSize: 18,
            margin: 4,
            color: myColors.black
          }} placeholder='Password' placeholderTextColor={myColors.lightGray}>
        </TextInput>
        <TouchableOpacity
          disabled={loading}
          onPress={handleSignIn}
          style={{
            alignItems: "center",

            justifyContent: "center",
            paddingVertical: 12,
            marginVertical: 20,
            backgroundColor: myColors.primary
          }}>
          <Text

            style={{

              color: myColors.white,
              fontSize: 16,
              fontWeight: 400
            }}>{loading ? <ActivityIndicator size="small" /> : "Sign In"}</Text>
        </TouchableOpacity>

        <View style={styles.socialLogin}>
          <TouchableOpacity
            onPress={handleGoogle}
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              padding: 10,
              gap: 10,
              borderColor: "gray",
              borderWidth: 1,

            }}>
            {
              loading ? <ActivityIndicator size="small"></ActivityIndicator> : <>
                <Image source={require("@/assets/images/google.png")} style={{
                  width: 23,
                  height: 23
                }}></Image>
                <Text style={{

                  fontSize: 15,
                  fontWeight: 400
                }}>Continue with Google</Text></>
            }
          </TouchableOpacity>
        </View>

        <View style={styles.socialLogin} >
          <TouchableOpacity
            onPress={handleFB}
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              padding: 10,
              gap: 10,
              borderColor: "gray",
              borderWidth: 1,

            }}>
            <Ionicons name="logo-facebook" size={28} color="blue" />
            <Text style={{
              fontSize: 15,
              fontWeight: 400
            }}>Continue with Facebook</Text>
          </TouchableOpacity>
        </View>
        <View style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          padding: 10,
          gap: 10,


        }}>

          <Text style={{
            fontSize: 15,
            fontWeight: 400
          }}>Don't Have Account?</Text>
          <TouchableOpacity
            onPress={() => router.push("/signup")}>
            <Text style={{
              textDecorationLine: "underline",
              fontSize: 15,
              fontWeight: 400
            }}>SignUp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  )
}

export default SignIn

const styles = StyleSheet.create({
  socialLogin: {
    width: "100%",
    marginVertical: 4
  }
})