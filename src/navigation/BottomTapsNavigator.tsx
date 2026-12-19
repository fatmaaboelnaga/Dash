
import React from "react";
import {
  createBottomTabNavigator,
  BottomTabNavigationProp,
  BottomTabScreenProps,
} from "@react-navigation/bottom-tabs";
import {
  CompositeNavigationProp,
  useNavigation,
} from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Home from "../pages/Home";
import Search from "../pages/search";
import Cart from "../pages/cart";
import Orders from "../pages/orders";
import BeforeLogin from "../pages/before login";

import {
  useFavoritesContext,
  useCartContext,
  useAuthContext,
} from "../context/AppContexts";

import { RootStackParamList, TabParamList } from "./type";
import AfterLogin from "../pages/afterLogin";

const Tab = createBottomTabNavigator<TabParamList>();

type TabNav = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList>,
  StackNavigationProp<RootStackParamList>
>;

function useOpenRestaurant() {
  const navigation = useNavigation<TabNav>();

  return (restaurantId: string) =>
    navigation.navigate("RestaurantDetails", { restaurantId });
}

function HomeScreen() {
  const navigation = useNavigation<TabNav>();
  const openRestaurant = useOpenRestaurant();
  const { favoriteRestaurantIds, toggleFavorite } =
    useFavoritesContext();

  return (
    <Home
      onSelectCategory={(category) =>
        navigation.navigate("Search", {
          initialCategory: category,
          initialSearchText: "",
        })
      }
      onSearch={(text) =>
        navigation.navigate("Search", {
          initialCategory: null,
          initialSearchText: text,
        })
      }
      onSelectRestaurant={openRestaurant}
      favoriteRestaurantIds={favoriteRestaurantIds}
      onToggleFavorite={toggleFavorite}
    />
  );
}

function SearchScreen({
  navigation,
  route,
}: BottomTabScreenProps<TabParamList, "Search">) {
  const openRestaurant = useOpenRestaurant();
  const { favoriteRestaurantIds, toggleFavorite } =
    useFavoritesContext();

  return (
    <Search
      initialCategory={route.params?.initialCategory ?? null}
      initialSearchText={route.params?.initialSearchText ?? ""}
      onBack={() => navigation.navigate("Home")}
      onSelectRestaurant={openRestaurant}
      favoriteRestaurantIds={favoriteRestaurantIds}
      onToggleFavorite={toggleFavorite}
    />
  );
}

function CartScreen({
  navigation,
}: BottomTabScreenProps<TabParamList, "Cart">) {
  return (
    <Cart browserestaurant={() => navigation.navigate("Home")} />
  );
}

function OrdersScreen() {
  const navigation = useNavigation<TabNav>();
  const { orders } = useCartContext();

  return (
    <Orders
      orders={orders}
      orderSomething={() => navigation.navigate("Home")}
      onSelectOrder={() => navigation.navigate("OrderStatus")}
    />
  );
}

function AccountScreen() {
  const openRestaurant = useOpenRestaurant();
  const { favoriteRestaurantIds, toggleFavorite } =
    useFavoritesContext();
  const { isLoggedIn } = useAuthContext();

  return isLoggedIn ? (
    <AfterLogin
      favoriteRestaurantIds={favoriteRestaurantIds}
      onToggleFavorite={toggleFavorite}
      onSelectRestaurant={openRestaurant}
    />
  ) : (
    <BeforeLogin />
  );
}

const icon =
  (name: React.ComponentProps<typeof Ionicons>["name"]) =>
  ({ color }: { color: string }) => (
    <Ionicons name={name} size={25} color={color} />
  );

export default function BottomTapsNavigator() {
  const insets = useSafeAreaInsets();

  // Get current cart items
  const { cartItems } = useCartContext();

  // Get parent Stack navigation
  const navigation = useNavigation<
    StackNavigationProp<RootStackParamList>
  >();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
        tabBarLabelStyle: { fontSize: 12, marginTop: 2 },
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingTop: 5,
          paddingBottom: insets.bottom,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0.5,
          borderTopColor: "#E5E5E5",
        },
        tabBarIconStyle: { marginTop: 2 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: icon("home-outline") }}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{ tabBarIcon: icon("search-outline") }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{ tabBarIcon: icon("cart-outline") }}
        listeners={{
          tabPress: (e) => {
            if (cartItems.length > 0) {
              e.preventDefault();
              navigation.navigate("Checkout");
            }
          },
        }}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{ tabBarIcon: icon("receipt-outline") }}
      />

      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{ tabBarIcon: icon("person-outline") }}
      />
    </Tab.Navigator>
  );
}
