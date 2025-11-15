import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import CustomDrawer from "./CustomDrawer";

// Screens
import EditProfileScreen from "./screens/EditProfileScreen";
import Home from "./screens/HomeScreen";
import Library from "./screens/LibraryScreen";
import Premium from "./screens/PremiumScreen";
import ProfileScreen from "./screens/ProfileScreen";
import Search from "./screens/SearchScreen";
import SettingsScreen from "./screens/SettingsScreen";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  const theme = useSelector((state: RootState) => state.theme);
  const isDark = theme.mode === "dark";

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? "#000" : "#fff",
          borderTopColor: isDark ? "#222" : "#ccc",
        },
        tabBarActiveTintColor: "#1DB954",
        tabBarInactiveTintColor: isDark ? "#aaa" : "#555",
        tabBarIcon: ({ color, size }) => {
          switch (route.name) {
            case "Home":
              return <Ionicons name="home" size={size} color={color} />;
            case "Search":
              return <Ionicons name="search" size={size} color={color} />;
            case "Your Library":
              return (
                <MaterialIcons name="library-music" size={size} color={color} />
              );
            case "Premium":
              return <FontAwesome5 name="spotify" size={size} color={color} />;
            default:
              return null;
          }
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Your Library" component={Library} />
      <Tab.Screen name="Premium" component={Premium} />
    </Tab.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    </Stack.Navigator>
  );
}

export default function MainContainer() {
  const theme = useSelector((state: RootState) => state.theme);
  const isDark = theme.mode === "dark";

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: isDark ? "#000" : "#fff" }}>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          drawerType: "slide",
          overlayColor: "transparent",
          drawerStyle: {
            backgroundColor: isDark ? "#000" : "#fff",
            width: 260,
          },
          headerShown: false,
        }}
        {...({
          sceneContainerStyle: {
            backgroundColor: isDark ? "#000" : "#fff",
          },
        } as any)}
      >
        <Drawer.Screen name="MainTabs" component={TabNavigator} />
        <Drawer.Screen name="SettingsScreen" component={SettingsScreen} />
        <Drawer.Screen name="Profile" component={ProfileStack} />
      </Drawer.Navigator>
    </GestureHandlerRootView>
  );
}

