import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import HomeScreen from "./screens/HomeScreen";
import HomeScreenSalida from "./screens/HomeScreenSalida";
import Menu from "./screens/Menu";
import { StatusBar } from "expo-status-bar";
import 'react-native-gesture-handler';
import ProfileScreen from "./screens/ProfileScreen";
import ProfileScreen2 from "./screens/ProfileScreen2";
import DriverRegisterScreen from './screens/DriverRegisterScreen';
import DriverRequestsScreen from "./screens/DriverRequestsScreen";
import CurrentRideScreen from "./screens/CurrentRide";
import TripSummaryScreen from "./screens/TripSummaryScreen";
import QRCodeScannerScreen from "./screens/QRCodeScannerScreen";
import 'react-native-get-random-values';



const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          gestureEnabled: false, // 👈 bloquea navegación por gestos en todas las pantallas
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="SalidaEscuela" component={HomeScreenSalida} />
        <Stack.Screen name="LlegadaEscuela" component={HomeScreen} />
        <Stack.Screen name="Menu" component={Menu} />
        <Stack.Screen name="Perfil" component={ProfileScreen} />
        <Stack.Screen name="Perfil2" component={ProfileScreen2} />
        <Stack.Screen name="DriverRegister" component={DriverRegisterScreen} />
        <Stack.Screen name="DriverRequests" component={DriverRequestsScreen} />
        <Stack.Screen name="CurrentRide" component={CurrentRideScreen} />
        <Stack.Screen name="TripSummaryScreen" component={TripSummaryScreen}/>
        <Stack.Screen name="QRCodeScannerScreen" component={QRCodeScannerScreen}/>
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

