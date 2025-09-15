import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabNavigator from "./BottomTabNavigator";
import SettingsScreen from "../screens/SettingsScreen";
import AboutScreen from "../screens/AboutScreen";
import ServiceDetailScreen from "../screens/ServiceDetailScreen";
import CategoryServicesScreen from "../screens/CategoryServicesScreen";

export type RootStackParamList = {
  MainTabs: undefined;
  Settings: undefined;
  About: undefined;
  ServiceDetail: { serviceId: string };
  CategoryServices: { categoryId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerShown: true,
          title: "Настройки",
          headerStyle: {
            backgroundColor: "#2563eb",
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: "600",
          },
        }}
      />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerShown: true,
          title: "За София AI",
          headerStyle: {
            backgroundColor: "#2563eb",
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: "600",
          },
        }}
      />
      <Stack.Screen
        name="ServiceDetail"
        component={ServiceDetailScreen}
        options={{
          headerShown: true,
          title: "Детайли за услугата",
          headerStyle: {
            backgroundColor: "#2563eb",
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: "600",
          },
        }}
      />
      <Stack.Screen
        name="CategoryServices"
        component={CategoryServicesScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}