import { View, Text, ScrollView, Pressable, Image} from 'react-native'
import React, { useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import { products } from '@/data/products';
import Feather from '@expo/vector-icons/Feather';

const Product = () => {
    const { id } = useLocalSearchParams();
    const [selectedImage, setSelectedImage] = useState('');

    const product = products.find(
        (item) => item.id === id
    );

    if(!product) {
        return (
            <View className='flex-1 items-center justify-center'>
                <Text>Ürün bulunamadı.</Text>
            </View>
        )
    }
  return (
    <ScrollView className=' bg-white'>
        <View className='flex-row items-center justify-between px-4 py-4'>
            <Pressable onPress={() => router.back()}>
                <Feather name='arrow-left' size={24}/>
            </Pressable>

            <View className='flex-row gap-4'>
                <Feather name='share' size={22}/>
                <Feather name='heart' size={22}/>
                
            </View>
        </View>
        
        <Image source={{ uri: selectedImage  || product.image }}
        className='w-full h-96'
        resizeMode='cover'/>
        
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className='mt-4 px-4'
        >
            {product.thumbnails.map((image, index) => (
                <Pressable
                    key={index}
                    onPress={() => setSelectedImage(image)}
                    className='mt-3'
                >
                    <Image 
                        source={{ uri: image }}
                        className='w-16 h-16 rounded'
                    />
                </Pressable>
            ))}
        </ScrollView>

        <View className='p-4'>
            <Text className='text-xl font-bold'>
                {product.name}
            </Text>

            <Text className='text-3xl font-bold mt-3'>
                ${product.price.toLocaleString('en-US')}
            </Text>

            <Text className='mt-6 text-gray-600 leading-6'>
                {product.description}
            </Text>

            <View className='mt-6 flex-row justify-between'>
                <Text className='text-gray-500'>Reviews</Text>
                <Text className='font-medium'>
                    ⭐️⭐️⭐️⭐️⭐️ ({product.reviewCount})
                </Text>
            </View>

            <View className='mt-6 flex-row justify-between'>
                <Text className='text-gray-500'>Size</Text>
                <Text>{product.size}</Text>
            </View>

            <Pressable className='bg-amber-950 py-4 rounded-full mt-8 mb-8'>
                <Text className='text-white text-center font-semibold'>
                    Add to cart
                </Text>
            </Pressable>
        </View>
    </ScrollView>
  )
}

export default Product