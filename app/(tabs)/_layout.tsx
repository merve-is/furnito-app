import React from 'react'
import { Tabs } from 'expo-router'
import Feather from '@expo/vector-icons/Feather';

const Layout = () => {
  return (
    <Tabs screenOptions={{
      headerShown: false,
    }}>
      <Tabs.Screen
        name='index'
        options={{
          title:"Anasayfa",
          tabBarIcon: ({ color, size }) => <Feather name='home' size={size} color={color} />,
          
        }}
      />
      <Tabs.Screen
        name='favorites'
        options={{
          title:"Favoriler",
          tabBarIcon: ({ color, size }) => <Feather name='heart' size={size} color={color} />,
          
        }}
        
      />
      
      <Tabs.Screen
        name='discover'
        options={{
          title:"Keşfet",
          tabBarIcon: ({ color, size }) => <Feather name='compass' size={size} color={color} />,
          
        }}
        
      />
      <Tabs.Screen
        name='bag'
        options={{
          title:"Sepetim",
          tabBarIcon: ({ color, size }) => <Feather name='shopping-bag' size={size} color={color} />,
          
        }}
        
      />
      <Tabs.Screen
        name='profile'
        options={{
          title:"Profil",
          tabBarIcon: ({ color, size }) => <Feather name='user' size={size} color={color} />,
          
        }}
        
      />
    </Tabs>
  )
}

export default Layout