import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SpotifyLogin from "./spotify/SpotifyLogin";
import SpotifySignup from "./spotify/SpotifySignup";
import MainContainer from "./spotify/MainContainer";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SpotifyLogin" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SpotifyLogin" component={SpotifyLogin} />
        <Stack.Screen name="SpotifySignup" component={SpotifySignup} />
        <Stack.Screen name="MainApp" component={MainContainer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


/*

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import SpotifyLogin from "./spotify/SpotifyLogin";
import SpotifySignup from "./spotify/SpotifySignup";
import CustomDrawer from "./spotify/CustomDrawer";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Drawer Screens (now empty or you can add new ones later)
function DrawerScreens() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: "#000", width: 260 },
      }}
    >

    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SpotifyLogin"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="SpotifyLogin" component={SpotifyLogin} />
        <Stack.Screen name="SpotifySignup" component={SpotifySignup} />
        <Stack.Screen name="MainApp" component={DrawerScreens} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


*/