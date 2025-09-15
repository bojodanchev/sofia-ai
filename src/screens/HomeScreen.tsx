import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";
import { serviceCategories } from "../data/serviceCategories";
import { ServiceCategory } from "../types/services";

import QuickActionCard from "../components/QuickActionCard";
import HorizontalCategoryRow from "../components/HorizontalCategoryRow";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "MainTabs"
>;



export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [searchQuery, setSearchQuery] = useState("");

  // Category groupings for three thematic rows
  const essentialServices = serviceCategories.filter(cat => 
    ["documents", "transport", "taxes", "emergency"].includes(cat.id)
  );
  
  const communityServices = serviceCategories.filter(cat => 
    ["health", "social", "education", "environment"].includes(cat.id)
  );
  
  const developmentCulture = serviceCategories.filter(cat => 
    ["construction", "culture"].includes(cat.id)
  );

  const handleCategoryPress = (categoryId: string) => {
    navigation.navigate("CategoryServices", { categoryId });
  };

  const handleCategoryRowPress = (category: ServiceCategory) => {
    handleCategoryPress(category.id);
  };

  const handleEmergencyCall = (number: string) => {
    // TODO: Implement phone call functionality
    console.log("Call:", number);
  };



  return (
    <ScrollView 
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View 
        className="bg-blue-600 px-6 pb-6"
        style={{ paddingTop: insets.top + 20 }}
      >
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-white text-2xl font-bold">
              Добре дошли в София
            </Text>
            <Text className="text-blue-100 text-base">
              Вашите градски услуги на едно място
            </Text>
          </View>
          <Pressable
            className="w-10 h-10 bg-white/20 rounded-full items-center justify-center"
            onPress={() => navigation.navigate("Settings")}
          >
            <Ionicons name="settings-outline" size={20} color="white" />
          </Pressable>
        </View>

        {/* Search Bar */}
        <View className="bg-white rounded-xl flex-row items-center px-4 py-3">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-3 text-base text-gray-900"
            placeholder="Търсете услуги..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <View className="px-6 py-6">
        {/* Emergency Section */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-gray-900 mb-4">
            Спешни контакти
          </Text>
          <View className="space-y-3">
            <QuickActionCard
              icon="warning"
              title="Спешни случаи"
              subtitle="Полиция, пожарна, линейка"
              color="#dc2626"
              onPress={() => handleEmergencyCall("112")}
            />
            <QuickActionCard
              icon="call"
              title="Информационен център"
              subtitle="Общи въпроси и информация"
              color="#2563eb"
              onPress={() => handleEmergencyCall("029155155")}
            />
          </View>
        </View>

        {/* Service Categories */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-gray-900 mb-6 px-6">
            Категории услуги
          </Text>
          
          <HorizontalCategoryRow
            categories={essentialServices}
            title="Основни услуги"
            onCategoryPress={handleCategoryRowPress}
            selectedCategories={[]}
            showSelection={false}
          />
          
          <HorizontalCategoryRow
            categories={communityServices}
            title="Обществени услуги"
            onCategoryPress={handleCategoryRowPress}
            selectedCategories={[]}
            showSelection={false}
          />
          
          <HorizontalCategoryRow
            categories={developmentCulture}
            title="Развитие и култура"
            onCategoryPress={handleCategoryRowPress}
            selectedCategories={[]}
            showSelection={false}
          />
        </View>

        {/* Popular Services */}
        <View>
          <Text className="text-xl font-bold text-gray-900 mb-4">
            Популярни услуги
          </Text>
          <View className="space-y-3">
            <QuickActionCard
              icon="document-text"
              title="Удостоверение за раждане"
              subtitle="Издаване веднага"
              color="#3b82f6"
              onPress={() => {}}
            />
            <QuickActionCard
              icon="car"
              title="Разрешение за паркиране"
              subtitle="Синя зона - 240 лв./година"
              color="#10b981"
              onPress={() => {}}
            />
            <QuickActionCard
              icon="trash"
              title="График за отпадъци"
              subtitle="Проверете графика за вашия район"
              color="#059669"
              onPress={() => {}}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}