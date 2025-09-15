import React from "react";
import { View, Text, ScrollView, Pressable, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AboutScreen() {

  const openWebsite = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView
      className="flex-1 bg-white"
      contentInsetAdjustmentBehavior="automatic"
    >
      <View className="px-6 py-8">
        {/* Logo and Title */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-blue-600 rounded-full items-center justify-center mb-4">
            <Ionicons name="chatbubbles" size={40} color="white" />
          </View>
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            София AI
          </Text>
          <Text className="text-lg text-gray-600 text-center">
            Виртуален асистент на Столична община София
          </Text>
          <Text className="text-sm text-gray-500 mt-2">
            Версия 1.0.0
          </Text>
        </View>

        {/* Description */}
        <View className="mb-8">
          <Text className="text-base text-gray-700 leading-6 mb-4">
            София AI е вашият персонален виртуален асистент за всички въпроси, 
            свързани със Столична община София. Приложението ви предоставя 
            24/7 достъп до информация за общински услуги, процедури, контакти 
            и много други.
          </Text>
          
          <Text className="text-base text-gray-700 leading-6">
            Можете да задавате въпроси на български език и да получавате 
            точни отговори за всичко, което ви интересува относно живота 
            в София.
          </Text>
        </View>

        {/* Features */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-gray-900 mb-4">
            Възможности
          </Text>
          
          <View className="space-y-3">
            <View className="flex-row items-start">
              <Ionicons name="document-text-outline" size={20} color="#2563eb" className="mr-3 mt-1" />
              <View className="flex-1 ml-3">
                <Text className="text-gray-900 font-medium">Общински услуги</Text>
                <Text className="text-gray-600 text-sm">
                  Информация за документи, разрешения и процедури
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-start">
              <Ionicons name="call-outline" size={20} color="#2563eb" className="mr-3 mt-1" />
              <View className="flex-1 ml-3">
                <Text className="text-gray-900 font-medium">Контакти</Text>
                <Text className="text-gray-600 text-sm">
                  Телефони и адреси на всички общински служби
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-start">
              <Ionicons name="bus-outline" size={20} color="#2563eb" className="mr-3 mt-1" />
              <View className="flex-1 ml-3">
                <Text className="text-gray-900 font-medium">Обществен транспорт</Text>
                <Text className="text-gray-600 text-sm">
                  Информация за автобуси, метро и трамваи
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-start">
              <Ionicons name="trash-outline" size={20} color="#2563eb" className="mr-3 mt-1" />
              <View className="flex-1 ml-3">
                <Text className="text-gray-900 font-medium">Отпадъци</Text>
                <Text className="text-gray-600 text-sm">
                  График за събиране на битови отпадъци
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-gray-900 mb-4">
            Важни контакти
          </Text>
          
          <View className="bg-gray-50 rounded-xl p-4 space-y-3">
            <Pressable
              className="flex-row items-center justify-between active:bg-gray-100 p-2 rounded-lg"
              onPress={() => Linking.openURL("tel:112")}
            >
              <View className="flex-row items-center">
                <Ionicons name="warning-outline" size={20} color="#dc2626" />
                <Text className="text-gray-900 font-medium ml-3">Спешни случаи</Text>
              </View>
              <Text className="text-blue-600 font-semibold">112</Text>
            </Pressable>
            
            <Pressable
              className="flex-row items-center justify-between active:bg-gray-100 p-2 rounded-lg"
              onPress={() => Linking.openURL("tel:029155155")}
            >
              <View className="flex-row items-center">
                <Ionicons name="information-circle-outline" size={20} color="#2563eb" />
                <Text className="text-gray-900 font-medium ml-3">Информационен център</Text>
              </View>
              <Text className="text-blue-600 font-semibold">02/9155 155</Text>
            </Pressable>
            
            <Pressable
              className="flex-row items-center justify-between active:bg-gray-100 p-2 rounded-lg"
              onPress={() => Linking.openURL("tel:029155101")}
            >
              <View className="flex-row items-center">
                <Ionicons name="business-outline" size={20} color="#2563eb" />
                <Text className="text-gray-900 font-medium ml-3">Кметство</Text>
              </View>
              <Text className="text-blue-600 font-semibold">02/9155 101</Text>
            </Pressable>
          </View>
        </View>

        {/* Links */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-gray-900 mb-4">
            Полезни връзки
          </Text>
          
          <Pressable
            className="bg-blue-50 rounded-xl p-4 flex-row items-center justify-between active:bg-blue-100"
            onPress={() => openWebsite("https://sofia.bg")}
          >
            <View className="flex-row items-center">
              <Ionicons name="globe-outline" size={20} color="#2563eb" />
              <Text className="text-blue-700 font-medium ml-3">
                Официален сайт на Столична община
              </Text>
            </View>
            <Ionicons name="open-outline" size={16} color="#2563eb" />
          </Pressable>
        </View>

        {/* Disclaimer */}
        <View className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
          <View className="flex-row items-start">
            <Ionicons name="information-circle-outline" size={20} color="#d97706" />
            <View className="flex-1 ml-3">
              <Text className="text-yellow-800 font-medium mb-1">
                Важна информация
              </Text>
              <Text className="text-yellow-700 text-sm leading-5">
                София AI предоставя информация въз основа на публично достъпни 
                данни. За официални процедури и актуална информация, моля 
                свържете се директно със съответната общинска служба.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}