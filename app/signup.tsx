import { myColors } from '@/constants/Colors';
import { useSignUp, useSSO } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Redirect, Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const SignUp = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { startSSOFlow } = useSSO();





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





  const handleSignUp = async () => {
    if (!isLoaded) return;
    setLoading(true);
    try {
      const { createdSessionId } = await signUp.create({
        emailAddress,
        password,
      });
      await setActive({ session: createdSessionId });

      console.log("Sign up & login successful!");
      router.push("/(tabs)");
    } catch (error) {
      console.error("Sign up error:", error);
      alert("Sign up failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerTitle: "Sign Up",
          headerTitleAlign: "center",
        }}
      />
      <View style={styles.container}>
        <Text style={styles.title}>Create an Account</Text>

        <TextInput
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor={myColors.lightGray}
        />
        <TextInput
          value={emailAddress}
          onChangeText={setEmailAddress}
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor={myColors.lightGray}
          keyboardType="email-address"
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={myColors.lightGray}
          secureTextEntry
        />

        <TouchableOpacity
          onPress={handleSignUp}
          style={[styles.button, loading && { opacity: 0.6 }]}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Signing Up..." : "Sign Up"}</Text>
        </TouchableOpacity>

        {/* Optional: Social login buttons */}
        <View style={styles.socialLogin}>
          <TouchableOpacity style={styles.socialButton}
            onPress={handleGoogle}
          >
            <Image
              source={require("@/assets/images/google.png")}
              style={styles.socialIcon}
            />
            <Text style={styles.socialText}>Continue with Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-facebook" size={28} color="blue" />
            <Text style={styles.socialText}>Continue with Facebook</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signInRedirect}>
          <Text style={styles.signInText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push("/signin")}>
            <Text style={styles.signInLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", paddingHorizontal: 20 },
  title: { fontSize: 25, fontWeight: "500", textAlign: "center", paddingVertical: 20 },
  input: {
    borderWidth: 0.5,
    borderRadius: 5,
    backgroundColor: "white",
    paddingVertical: 12,
    paddingHorizontal: 18,
    fontSize: 18,
    marginVertical: 4,
    color: myColors.black,

  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginVertical: 20,
    backgroundColor: myColors.primary,
    borderRadius: 6,
  },
  buttonText: { color: myColors.white, fontSize: 16, fontWeight: "400" },
  socialLogin: { width: "100%", marginVertical: 4 },
  socialButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    gap: 10,
    borderColor: "gray",
    borderWidth: 1,
    marginVertical: 4,
    borderRadius: 6,
  },
  socialIcon: { width: 23, height: 23 },
  socialText: { fontSize: 15, fontWeight: "400" },
  signInRedirect: { flexDirection: "row", justifyContent: "center", alignItems: "center", padding: 10, gap: 10 },
  signInText: { fontSize: 15, fontWeight: "400" },
  signInLink: { textDecorationLine: "underline", fontSize: 15, fontWeight: "400" },
});
