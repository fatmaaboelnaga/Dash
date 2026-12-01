import { StyleSheet } from "react-native"; import React from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { NavigationContainer } from "@react-navigation/native";
import MyTabs from "./src/navigation/BottomTapsNavigator";
import Home from "./src/pages/Home";
import Search from "./src/pages/search";
import AfterLogin from "./src/pages/afterLogin";
import { View } from "react-native";
import OrderStatus from "./src/pages/OrderStatus";
import SignIn from "./src/pages/SignIn";
import SignOut from "./src/components/SignOut";
import Checkout from "./src/pages/Checkout";
import MainStackNavigator from "./src/navigation/MainStackNavigator";


export default function App() {
  return (
    <NavigationContainer>
        <MainStackNavigator />
    </NavigationContainer>
    // <OrderStatus />
  )
}

const styles = StyleSheet.create({
});