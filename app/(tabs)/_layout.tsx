import { Tabs } from "expo-router";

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
          title: "Live",
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Map",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />
    </Tabs>
  );
}
