import { View, Text } from 'react-native'
import React from 'react'

const PromoBanner = () => {
  return (
    <View className='bg-amber-950 py-2'>
      <Text className='text-white text-center text-xs'> 
        Save 10% off full-price items 
      </Text>
    </View>
  )
}

export default PromoBanner