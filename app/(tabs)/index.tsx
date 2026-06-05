import { View, FlatList, TextInput } from 'react-native'
import React, { useState } from 'react'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import { router } from 'expo-router'
import PromoBanner from '@/components/PromoBanner'
import HeroCard from '@/components/HeroCard'
import CategoryTabs from '@/components/CategoryTabs'

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(
          (item) =>
            item.category === selectedCategory
        );
  return (
    
    <View className='flex-1 gap-4'>
      
      <FlatList 
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <PromoBanner/>
            <HeroCard/>
            <TextInput 
              className="border border-gray-300 mx-4 mt-2 bg-gray-100 rounded-xl px-4 py-3" 
              placeholder="Search furniture..."
            />

            <CategoryTabs
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </>
        }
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

export default Home;