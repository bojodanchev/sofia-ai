import React from "react";
import { View, Text, Pressable } from "react-native";
import { cn } from "../utils/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
  title?: string;
  subtitle?: string;
}

export default function Card({ 
  children, 
  className, 
  onPress, 
  title, 
  subtitle 
}: CardProps) {
  const Component = onPress ? Pressable : View;
  
  return (
    <Component
      className={cn(
        "bg-white rounded-xl p-4 shadow-sm border border-gray-100",
        onPress && "active:bg-gray-50",
        className
      )}
      onPress={onPress}
    >
      {(title || subtitle) && (
        <View className="mb-3">
          {title && (
            <Text className="text-lg font-semibold text-gray-900 mb-1">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text className="text-sm text-gray-600">
              {subtitle}
            </Text>
          )}
        </View>
      )}
      {children}
    </Component>
  );
}