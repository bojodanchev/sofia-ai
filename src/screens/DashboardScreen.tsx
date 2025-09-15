import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { UserApplication, Notification, WeatherInfo, TransportUpdate } from "../types/services";

// Mock data - in production this would come from APIs
const mockApplications: UserApplication[] = [
  {
    id: "1",
    serviceId: "birth-certificate",
    serviceName: "Удостоверение за раждане",
    status: "completed",
    submittedDate: new Date("2024-01-15"),
    completedDate: new Date("2024-01-15"),
  },
  {
    id: "2",
    serviceId: "parking-permit",
    serviceName: "Разрешение за паркиране",
    status: "in_progress",
    submittedDate: new Date("2024-01-20"),
    expectedCompletionDate: new Date("2024-01-30"),
  },
];

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Заявката ви е одобрена",
    message: "Разрешението за паркиране е готово за получаване",
    type: "success",
    date: new Date("2024-01-22"),
    read: false,
  },
  {
    id: "2",
    title: "Нова услуга",
    message: "Вече можете да подавате заявления онлайн",
    type: "info",
    date: new Date("2024-01-21"),
    read: true,
  },
];

const mockWeather: WeatherInfo = {
  temperature: 12,
  condition: "Облачно",
  humidity: 65,
  windSpeed: 15,
  icon: "cloud",
};

const mockTransportUpdates: TransportUpdate[] = [
  {
    id: "1",
    line: "М2",
    type: "metro",
    message: "Забавяне от 5 минути поради технически проблем",
    severity: "warning",
    startTime: new Date(),
  },
];

const StatusBadge = ({ status }: { status: UserApplication["status"] }) => {
  const getStatusConfig = () => {
    switch (status) {
      case "completed":
        return { color: "bg-green-100 text-green-800", text: "Завършено" };
      case "in_progress":
        return { color: "bg-blue-100 text-blue-800", text: "В процес" };
      case "pending":
        return { color: "bg-yellow-100 text-yellow-800", text: "Чакащо" };
      case "rejected":
        return { color: "bg-red-100 text-red-800", text: "Отхвърлено" };
      default:
        return { color: "bg-gray-100 text-gray-800", text: "Неизвестно" };
    }
  };

  const config = getStatusConfig();
  return (
    <View className={`px-2 py-1 rounded-full ${config.color}`}>
      <Text className={`text-xs font-medium ${config.color}`}>
        {config.text}
      </Text>
    </View>
  );
};

const ApplicationCard = ({ application }: { application: UserApplication }) => (
  <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3">
    <View className="flex-row items-center justify-between mb-2">
      <Text className="text-gray-900 font-semibold text-base flex-1">
        {application.serviceName}
      </Text>
      <StatusBadge status={application.status} />
    </View>
    <Text className="text-gray-500 text-sm mb-2">
      Подадено: {application.submittedDate.toLocaleDateString("bg-BG")}
    </Text>
    {application.expectedCompletionDate && (
      <Text className="text-gray-500 text-sm">
        Очаквано завършване: {application.expectedCompletionDate.toLocaleDateString("bg-BG")}
      </Text>
    )}
  </View>
);

const NotificationCard = ({ notification }: { notification: Notification }) => (
  <View className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3 ${!notification.read ? "border-l-4 border-l-blue-500" : ""}`}>
    <View className="flex-row items-start justify-between mb-2">
      <Text className="text-gray-900 font-semibold text-base flex-1">
        {notification.title}
      </Text>
      {!notification.read && (
        <View className="w-2 h-2 bg-blue-500 rounded-full ml-2 mt-2" />
      )}
    </View>
    <Text className="text-gray-600 text-sm mb-2">
      {notification.message}
    </Text>
    <Text className="text-gray-400 text-xs">
      {notification.date.toLocaleDateString("bg-BG")}
    </Text>
  </View>
);

const WeatherCard = ({ weather }: { weather: WeatherInfo }) => (
  <View className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 shadow-sm">
    <View className="flex-row items-center justify-between">
      <View>
        <Text className="text-white text-2xl font-bold">
          {weather.temperature}°C
        </Text>
        <Text className="text-blue-100 text-base">
          {weather.condition}
        </Text>
      </View>
      <Ionicons name={weather.icon as any} size={48} color="white" />
    </View>
    <View className="flex-row items-center justify-between mt-3">
      <Text className="text-blue-100 text-sm">
        Влажност: {weather.humidity}%
      </Text>
      <Text className="text-blue-100 text-sm">
        Вятър: {weather.windSpeed} км/ч
      </Text>
    </View>
  </View>
);

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();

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
        <Text className="text-white text-2xl font-bold mb-2">
          Моето табло
        </Text>
        <Text className="text-blue-100 text-base">
          Преглед на вашите заявления и актуална информация
        </Text>
      </View>

      <View className="py-6">
        {/* Weather */}
        <View className="mb-8 px-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">
            Времето в София
          </Text>
          <WeatherCard weather={mockWeather} />
        </View>



        {/* Quick Stats */}
        <View className="mb-8 px-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">
            Бърз преглед
          </Text>
          <View className="flex-row space-x-4">
            <View className="flex-1 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <Text className="text-2xl font-bold text-blue-600 mb-1">
                {mockApplications.length}
              </Text>
              <Text className="text-gray-600 text-sm">
                Активни заявления
              </Text>
            </View>
            <View className="flex-1 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <Text className="text-2xl font-bold text-green-600 mb-1">
                {mockNotifications.filter(n => !n.read).length}
              </Text>
              <Text className="text-gray-600 text-sm">
                Нови известия
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Applications */}
        <View className="mb-8 px-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-gray-900">
              Моите заявления
            </Text>
            <Pressable>
              <Text className="text-blue-600 font-medium">
                Виж всички
              </Text>
            </Pressable>
          </View>
          {mockApplications.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))}
        </View>

        {/* Notifications */}
        <View className="mb-8 px-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-gray-900">
              Известия
            </Text>
            <Pressable>
              <Text className="text-blue-600 font-medium">
                Виж всички
              </Text>
            </Pressable>
          </View>
          {mockNotifications.slice(0, 3).map((notification) => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </View>

        {/* Transport Updates */}
        {mockTransportUpdates.length > 0 && (
          <View className="mb-8 px-6">
            <Text className="text-xl font-bold text-gray-900 mb-4">
              Транспортни обновления
            </Text>
            {mockTransportUpdates.map((update) => (
              <View key={update.id} className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="warning" size={20} color="#f59e0b" />
                  <Text className="text-yellow-800 font-semibold ml-2">
                    Линия {update.line}
                  </Text>
                </View>
                <Text className="text-yellow-700 text-sm">
                  {update.message}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Quick Actions */}
        <View className="px-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">
            Бързи действия
          </Text>
          <View className="space-y-3">
            <Pressable className="bg-white rounded-xl p-4 flex-row items-center shadow-sm border border-gray-100 active:bg-gray-50">
              <View className="w-12 h-12 bg-blue-100 rounded-xl items-center justify-center mr-3">
                <Ionicons name="document-text" size={24} color="#2563eb" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold text-base">
                  Ново заявление
                </Text>
                <Text className="text-gray-500 text-sm">
                  Подайте заявление за услуга
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </Pressable>

            <Pressable className="bg-white rounded-xl p-4 flex-row items-center shadow-sm border border-gray-100 active:bg-gray-50">
              <View className="w-12 h-12 bg-green-100 rounded-xl items-center justify-center mr-3">
                <Ionicons name="card" size={24} color="#059669" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold text-base">
                  Плащания
                </Text>
                <Text className="text-gray-500 text-sm">
                  Платете данъци и такси
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}