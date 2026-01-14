import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Routes } from "./types";

import HomeScreen from "../screens/home/HomeScreen";
import WardrobeListScreen from "../screens/wardrobe/WardrobeListScreen";
import OutfitsListScreen from "../screens/outfits/OutfitsListScreen";
import CalendarMonthScreen from "../screens/calendar/CalendarMonthScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={Routes.Home}>
        <Stack.Screen name={Routes.Home} component={HomeScreen} options={{ title: "Fit Check" }} />
        <Stack.Screen name={Routes.WardrobeList} component={WardrobeListScreen} options={{ title: "Dolabım" }} />
        <Stack.Screen name={Routes.OutfitsList} component={OutfitsListScreen} options={{ title: "Kombinler" }} />
        <Stack.Screen name={Routes.CalendarMonth} component={CalendarMonthScreen} options={{ title: "Takvim" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
