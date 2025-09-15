import React from "react";
import { View, Text, ScrollView, Pressable, Switch } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";
import { useAppStore } from "../state/appStore";
import { useChatStore } from "../state/chatStore";

type SettingsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Settings"
>;

export default function SettingsScreen() {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { darkMode, notifications, toggleDarkMode, toggleNotifications } = useAppStore();
  const { clearMessages } = useChatStore();

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    showSwitch = false, 
    switchValue = false,
    onSwitchChange 
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
  }) => (
    <Pressable
      className="bg-white rounded-xl p-4 flex-row items-center justify-between mb-3 active:bg-gray-50"
      onPress={onPress}
    >
      <View className="flex-row items-center flex-1">
        <View className="bg-gray-100 rounded-full p-2 mr-3">
          <Ionicons name={icon as any} size={20} color="#6b7280" />
        </View>
        <View className="flex-1">
          <Text className="text-gray-900 font-medium text-base">{title}</Text>
          {subtitle && (
            <Text className="text-gray-500 text-sm mt-1">{subtitle}</Text>
          )}
        </View>
      </View>
      {showSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: "#e5e7eb", true: "#3b82f6" }}
          thumbColor={switchValue ? "#ffffff" : "#ffffff"}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
      )}
    </Pressable>
  );

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      automaticallyAdjustContentInsets={true}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View className="px-6 py-8">
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">Настройки</Text>
          <Text className="text-gray-600">Персонализирайте вашето приложение</Text>
        </View>

        <View className="mb-8">
          <Text className="text-gray-500 font-medium text-sm uppercase tracking-wide mb-3">
            Предпочитания
          </Text>
          
          <SettingItem
            icon="moon-outline"
            title="Тъмен режим"
            subtitle="Превключване между светла и тъмна тема"
            showSwitch={true}
            switchValue={darkMode}
            onSwitchChange={toggleDarkMode}
          />
          
          <SettingItem
            icon="notifications-outline"
            title="Известия"
            subtitle="Получавайте известия от приложението"
            showSwitch={true}
            switchValue={notifications}
            onSwitchChange={toggleNotifications}
          />
        </View>

        <View className="mb-8">
          <Text className="text-gray-500 font-medium text-sm uppercase tracking-wide mb-3">
            Данни
          </Text>
          
          <SettingItem
            icon="trash-outline"
            title="Изчисти чата"
            subtitle="Премахни всички съобщения"
            onPress={() => {
              clearMessages();
            }}
          />
        </View>

        <View className="mb-8">
          <Text className="text-gray-500 font-medium text-sm uppercase tracking-wide mb-3">
            За приложението
          </Text>
          
          <SettingItem
            icon="information-circle-outline"
            title="Версия"
            subtitle="1.0.0"
            onPress={() => navigation.navigate("About")}
          />
          
          <SettingItem
            icon="help-circle-outline"
            title="Помощ и поддръжка"
            subtitle="Получете помощ за използването на приложението"
            onPress={() => navigation.navigate("About")}
          />
        </View>

        <Pressable
          className="bg-blue-50 rounded-xl p-4 flex-row items-center justify-center border border-blue-200 active:bg-blue-100"
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-outline" size={20} color="#2563eb" />
          <Text className="text-blue-600 font-semibold text-base ml-2">
            Назад към чата
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}