import { View, Text, ScrollView, Pressable } from 'react-native'
import React from 'react'

type Props = {
  selectedCategory: string;
  onSelect: (category: string) => void;
};
const categories = [
  'all',
  'living-room',
  'bedroom',
  'kitchen',
];

const CategoryTabs = ({ selectedCategory, onSelect }: Props) => {
  return (
    <ScrollView 
      horizontal
      showsHorizontalScrollIndicator={false}
      className='m-4'
    >
      {categories.map((category) => (
        <Pressable key={category}
        onPress={() => onSelect(category)}
        className='mx-4'
        >
          <Text
            className={`font-medium ${
              selectedCategory === category ? "text-black" : "text-gray-400"
            }`}
          >
            {category}
          </Text>

          {selectedCategory === category && (
            <View className='h-1 bg-black mt-1 rounded-full'/>
          )}

        </Pressable>
      ))}
    </ScrollView>
  )
}

export default CategoryTabs