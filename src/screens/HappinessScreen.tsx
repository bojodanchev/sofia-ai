import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  category: "culture" | "sport" | "environment" | "community";
  image?: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  progress?: number;
}

interface Survey {
  id: string;
  title: string;
  description: string;
  estimatedTime: number;
  completed: boolean;
}

// Mock data
const mockEvents: CommunityEvent[] = [
  {
    id: "1",
    title: "Ден на София - 17 септември",
    description: "Празнуваме рождения ден на нашия град с концерти и изложби",
    date: new Date("2024-09-17"),
    location: "Центъра на София",
    category: "culture",
  },
  {
    id: "2",
    title: "Маратон София",
    description: "Годишният маратон през улиците на София",
    date: new Date("2024-10-15"),
    location: "НДК - Борисова градина",
    category: "sport",
  },
  {
    id: "3",
    title: "Засаждане на дървета",
    description: "Доброволческа акция за озеленяване на града",
    date: new Date("2024-04-22"),
    location: "Южен парк",
    category: "environment",
  },
];

const mockAchievements: Achievement[] = [
  {
    id: "1",
    title: "Нови зелени площи",
    description: "Създадени 15 нови парка през 2024",
    icon: "leaf",
    color: "#059669",
    progress: 75,
  },
  {
    id: "2",
    title: "Цифровизация",
    description: "85% от услугите вече са достъпни онлайн",
    icon: "phone-portrait",
    color: "#2563eb",
    progress: 85,
  },
  {
    id: "3",
    title: "Обществен транспорт",
    description: "Нови 50 електрически автобуса",
    icon: "bus",
    color: "#10b981",
    progress: 100,
  },
];

const mockSurveys: Survey[] = [
  {
    id: "1",
    title: "Качество на градския транспорт",
    description: "Помогнете ни да подобрим обществения транспорт",
    estimatedTime: 5,
    completed: false,
  },
  {
    id: "2",
    title: "Зелени площи в София",
    description: "Вашето мнение за парковете и градините",
    estimatedTime: 3,
    completed: true,
  },
];

const EventCard = ({ event }: { event: CommunityEvent }) => {
  const getCategoryConfig = () => {
    switch (event.category) {
      case "culture":
        return { color: "#ec4899", icon: "library" };
      case "sport":
        return { color: "#f97316", icon: "fitness" };
      case "environment":
        return { color: "#059669", icon: "leaf" };
      case "community":
        return { color: "#8b5cf6", icon: "people" };
      default:
        return { color: "#6b7280", icon: "calendar" };
    }
  };

  const config = getCategoryConfig();

  return (
    <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-1">
          <Text className="text-gray-900 font-semibold text-base mb-1">
            {event.title}
          </Text>
          <Text className="text-gray-600 text-sm mb-2">
            {event.description}
          </Text>
        </View>
        <View 
          className="w-10 h-10 rounded-full items-center justify-center ml-3"
          style={{ backgroundColor: config.color + "20" }}
        >
          <Ionicons name={config.icon as any} size={20} color={config.color} />
        </View>
      </View>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Ionicons name="calendar-outline" size={16} color="#6b7280" />
          <Text className="text-gray-500 text-sm ml-1">
            {event.date.toLocaleDateString("bg-BG")}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="location-outline" size={16} color="#6b7280" />
          <Text className="text-gray-500 text-sm ml-1">
            {event.location}
          </Text>
        </View>
      </View>
    </View>
  );
};

const AchievementCard = ({ achievement }: { achievement: Achievement }) => (
  <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
    <View className="flex-row items-center mb-3">
      <View 
        className="w-12 h-12 rounded-xl items-center justify-center mr-3"
        style={{ backgroundColor: achievement.color + "20" }}
      >
        <Ionicons name={achievement.icon as any} size={24} color={achievement.color} />
      </View>
      <View className="flex-1">
        <Text className="text-gray-900 font-semibold text-base">
          {achievement.title}
        </Text>
        <Text className="text-gray-600 text-sm">
          {achievement.description}
        </Text>
      </View>
    </View>
    {achievement.progress !== undefined && (
      <View>
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-gray-500 text-sm">Прогрес</Text>
          <Text className="text-gray-700 font-medium text-sm">
            {achievement.progress}%
          </Text>
        </View>
        <View className="bg-gray-200 rounded-full h-2">
          <View 
            className="h-2 rounded-full"
            style={{ 
              width: `${achievement.progress}%`,
              backgroundColor: achievement.color 
            }}
          />
        </View>
      </View>
    )}
  </View>
);

