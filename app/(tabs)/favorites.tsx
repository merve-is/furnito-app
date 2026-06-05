import { View, FlatList, Text, Pressable } from 'react-native'
import React from 'react'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard';
import { router } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';


const Favorites = () => {

  const favorites = products.filter(
    item => item.isFavorite
  );

  return (
    <View className='flex-1 bg-white pt-4'>
      <View className='flex-row items-center justify-between px-4 py-4'>
            <Pressable onPress={() => router.back()}>
                <Feather name='arrow-left' size={24}/>
            </Pressable>

            <Text className=' text-md font-medium pt-4 '>My Favorites</Text>

            <View className='flex-row gap-4'>
                <Feather name='plus-circle' size={22}/>
                
            </View>
        </View>

        <Text className='text-2xl mx-6 mb-4'>Favorites</Text>

      <FlatList
        data={favorites}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => 
              router.push(`/product/${item.id}`)
            }
          />
        )}
      />
    </View>
  )
}

export default Favorites;