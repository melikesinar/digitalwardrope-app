import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Context Importları
import { OutfitProvider } from "./src/context/OutfitContext.js";
import { WardrobeProvider } from "./src/context/WardrobeContext";

// Giriş Ekranları
import LoginScreen from "./src/screens/login/LoginScreen"; 
import RegisterScreen from "./src/screens/login/RegisterScreen";
import ForgotPasswordScreen from "./src/screens/login/ForgotPasswordScreen";

// Ana Uygulama Ekranları
import HomeScreen from "./src/screens/home/HomeScreen";
import WardrobeListScreen from "./src/screens/wardrobe/WardrobeListScreen";
import OutfitsListScreen from "./src/screens/outfits/OutfitsListScreen";
import CalendarMonthScreen from "./src/screens/calendar/CalendarMonthScreen"; 
import WishListScreen from "./src/screens/wishlist/WishListScreen";
import BasicsScreen from "./src/screens/basics/BasicsScreen";
import CreateOutfitScreen from "./src/screens/outfits/CreateOutfitsScreen";
import OutfitDetailScreen from "./src/screens/outfits/OutfitDetailScreen";
import ProfileScreen from "./src/screens/profile/ProfileScreen";
import AccountScreen from "./src/screens/profile/AccountScreen";
import NotificationsScreen from "./src/screens/profile/NotificationsScreen";
import PrivacyScreen from "./src/screens/profile/PrivacyScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <WardrobeProvider>
        <OutfitProvider>
          <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
              <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="Wardrobe" component={WardrobeListScreen} />
              <Stack.Screen name="Outfits" component={OutfitsListScreen} />
              <Stack.Screen name="Calendar" component={CalendarMonthScreen} />
              <Stack.Screen name="Wishlist" component={WishListScreen} />
              <Stack.Screen name="Basics" component={BasicsScreen} />
              <Stack.Screen name="CreateOutfit" component={CreateOutfitScreen} />
              <Stack.Screen name="OutfitDetail" component={OutfitDetailScreen} />
              <Stack.Screen name="Profile" component={ProfileScreen} />
              <Stack.Screen name="Account" component={AccountScreen} />
              <Stack.Screen name="Notifications" component={NotificationsScreen} />
              <Stack.Screen name="Privacy" component={PrivacyScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </OutfitProvider>
      </WardrobeProvider>
    </GestureHandlerRootView>
  );
}