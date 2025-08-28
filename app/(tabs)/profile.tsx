import { useAuth, useUser } from '@clerk/clerk-expo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ProfileScreen = () => {
  const { user } = useUser();
  const { signOut } = useAuth();
  const handleSigOut = async () => {
    await AsyncStorage.removeItem("cart");
    await signOut();

    router.push("/signin");

  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      {user && (
        <>
          <Text style={styles.username}>
            Hello, {user.firstName} {user.lastName}
          </Text>
          <Text>Email: {user.emailAddresses[0].emailAddress}</Text>
        </>
      )}

      <TouchableOpacity style={styles.signOutButton} onPress={handleSigOut}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 20 },
  username: { fontSize: 18, marginBottom: 8 },
  signOutButton: {
    backgroundColor: 'red',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
});
