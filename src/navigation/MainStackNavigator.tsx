import React from "react";
import { Alert } from "react-native";
import {
  createStackNavigator,
  StackScreenProps,
} from "@react-navigation/stack";

import BottomTapsNavigator from "./BottomTapsNavigator";
import RestaurantDetails from "../pages/RestaurantDetails";
import Checkout from "../pages/Checkout";
import OrderStatus from "../pages/OrderStatus";
import SignIn from "../pages/SignIn";
import CreateAccount from "../pages/CreateAccount";

import CartModal from "../components/CartModal";
import restaurants from "../data/restaurants.json";

import {
  useCartContext,
  useFavoritesContext,
  useAuthContext,
} from "../context/AppContexts";

import { RootStackParamList } from "./type";

const Stack = createStackNavigator<RootStackParamList>();

function RestaurantDetailsScreen({
  navigation,
  route,
}: StackScreenProps<RootStackParamList, "RestaurantDetails">) {
  const restaurant = restaurants.find(
    (r) => r.id === route.params.restaurantId
  );

  const {
    itemCounts,
    cartRestaurantId,
    cartItems,
    handleAddItem,
    removeItem,
  } = useCartContext();

  const { favoriteRestaurantIds, toggleFavorite } =
    useFavoritesContext();

  if (!restaurant) return null;

  return (
    <RestaurantDetails
      restaurant={restaurant}
      onBack={() => navigation.goBack()}
      itemCounts={cartRestaurantId === restaurant.id ? itemCounts : {}}
      onAddItem={(itemId: string) =>
        handleAddItem(itemId, restaurant.id)
      }
      onRemoveItem={removeItem}
      onViewCart={() => {
        if (cartItems.length > 0) {
          navigation.navigate("Checkout");
        }
      }}
      favoriteRestaurantIds={favoriteRestaurantIds}
      onToggleFavorite={toggleFavorite}
    />
  );
}

function CheckoutScreen({
  navigation,
}: StackScreenProps<RootStackParamList, "Checkout">) {
  const {
    cartRestaurant,
    cartItems,
    increaseCartItem,
    removeItem,
    placeOrder,
  } = useCartContext();

  const { isLoggedIn } = useAuthContext();

  if (!cartRestaurant) return null;

  // Receive the actual total from Checkout
  const handlePlaceOrder = (checkoutTotal: number) => {
    if (!isLoggedIn) {
      Alert.alert(
        "Login Required",
        "Please sign in to place your order.",
        [
          {
            text: "OK",
            onPress: () => navigation.navigate("SignIn"),
          },
        ]
      );

      return;
    }

    // Save the order with its actual Checkout total
    placeOrder(checkoutTotal);

    navigation.reset({
      index: 1,
      routes: [
        { name: "MyTabs" },
        { name: "OrderStatus" },
      ],
    });
  };

  return (
    <Checkout
      restaurant={cartRestaurant}
      items={cartItems}
      onBack={() => navigation.goBack()}
      onAddMoreItems={() => navigation.goBack()}
      onIncreaseItem={increaseCartItem}
      onDecreaseItem={removeItem}
      onPlaceOrder={handlePlaceOrder}
      onSignIn={() => navigation.navigate("SignIn")}
    />
  );
}

function SignInScreen({
  navigation,
}: StackScreenProps<RootStackParamList, "SignIn">) {
  const { login } = useAuthContext();

  return (
    <SignIn
      onCreateAccount={() => navigation.navigate("CreateAccount")}
      onSignIn={(user) => {
        login(user);

        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.replace("MyTabs");
        }
      }}
    />
  );
}

function CreateAccountScreen({
  navigation,
}: StackScreenProps<RootStackParamList, "CreateAccount">) {
  const { login } = useAuthContext();

  return (
    <CreateAccount
      onSignIn={() => navigation.goBack()}
      onCreateAccount={(user) => {
        login(user);
        navigation.pop(2);
      }}
    />
  );
}

function OrderStatusScreen({
  navigation,
}: StackScreenProps<RootStackParamList, "OrderStatus">) {
  const { orders } = useCartContext();

  const latestOrder = orders[0];

  return (
    <OrderStatus
      onBack={() =>
        navigation.navigate("MyTabs", { screen: "Home" })
      }
      estimatedArrival={latestOrder?.estimatedTime}
    />
  );
}

export default function MainStackNavigator() {
  const {
    showCartModal,
    cartRestaurant,
    pendingRestaurant,
    handleStartNewCart,
    handleKeepCurrentCart,
  } = useCartContext();

  return (
    <>
      <Stack.Navigator
        initialRouteName="MyTabs"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="MyTabs"
          component={BottomTapsNavigator}
        />

        <Stack.Screen
          name="RestaurantDetails"
          component={RestaurantDetailsScreen}
        />

        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
        />

        <Stack.Screen
          name="OrderStatus"
          component={OrderStatusScreen}
        />

        <Stack.Screen
          name="SignIn"
          component={SignInScreen}
        />

        <Stack.Screen
          name="CreateAccount"
          component={CreateAccountScreen}
        />
      </Stack.Navigator>

      <CartModal
        visible={showCartModal}
        cartRestaurant={cartRestaurant}
        selectedRestaurant={pendingRestaurant}
        onStartNewCart={handleStartNewCart}
        onKeepCurrentCart={handleKeepCurrentCart}
      />
    </>
  );
}