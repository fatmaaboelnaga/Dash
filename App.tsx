import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import MainStackNavigator from "./src/navigation/MainStackNavigator";
import { createStackNavigator } from "@react-navigation/stack";
import { AppProviders } from "./src/context/AppContexts";
import Home from "./src/pages/Home";
import SignIn from './src/pages/SignIn';

export default function App() {
  return (
    <NavigationContainer>
      <AppProviders>
        <MainStackNavigator />
      </AppProviders>
    </NavigationContainer>
  );
}