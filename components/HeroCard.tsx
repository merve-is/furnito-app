import { View, Text, ImageBackground } from 'react-native'
import React from 'react'

const HeroCard = () => {
  return (
    <ImageBackground
      source={{ uri: 'https://plus.unsplash.com/premium_photo-1723901831042-d99b9630a546?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}}
      className='h-64  '>

      <View className='flex-1 justify-end items-start p-6 bg-black/20'>
        <Text className='text-amber-100 text-3xl'>Find Furniture You will Love - </Text>
        <Text className='text-amber-100 text-3xl mt-2'>Delivered to Your Door. </Text>
      </View>
    </ImageBackground>
  );
};

export default HeroCard;