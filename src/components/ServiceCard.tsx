import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CityService } from "../types/services";

interface ServiceCardProps {
  service: CityService;
  onPress: () => void;
}

export default function ServiceCard({ service, onPress }: ServiceCardProps) {
  const getProviderTypeColor = () => {
    switch (service.type) {
      case "municipal":
        return "#2563eb";
      case "government":
        return "#059669";
      case "private":
        return "#f59e0b";
      default:
        return "#6b7280";
    }
  };

  const getProviderTypeLabel = () => {
    switch (service.type) {
      case "municipal":
        return "Общинска";
      case "government":
        return "Държавна";
      case "private":
        return "Частна";
      default:
        return "Неизвестна";
    }
  };

  return (
    <Pressable
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3 active:bg-gray-50"
      onPress={onPress}
    >
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-1">
          <Text className="text-gray-900 font-semibold text-base mb-1">
            {service.name}
          </Text>
          <Text className="text-gray-600 text-sm mb-2">
            {service.description}
          </Text>
          <View className="flex-row items-center">
            <View 
              className="px-2 py-1 rounded-full mr-2"
              style={{ backgroundColor: getProviderTypeColor() + "20" }}
            >
              <Text 
                className="text-xs font-medium"
                style={{ color: getProviderTypeColor() }}
              >
                {getProviderTypeLabel()}
              </Text>
            </View>
            {service.onlineAvailable && (
              <View className="bg-green-100 px-2 py-1 rounded-full">
                <Text className="text-green-700 text-xs font-medium">
                  Онлайн
                </Text>
              </View>
            )}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
      </View>
      
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Ionicons name="business-outline" size={14} color="#6b7280" />
          <Text className="text-gray-500 text-sm ml-1">
            {service.provider}
          </Text>
        </View>
        {service.fees && (
          <View className="flex-row items-center">
            <Ionicons name="card-outline" size={14} color="#6b7280" />
            <Text className="text-gray-500 text-sm ml-1">
              {service.fees}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}