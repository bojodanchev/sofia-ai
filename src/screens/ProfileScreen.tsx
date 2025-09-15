import React from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";
import { useAppStore } from "../state/appStore";
import { useChatStore } from "../state/chatStore";

type ProfileScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "MainTabs"
>;

interface ProfileMenuItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  color: string;
  onPress: () => void;
  showChevron?: boolean;
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { darkMode, notifications, toggleDarkMode, toggleNotifications } = useAppStore();
  const { clearMessages } = useChatStore();

  const handleClearChat = () => {
    Alert.alert(
      "Изчистване на чата",
      "Сигурни ли сте, че искате да изчистите всички съобщения от София AI?",
      [
        { text: "Отказ", style: "cancel" },
        {
          text: "Изчисти",
          style: "destructive",
          onPress: () => clearMessages(),
        },
      ]
    );
  };

  const profileMenuItems: ProfileMenuItem[] = [
    {
      id: "personal-info",
      title: "Лична информация",
      subtitle: "Управление на профила",
      icon: "person-outline",
      color: "#2563eb",
      onPress: () => {},
      showChevron: true,
    },
    {
      id: "applications",
      title: "Моите заявления",
      subtitle: "История на заявленията",
      icon: "document-text-outline",
      color: "#059669",
      onPress: () => {},
      showChevron: true,
    },
    {
      id: "documents",
      title: "Документи",
      subtitle: "Съхранени документи",
      icon: "folder-outline",
      color: "#f59e0b",
      onPress: () => {},
      showChevron: true,
    },
    {
      id: "payments",
      title: "Плащания",
      subtitle: "История на плащанията",
      icon: "card-outline",
      color: "#ef4444",
      onPress: () => {},
      showChevron: true,
    },
  ];

  const settingsMenuItems: ProfileMenuItem[] = [
    {
      id: "notifications",
      title: "Известия",
      subtitle: notifications ? "Включени" : "Изключени",
      icon: "notifications-outline",
      color: "#8b5cf6",
      onPress: toggleNotifications,
      showChevron: false,
    },
    {
      id: "dark-mode",
      title: "Тъмен режим",
      subtitle: darkMode ? "Включен" : "Изключен",
      icon: "moon-outline",
      color: "#6b7280",
      onPress: toggleDarkMode,
      showChevron: false,
    },
    {
      id: "language",
      title: "Език",
      subtitle: "Български",
      icon: "language-outline",
      color: "#10b981",
      onPress: () => {},
      showChevron: true,
    },
    {
      id: "clear-chat",
      title: "Изчисти чата",
      subtitle: "Премахни всички съобщения",
      icon: "trash-outline",
      color: "#ef4444",
      onPress: handleClearChat,
      showChevron: false,
    },
  ];

  const supportMenuItems: ProfileMenuItem[] = [
    {
      id: "help",
      title: "Помощ и поддръжка",
      subtitle: "Често задавани въпроси",
      icon: "help-circle-outline",
      color: "#06b6d4",
      onPress: () => {},
      showChevron: true,
    },
    {
      id: "about",
      title: "За приложението",
      subtitle: "Версия и информация",
      icon: "information-circle-outline",
      color: "#8b5cf6",
      onPress: () => navigation.navigate("About"),
      showChevron: true,
    },
    {
      id: "feedback",
      title: "Обратна връзка",
      subtitle: "Споделете мнението си",
      icon: "chatbubble-outline",
      color: "#f97316",
      onPress: () => {},
      showChevron: true,
    },
  ];

  const MenuSection = ({ title, items }: { title: string; items: ProfileMenuItem[] }) => (
    <View className="mb-8">
      <Text className="text-lg font-bold text-gray-900 mb-4 px-6">
        {title}
      </Text>
      <View className="bg-white mx-6 rounded-xl shadow-sm border border-gray-100">
        {items.map((item, index) => (
          <Pressable
            key={item.id}
            className={`flex-row items-center p-4 active:bg-gray-50 ${
              index !== items.length - 1 ? "border-b border-gray-100" : ""
            } ${index === 0 ? "rounded-t-xl" : ""} ${
              index === items.length - 1 ? "rounded-b-xl" : ""
            }`}
            onPress={item.onPress}
          >
            <View 
              className="w-10 h-10 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: item.color + "20" }}
            >
              <Ionicons name={item.icon as any} size={20} color={item.color} />
            </View>
            <View className="flex-1">
              <Text className="text-gray-900 font-medium text-base">
                {item.title}
              </Text>
              {item.subtitle && (
                <Text className="text-gray-500 text-sm mt-1">
                  {item.subtitle}
                </Text>
              )}
            </View>
            {item.showChevron && (
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView 
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View 
        className="bg-blue-600 px-6 pb-8"
        style={{ paddingTop: insets.top + 20 }}
      >
        <View className="items-center">
          <View className="w-20 h-20 bg-white rounded-full items-center justify-center mb-4">
            <Ionicons name="person" size={40} color="#2563eb" />
          </View>
          <Text className="text-white text-xl font-bold mb-1">
            Потребител
          </Text>
          <Text className="text-blue-100 text-base">
            Гражданин на София
          </Text>
        </View>
      </View>

      <View className="py-6">
        {/* Quick Stats */}
        <View className="px-6 mb-8">
          <View className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Статистика
            </Text>
            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-2xl font-bold text-blue-600 mb-1">
                  5
                </Text>
                <Text className="text-gray-600 text-sm text-center">
                  Заявления
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-green-600 mb-1">
                  12
                </Text>
                <Text className="text-gray-600 text-sm text-center">
                  Документи
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-purple-600 mb-1">
                  3
                </Text>
                <Text className="text-gray-600 text-sm text-center">
                  Анкети
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        <MenuSection title="Моят профил" items={profileMenuItems} />
        <MenuSection title="Настройки" items={settingsMenuItems} />
        <MenuSection title="Поддръжка" items={supportMenuItems} />

        {/* Emergency Contact */}
        <View className="px-6 mb-8">
          <View className="bg-red-50 rounded-xl p-4 border border-red-200">
            <View className="flex-row items-center mb-2">
              <Ionicons name="warning" size={20} color="#dc2626" />
              <Text className="text-red-800 font-semibold ml-2">
                Спешни случаи
              </Text>
            </View>
            <Text className="text-red-700 text-sm mb-3">
              За спешни случаи винаги се обръщайте към:
            </Text>
            <Pressable className="bg-red-600 rounded-lg py-3 items-center">
              <Text className="text-white font-bold text-lg">
                Обади се на 112
              </Text>
            </Pressable>
          </View>
        </View>

        {/* App Version */}
        <View className="px-6 pb-8">
          <Text className="text-center text-gray-500 text-sm">
            София AI v1.0.0
          </Text>
          <Text className="text-center text-gray-400 text-xs mt-1">
            © 2024 Столична община София
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}