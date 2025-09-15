import React, { useState } from "react";
import { View, Text, TextInput, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";
import { serviceCategories, getServicesByCategory } from "../data/serviceCategories";
import { CityService } from "../types/services";
import ServiceCard from "../components/ServiceCard";

type CategoryServicesRouteProp = RouteProp<RootStackParamList, "CategoryServices">;
type CategoryServicesNavigationProp = NativeStackNavigationProp<RootStackParamList, "CategoryServices">;

export default function CategoryServicesScreen() {
  const insets = useSafeAreaInsets();
  const route = useRoute<CategoryServicesRouteProp>();
  const navigation = useNavigation<CategoryServicesNavigationProp>();
  const { categoryId } = route.params;
  
  const [searchQuery, setSearchQuery] = useState("");
  
  const category = serviceCategories.find(cat => cat.id === categoryId);
  const allServices = getServicesByCategory(categoryId);
  
  // Filter services based on search query
  const filteredServices = allServices.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleServicePress = (service: CityService) => {
    navigation.navigate("ServiceDetail", { serviceId: service.id });
  };

  const renderService = ({ item }: { item: CityService }) => (
    <ServiceCard 
      service={item} 
      onPress={() => handleServicePress(item)}
    />
  );

  if (!category) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
        <Text className="text-xl font-bold text-gray-900 mt-4 mb-2">
          Категорията не е намерена
        </Text>
        <Text className="text-gray-600 text-center px-6">
          Съжаляваме, но тази категория не съществува или е била премахната.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View 
        className="bg-blue-600 px-6 pb-6"
        style={{ paddingTop: insets.top + 60 }}
      >
        <View className="flex-row items-center mb-4">
          <View 
            className="w-16 h-16 rounded-2xl items-center justify-center mr-4"
            style={{ backgroundColor: category.color + "30" }}
          >
            <Ionicons 
              name={category.icon as any} 
              size={32} 
              color={category.color} 
            />
          </View>
          <View className="flex-1">
            <Text className="text-white text-2xl font-bold mb-1">
              {category.name}
            </Text>
            <Text className="text-blue-100 text-base">
              {category.description}
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View className="bg-white rounded-xl flex-row items-center px-4 py-3">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-3 text-base text-gray-900"
            placeholder="Търсете в тази категория..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Ionicons 
              name="close-circle" 
              size={20} 
              color="#9ca3af" 
              onPress={() => setSearchQuery("")}
            />
          )}
        </View>
      </View>

      {/* Services List */}
      <View className="flex-1 px-6 py-6">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-lg font-bold text-gray-900">
            {searchQuery ? "Резултати от търсенето" : "Всички услуги"}
          </Text>
          <Text className="text-sm text-gray-500">
            {filteredServices.length} {filteredServices.length === 1 ? "услуга" : "услуги"}
          </Text>
        </View>

        {filteredServices.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Ionicons 
              name={searchQuery ? "search-outline" : "document-outline"} 
              size={64} 
              color="#9ca3af" 
            />
            <Text className="text-xl font-bold text-gray-900 mt-4 mb-2">
              {searchQuery ? "Няма резултати" : "Няма налични услуги"}
            </Text>
            <Text className="text-gray-600 text-center px-6">
              {searchQuery 
                ? "Опитайте с различни ключови думи или проверете правописа."
                : "В момента няма налични услуги в тази категория."
              }
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredServices}
            renderItem={renderService}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </View>
  );
}