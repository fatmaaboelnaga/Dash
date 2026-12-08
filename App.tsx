import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import MainStackNavigator from "./src/navigation/MainStackNavigator";
import { AppProviders } from "./src/context/AppContexts";

// export default function App() {
//   return (
//     <NavigationContainer>
//         <MainStackNavigator />
//     </NavigationContainer>
//     // <OrderStatus />
//   )
// }

// const styles = StyleSheet.create({
// });

export default function App() {
  return (
    <NavigationContainer>
      <AppProviders>
        <MainStackNavigator />
      </AppProviders>
    </NavigationContainer>
  );
}