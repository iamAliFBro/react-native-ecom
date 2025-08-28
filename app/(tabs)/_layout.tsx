import Header from '@/components/Header';
import { myColors } from '@/constants/Colors';
import { useAuth } from '@clerk/clerk-expo';
import { SimpleLineIcons } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
const TabsLayout = () => {
  const { isSignedIn } = useAuth()

  if (!isSignedIn) {
    return <Redirect href={'/signin'} />
  }
  return (
    <>

      <Stack.Screen
        options={{
          headerShown: true,
           contentStyle: { backgroundColor: "#fff" },
          header: () => <Header />,
        }}
      />
      <Tabs

        screenOptions={{
          headerShown: false
        }}
      >
        <Tabs.Screen
          name='index'
          options={{
            tabBarActiveTintColor: myColors.black,
            tabBarActiveBackgroundColor: myColors.highlight,
            title: "Home",
            tabBarIcon: () => (
              <Feather name="home" size={24} color="black" />
            )
          }}
        />
        <Tabs.Screen
          name='explore'
          options={{
            tabBarActiveTintColor: myColors.black,
            tabBarActiveBackgroundColor: myColors.highlight,
            title: "Search",
            tabBarIcon: () => (
              <Feather name="search" size={24} color="black" />
            )
          }}
        />
        <Tabs.Screen
          name='notifications'
          options={{
            tabBarActiveTintColor: myColors.black,
            tabBarActiveBackgroundColor: myColors.highlight,
            title: "Notifications",
            tabBarIcon: () => (
              <Ionicons name="notifications-outline" size={24} color="black" />
            )
          }}
        />
        <Tabs.Screen
          name='cart'
          options={{
            href: null,
            headerShown: false
          }}
        />
        <Tabs.Screen
          name='profile'
          options={{

            tabBarActiveTintColor: myColors.black,
            tabBarActiveBackgroundColor: myColors.highlight,
            title: "Profile",
            tabBarIcon: () => (
              <SimpleLineIcons name="user" size={24} color="black" />
            )
          }}
        />
        <Tabs.Screen
          name="product/[id]"
          options={{
            href: null,
            headerShown: false
          }}
        />
      </Tabs>
    </>

  )
}

export default TabsLayout

const styles = StyleSheet.create({})