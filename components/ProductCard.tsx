import { View, Text, Pressable, Image } from 'react-native'
import React from 'react'
import { Product } from '@/data/products';
import Ionicons from '@expo/vector-icons/Ionicons';

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

const ProductCard = ({ product, onPress }: ProductCardProps) => {
  return (
    <Pressable 
      onPress={onPress}
      className="flex-1 bg-white rounded-2xl overflow-hidden mb-4 mx-2"
    >
      <View className='relative'>
        <Image 
          source={{ uri: product.image }}
          className='w-full h-64'
          resizeMode='cover' />
        <Pressable className="absolute top-3 right-3 p-1">
          <Ionicons
            name={
              product.isFavorite
                ? "heart"
                : "heart-outline"
            }
              size={24}
              color={
                product.isFavorite
                  ? "red"
                  : "black"
              }
          />
        </Pressable>
      </View>

      <View className="p-3">
        <Text
          numberOfLines={2}
          className="text-md font-normal text-gray-800 mt-2"
        >
          {product.name}
        </Text>

        <Text className="text-lg font-semibold mt-2">
          ${product.price.toLocaleString()}
        </Text>
      </View>
      
    </Pressable>
  )
}

export default ProductCard