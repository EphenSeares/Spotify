import * as React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Ionicons from "react-native-vector-icons/Ionicons";

// Screens
import HomeScreen from "./screens/HomeScreen";
import SearchScreen from "./screens/SearchScreen";     // ✅ new
import PlaylistScreen from "./screens/PlaylistScreen";
import PremiumScreen from "./screens/PremiumScreen";   // ✅ new
import CustomDrawer from "./CustomDrawer";

// Names
const homeName = "Home";
const searchName = "Search";
const playlistName = "Playlist";
const premiumName = "Premium";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName={homeName}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === homeName) {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === searchName) {
            iconName = focused ? "search" : "search-outline";
          } else if (route.name === playlistName) {
            iconName = focused ? "musical-notes" : "musical-notes-outline";
          } else if (route.name === premiumName) {
            iconName = focused ? "star" : "star-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "grey",
        tabBarStyle: { padding: 10, height: 70, backgroundColor: "#000" },
        tabBarLabelStyle: { paddingBottom: 5, fontSize: 12 },
      })}
    >
      <Tab.Screen name={homeName} component={HomeScreen} />
      <Tab.Screen name={searchName} component={SearchScreen} />
      <Tab.Screen name={playlistName} component={PlaylistScreen} />
      <Tab.Screen name={premiumName} component={PremiumScreen} />
    </Tab.Navigator>
  );
}

export default function MainContainer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: "#000", width: 260 },
        drawerPosition: "left",   // 👈 put drawer on the right
        swipeEnabled: true,        // 👈 enable gestures
        swipeEdgeWidth: 40,        // 👈 how far from right edge you need to swipe
        drawerType: "slide",       // 👈 makes it smooth
      }}
    >
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
      <Drawer.Screen name={playlistName} component={PlaylistScreen} />
      <Drawer.Screen name={premiumName} component={PremiumScreen} />
      <Drawer.Screen name={searchName} component={SearchScreen} />
    </Drawer.Navigator>
  );
}
