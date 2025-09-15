import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface QuickActionCardProps {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
  variant?: "default" | "compact";
}

export default function QuickActionCard({ 
  icon, 
  title, 
  subtitle, 
  color, 
  onPress, 
  variant = "default" 
}: QuickActionCardProps) {
  if (variant === "compact") {
    return (
      <Pressable
        className="bg-white rounded-xl p-3 flex-row items-center shadow-sm border border-gray-100 active:bg-gray-50"
        onPress={onPress}
      >
        <View 
          className="w-10 h-10 rounded-lg items-center justify-center mr-3"
          style={{ backgroundColor: color + "20" }}
        >
          <Ionicons name={icon as any} size={20} color={color} />
        </View>
        <View className="flex-1">
          <Text className="text-gray-900 font-medium text-sm">{title}</Text>
          <Text className="text-gray-500 text-xs">{subtitle}</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color="#9ca3af" />
      </Pressable>
    );
  }

  return (
    <Pressable
      className="bg-white rounded-xl p-4 flex-row items-center shadow-sm border border-gray-100 active:bg-gray-50"
      onPress={onPress}
    >
      <View 
        className="w-12 h-12 rounded-xl items-center justify-center mr-3"
        style={{ backgroundColor: color + "20" }}
      >
        <Ionicons name={icon as any} size={24} color={color} />
      </View>
      <View className="flex-1">
        <Text className="text-gray-900 font-semibold text-base">{title}</Text>
        <Text className="text-gray-500 text-sm">{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
    </Pressable>
  );
}