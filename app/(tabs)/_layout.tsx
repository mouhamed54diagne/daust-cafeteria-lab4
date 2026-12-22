import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#1a5276",
        tabBarInactiveTintColor: "#7f8c8d",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>🏠</Text>,
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: "Menu",
          headerShown: false,
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>🍽️</Text>,
        }}
      />
      <Tabs.Screen
        name="hours"
        options={{
          title: "Hours",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>🕒</Text>,
        }}
      />
    </Tabs>
  );
}
