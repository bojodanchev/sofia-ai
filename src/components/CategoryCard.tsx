import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ServiceCategory } from "../types/services";

interface CategoryCardProps {
  category: ServiceCategory;
  onPress: () => void;
  size?: "small" | "medium" | "large";
  selected?: boolean;
  showSelection?: boolean;
}

export default function CategoryCard({ 
  category, 
  onPress, 
  size = "medium", 
  selected = false, 
  showSelection = false 
}: CategoryCardProps) {
  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return {
          container: "p-2",
          icon: { size: 20, container: "w-10 h-10 rounded-lg" },
          title: "text-xs font-medium",
          description: "text-xs",
          count: "text-xs",
        };
      case "large":
        return {
          container: "p-6",
          icon: { size: 40, container: "w-20 h-20 rounded-3xl" },
          title: "text-lg",
          description: "text-sm",
          count: "text-sm",
        };
      default:
        return {
          container: "p-4",
          icon: { size: 32, container: "w-16 h-16 rounded-2xl" },
          title: "text-base",
          description: "text-sm",
          count: "text-sm",
        };
    }
  };

  const sizeClasses = getSizeClasses();

  const getBorderStyle = () => {
    if (showSelection && selected) {
      return "border-2 border-blue-500";
    }
    return "border border-gray-100";
  };

  return (
    <Pressable
      className={`bg-white rounded-2xl shadow-sm ${getBorderStyle()} active:bg-gray-50 ${sizeClasses.container} relative`}
      onPress={onPress}
    >
      {/* Selection indicator */}
      {showSelection && selected && (
        <View className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full items-center justify-center z-10">
          <Ionicons name="checkmark" size={14} color="white" />
        </View>
      )}
      
      <View className="items-center">
        <View 
          className={`${sizeClasses.icon.container} items-center justify-center ${size === "small" ? "mb-2" : "mb-3"}`}
          style={{ backgroundColor: category.color + "20" }}
        >
          <Ionicons 
            name={category.icon as any} 
            size={sizeClasses.icon.size} 
            color={category.color} 
          />
        </View>
        <Text className={`text-gray-900 font-semibold text-center mb-1 ${sizeClasses.title}`}>
          {category.name}
        </Text>
        {size !== "small" && (
          <Text className={`text-gray-500 text-center mb-2 ${sizeClasses.description}`}>
            {category.description}
          </Text>
        )}
        <View className={`bg-gray-100 rounded-full px-2 py-1 ${size === "small" ? "mt-1" : ""}`}>
          <Text className={`text-gray-600 font-medium ${sizeClasses.count}`}>
            {category.serviceCount} услуги
          </Text>
        </View>
      </View>
    </Pressable>
  );
}