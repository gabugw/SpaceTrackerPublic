import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Feed",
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
