import React from "react";
import { View, Text, ScrollView } from "react-native";
import { ServiceCategory } from "../types/services";
import CategoryCard from "./CategoryCard";

interface HorizontalCategoryRowProps {
  categories: ServiceCategory[];
  title: string;
  onCategoryPress: (category: ServiceCategory) => void;
  selectedCategories: string[];
  showSelection?: boolean;
}

export default function HorizontalCategoryRow({
  categories,
  title,
  onCategoryPress,
  selectedCategories,
  showSelection = true,
}: HorizontalCategoryRowProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <View className="mb-4">
      <View className="flex-row items-center justify-between mb-3 px-6">
        <Text className="text-base font-semibold text-gray-900">
          {title}
        </Text>
        <Text className="text-xs text-gray-500">
          {categories.length} категории
        </Text>
      </View>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: 16,
          paddingRight: 16,
        }}
        style={{ 
          flexGrow: 0,
          height: 160, // Fixed height to prevent layout issues
        }}
        decelerationRate="fast"
        snapToInterval={114} // 110 (card width) + 4 (margin)
        snapToAlignment="start"
        removeClippedSubviews={true}
        pagingEnabled={false}
        scrollEventThrottle={16}
      >
        {categories.map((category, index) => (
          <View
            key={category.id}
            style={{ 
              width: 110,
              marginRight: index === categories.length - 1 ? 0 : 4,
            }}
          >
            <CategoryCard
              category={category}
              onPress={() => onCategoryPress(category)}
              size="small"
              selected={selectedCategories.includes(category.id)}
              showSelection={showSelection}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}