const SurveyCard = ({ survey }: { survey: Survey }) => (
  <View className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4 ${survey.completed ? "opacity-60" : ""}`}>
    <View className="flex-row items-center justify-between mb-3">
      <View className="flex-1">
        <Text className="text-gray-900 font-semibold text-base mb-1">
          {survey.title}
        </Text>
        <Text className="text-gray-600 text-sm mb-2">
          {survey.description}
        </Text>
        <Text className="text-gray-500 text-xs">
          Време: ~{survey.estimatedTime} минути
        </Text>
      </View>
      {survey.completed ? (
        <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center">
          <Ionicons name="checkmark" size={20} color="#059669" />
        </View>
      ) : (
        <Pressable className="bg-blue-500 rounded-full px-4 py-2">
          <Text className="text-white font-medium text-sm">
            Участвай
          </Text>
        </Pressable>
      )}
    </View>
  </View>
);

export default function HappinessScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"events" | "achievements" | "surveys">("events");

  const renderTabContent = () => {
    switch (activeTab) {
      case "events":
        return (
          <View>
            <Text className="text-xl font-bold text-gray-900 mb-4">
              Предстоящи събития
            </Text>
            {mockEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </View>
        );
      case "achievements":
        return (
          <View>
            <Text className="text-xl font-bold text-gray-900 mb-4">
              Постижения на София
            </Text>
            {mockAchievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </View>
        );
      case "surveys":
        return (
          <View>
            <Text className="text-xl font-bold text-gray-900 mb-4">
              Вашето мнение е важно
            </Text>
            {mockSurveys.map((survey) => (
              <SurveyCard key={survey.id} survey={survey} />
            ))}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <ScrollView 
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View 
        className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 pb-6"
        style={{ paddingTop: insets.top + 20 }}
      >
        <Text className="text-white text-2xl font-bold mb-2">
          Щастие в София
        </Text>
        <Text className="text-pink-100 text-base">
          Заедно правим града ни по-добро място за живот
        </Text>
      </View>

      {/* Happiness Score */}
      <View className="px-6 py-6">
        <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <View className="items-center">
            <View className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-3xl font-bold">8.2</Text>
            </View>
            <Text className="text-gray-900 font-bold text-xl mb-2">
              Индекс на щастие
            </Text>
            <Text className="text-gray-600 text-center text-sm">
              Средната оценка на гражданите за качеството на живот в София
            </Text>
          </View>
        </View>

        {/* Tab Navigation */}
        <View className="flex-row bg-white rounded-xl p-1 shadow-sm border border-gray-100 mb-6">
          <Pressable
            className={`flex-1 py-3 px-4 rounded-lg ${activeTab === "events" ? "bg-blue-500" : ""}`}
            onPress={() => setActiveTab("events")}
          >
            <Text className={`text-center font-medium ${activeTab === "events" ? "text-white" : "text-gray-600"}`}>
              События
            </Text>
          </Pressable>
          <Pressable
            className={`flex-1 py-3 px-4 rounded-lg ${activeTab === "achievements" ? "bg-blue-500" : ""}`}
            onPress={() => setActiveTab("achievements")}
          >
            <Text className={`text-center font-medium ${activeTab === "achievements" ? "text-white" : "text-gray-600"}`}>
              Постижения
            </Text>
          </Pressable>
          <Pressable
            className={`flex-1 py-3 px-4 rounded-lg ${activeTab === "surveys" ? "bg-blue-500" : ""}`}
            onPress={() => setActiveTab("surveys")}
          >
            <Text className={`text-center font-medium ${activeTab === "surveys" ? "text-white" : "text-gray-600"}`}>
              Анкети
            </Text>
          </Pressable>
        </View>

        {/* Tab Content */}
        {renderTabContent()}
      </View>
    </ScrollView>
  );
}