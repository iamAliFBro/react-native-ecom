
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';


export default function NotFoundScreen() {

  return (
    <>
      <TouchableOpacity onPress={() => router.push("/(tabs)")} style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}>
        <Text style={{
          fontSize: 20,
          fontWeight: 600
        }}>Go to Homepage...</Text>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
