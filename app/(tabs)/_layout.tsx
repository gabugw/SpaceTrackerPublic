import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0b1210", borderTopWidth: 0 },
        tabBarActiveTintColor: "#bfff00",
        tabBarInactiveTintColor: "#9aa3a0",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Feed",
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Map",
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Profile",
        }}
      />
    </Tabs>
  );
}

// TODO: Create styles your layout here
const styles = StyleSheet.create({});
