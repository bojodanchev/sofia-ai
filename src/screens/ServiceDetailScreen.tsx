import React from "react";
import { View, Text, ScrollView, Pressable, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRoute, RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";
import { getServiceById } from "../data/serviceCategories";

type ServiceDetailRouteProp = RouteProp<RootStackParamList, "ServiceDetail">;

const InfoSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View className="mb-6">
    <Text className="text-lg font-bold text-gray-900 mb-3">
      {title}
    </Text>
    {children}
  </View>
);

const InfoItem = ({ icon, label, value, onPress }: {
  icon: string;
  label: string;
  value: string;
  onPress?: () => void;
}) => (
  <Pressable
    className={`flex-row items-center p-3 bg-gray-50 rounded-lg mb-2 ${onPress ? "active:bg-gray-100" : ""}`}
    onPress={onPress}
    disabled={!onPress}
  >
    <Ionicons name={icon as any} size={20} color="#6b7280" />
    <View className="ml-3 flex-1">
      <Text className="text-gray-600 text-sm">{label}</Text>
      <Text className={`text-gray-900 font-medium ${onPress ? "text-blue-600" : ""}`}>
        {value}
      </Text>
    </View>
    {onPress && (
      <Ionicons name="chevron-forward" size={16} color="#9ca3af" />
    )}
  </Pressable>
);

const RequirementItem = ({ requirement }: { requirement: string }) => (
  <View className="flex-row items-start mb-2">
    <View className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3" />
    <Text className="text-gray-700 flex-1">{requirement}</Text>
  </View>
);

export default function ServiceDetailScreen() {
  const insets = useSafeAreaInsets();
  const route = useRoute<ServiceDetailRouteProp>();
  const { serviceId } = route.params;
  
  const service = getServiceById(serviceId);

  if (!service) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
        <Text className="text-xl font-bold text-gray-900 mt-4 mb-2">
          Услугата не е намерена
        </Text>
        <Text className="text-gray-600 text-center px-6">
          Съжаляваме, но тази услуга не съществува или е била премахната.
        </Text>
      </View>
    );
  }

  const handleCall = (phone: string) => {
    const cleanPhone = phone.replace(/[^0-9+]/g, "");
    Linking.openURL(`tel:${cleanPhone}`);
  };

  const handleWebsite = (website: string) => {
    Linking.openURL(website);
  };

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
        return "Общинска услуга";
      case "government":
        return "Държавна услуга";
      case "private":
        return "Частна услуга";
      default:
        return "Неизвестен тип";
    }
  };

  return (
    <ScrollView 
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="bg-blue-600 px-6 pb-6" style={{ paddingTop: insets.top + 60 }}>
        <Text className="text-white text-2xl font-bold mb-2">
          {service.name}
        </Text>
        <Text className="text-blue-100 text-base mb-4">
          {service.description}
        </Text>
        <View 
          className="self-start px-3 py-1 rounded-full"
          style={{ backgroundColor: getProviderTypeColor() + "30" }}
        >
          <Text 
            className="text-sm font-medium"
            style={{ color: getProviderTypeColor() }}
          >
            {getProviderTypeLabel()}
          </Text>
        </View>
      </View>

      <View className="px-6 py-6">
        {/* Quick Info */}
        <InfoSection title="Основна информация">
          <View className="bg-gray-50 rounded-xl p-4">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-600">Доставчик</Text>
              <Text className="text-gray-900 font-medium">{service.provider}</Text>
            </View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-600">Такса</Text>
              <Text className="text-gray-900 font-medium">{service.fees || "Не е указана"}</Text>
            </View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-600">Време за обработка</Text>
              <Text className="text-gray-900 font-medium">{service.processingTime || "Не е указано"}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-gray-600">Онлайн достъпна</Text>
              <View className="flex-row items-center">
                <Ionicons 
                  name={service.onlineAvailable ? "checkmark-circle" : "close-circle"} 
                  size={16} 
                  color={service.onlineAvailable ? "#059669" : "#ef4444"} 
                />
                <Text 
                  className={`ml-1 font-medium ${service.onlineAvailable ? "text-green-600" : "text-red-600"}`}
                >
                  {service.onlineAvailable ? "Да" : "Не"}
                </Text>
              </View>
            </View>
          </View>
        </InfoSection>

        {/* Requirements */}
        {service.requirements && service.requirements.length > 0 && (
          <InfoSection title="Необходими документи">
            <View className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              {service.requirements.map((requirement, index) => (
                <RequirementItem key={index} requirement={requirement} />
              ))}
            </View>
          </InfoSection>
        )}

        {/* Contact Information */}
        {service.contactInfo && (
          <InfoSection title="Контактна информация">
            {service.contactInfo.phone && (
              <InfoItem
                icon="call-outline"
                label="Телефон"
                value={service.contactInfo.phone}
                onPress={() => handleCall(service.contactInfo!.phone!)}
              />
            )}
            {service.contactInfo.email && (
              <InfoItem
                icon="mail-outline"
                label="Имейл"
                value={service.contactInfo.email}
                onPress={() => Linking.openURL(`mailto:${service.contactInfo!.email}`)}
              />
            )}
            {service.contactInfo.address && (
              <InfoItem
                icon="location-outline"
                label="Адрес"
                value={service.contactInfo.address}
              />
            )}
            {service.contactInfo.workingHours && (
              <InfoItem
                icon="time-outline"
                label="Работно време"
                value={service.contactInfo.workingHours}
              />
            )}
            {service.contactInfo.website && (
              <InfoItem
                icon="globe-outline"
                label="Уебсайт"
                value={service.contactInfo.website}
                onPress={() => handleWebsite(service.contactInfo!.website!)}
              />
            )}
          </InfoSection>
        )}

        {/* Action Buttons */}
        <View className="space-y-3 mt-8">
          {service.onlineAvailable && (
            <Pressable className="bg-blue-600 rounded-xl p-4 flex-row items-center justify-center active:bg-blue-700">
              <Ionicons name="globe-outline" size={20} color="white" />
              <Text className="text-white font-semibold text-base ml-2">
                Подай заявление онлайн
              </Text>
            </Pressable>
          )}
          
          <Pressable className="bg-green-600 rounded-xl p-4 flex-row items-center justify-center active:bg-green-700">
            <Ionicons name="chatbubbles-outline" size={20} color="white" />
            <Text className="text-white font-semibold text-base ml-2">
              Попитай София AI
            </Text>
          </Pressable>

          {service.contactInfo?.phone && (
            <Pressable 
              className="bg-gray-100 rounded-xl p-4 flex-row items-center justify-center active:bg-gray-200"
              onPress={() => handleCall(service.contactInfo!.phone!)}
            >
              <Ionicons name="call-outline" size={20} color="#374151" />
              <Text className="text-gray-700 font-semibold text-base ml-2">
                Обади се
              </Text>
            </Pressable>
          )}
        </View>

        {/* Additional Info */}
        <View className="bg-yellow-50 rounded-xl p-4 border border-yellow-200 mt-6">
          <View className="flex-row items-start">
            <Ionicons name="information-circle-outline" size={20} color="#f59e0b" />
            <View className="flex-1 ml-3">
              <Text className="text-yellow-800 font-medium mb-1">
                Важна информация
              </Text>
              <Text className="text-yellow-700 text-sm leading-5">
                Преди да посетите офиса, препоръчваме да се свържете по телефона 
                за актуална информация относно работното време и необходимите документи.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}