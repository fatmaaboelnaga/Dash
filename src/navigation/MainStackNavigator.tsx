// import { createStackNavigator } from "@react-navigation/stack";
// import OrderStatus from "../pages/OrderStatus";
// import Checkout from "../pages/Checkout";
// import MyTabs from "./BottomTapsNavigator";
// import Home from "../pages/Home";

// const Stack = createStackNavigator();

// function MainStackNavigator() {
//     return (
//         <Stack.Navigator
//         screenOptions={{headerShown:false}}
//         >
//             <Stack.Screen name="MyTabs" component={MyTabs} />
//             <Stack.Screen name="OrderStatus" component={OrderStatus} />
//             <Stack.Screen name="Checkout" component={Checkout} />
//             <Stack.Screen name="Home" component={Home} />


//         </Stack.Navigator>
//     )
// }

// export default MainStackNavigator



import React, { useState } from "react";
import { View } from "react-native";

import { createStackNavigator } from "@react-navigation/stack";
import { NavigatorScreenParams } from "@react-navigation/native";

import BottomTapsNavigator, {
  TabParamList,
} from "./BottomTapsNavigator";

import OrderStatus from "../pages/OrderStatus";
import Checkout from "../pages/Checkout";
import RestaurantDetails from "../pages/RestaurantDetails";

import restaurants from "../data/restaurants.json";

import useFavorites from "../hooks/useFavorites";
import useCart from "../hooks/useCart";

import CartModal from "../components/CartModal";

type RootStackParamList = {
  MyTabs: NavigatorScreenParams<TabParamList> | undefined;
  RestaurantDetails: undefined;
  OrderStatus: undefined;
  Checkout: undefined;
};

type Restaurant = (typeof restaurants)[number];

const Stack = createStackNavigator<RootStackParamList>();

function MainStackNavigator() {
  const [selectedRestaurant, setSelectedRestaurant] =
    useState<Restaurant | null>(null);

  // Favorites
  const {
    favoriteRestaurantIds,
    favoritesLoaded,
    toggleFavorite,
  } = useFavorites();

  // Cart
  const {
    itemCounts,
    cartRestaurantId,
    showCartModal,
    cartRestaurant,
    cartItems,
    handleAddItem,
    handleStartNewCart,
    handleKeepCurrentCart,
    removeItem,
    increaseCartItem,
  } = useCart(selectedRestaurant);

  if (!favoritesLoaded) {
    return null;
  }

  return (
    <>
      <Stack.Navigator
        initialRouteName="MyTabs"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Main Tabs */}
        <Stack.Screen name="MyTabs">
          {({ navigation }) => (
            <BottomTapsNavigator
              favoriteRestaurantIds={favoriteRestaurantIds}
              onToggleFavorite={toggleFavorite}
              onSelectRestaurant={(restaurantId) => {
                const restaurant = restaurants.find(
                  (item) => item.id === restaurantId
                );

                if (restaurant) {
                  setSelectedRestaurant(restaurant);
                  navigation.navigate("RestaurantDetails");
                }
              }}
            />
          )}
        </Stack.Screen>

        {/* Restaurant Details */}
        <Stack.Screen name="RestaurantDetails">
          {({ navigation }) =>
            selectedRestaurant ? (
              <RestaurantDetails
                restaurant={selectedRestaurant}
                onBack={() => navigation.goBack()}
                itemCounts={
                  cartRestaurantId === selectedRestaurant.id
                    ? itemCounts
                    : {}
                }
                onAddItem={handleAddItem}
                onRemoveItem={removeItem}
                onViewCart={() => {
                  if (cartItems.length > 0) {
                    navigation.navigate("Checkout");
                  }
                }}
                favoriteRestaurantIds={favoriteRestaurantIds}
                onToggleFavorite={toggleFavorite}
              />
            ) : (
              <View />
            )
          }
        </Stack.Screen>

        {/* Checkout */}
        <Stack.Screen name="Checkout">
          {({ navigation }) =>
            cartRestaurant ? (
              <Checkout
                restaurant={cartRestaurant}
                items={cartItems}
                onBack={() => navigation.goBack()}
                onAddMoreItems={() => navigation.goBack()}
                onIncreaseItem={increaseCartItem}
                onDecreaseItem={removeItem}
                onPlaceOrder={() => {
                  navigation.navigate("OrderStatus");
                }}
              />
            ) : (
              <View />
            )
          }
        </Stack.Screen>

        {/* Order Status */}
        <Stack.Screen name="OrderStatus">
          {({ navigation }) => (
            <OrderStatus
              onBack={() =>
                navigation.navigate("MyTabs", {
                  screen: "Home",
                })
              }
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>

      {/* Cart Modal */}
      <CartModal
        visible={showCartModal}
        cartRestaurant={cartRestaurant}
        selectedRestaurant={selectedRestaurant}
        onStartNewCart={handleStartNewCart}
        onKeepCurrentCart={handleKeepCurrentCart}
      />
    </>
  );
}

export default MainStackNavigator;

