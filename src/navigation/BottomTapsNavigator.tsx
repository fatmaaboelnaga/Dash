
import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Home from "../pages/Home";
import Search from "../pages/search";
import Cart from "../pages/cart";
import Orders from "../pages/orders";
import AfterLogin from "../pages/afterLogin";

export type TabParamList = {
  Home: undefined;
  Search: {
    initialCategory?: string | null;
    initialSearchText?: string;
  } | undefined;
  Cart: undefined;
  Orders: undefined;
  Account: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

type BottomTapsProps = {
  favoriteRestaurantIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectRestaurant: (id: string) => void;
};

function BottomTapsNavigator({
  favoriteRestaurantIds,
  onToggleFavorite,
  onSelectRestaurant,
}: BottomTapsProps) {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",

        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 2,
        },

        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingTop: 5,
          paddingBottom: insets.bottom,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0.5,
          borderTopColor: "#E5E5E5",
        },

        tabBarIconStyle: {
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={25} color={color} />
          ),
        }}
      >
        {({ navigation }) => (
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
            onSelectRestaurant={onSelectRestaurant}
            favoriteRestaurantIds={favoriteRestaurantIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Search"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="search-outline" size={25} color={color} />
          ),
        }}
      >
        {({ navigation, route }) => (
          <Search
            initialCategory={route.params?.initialCategory ?? null}
            initialSearchText={route.params?.initialSearchText ?? ""}
            onBack={() => navigation.navigate("Home")}
            onSelectRestaurant={onSelectRestaurant}
            favoriteRestaurantIds={favoriteRestaurantIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Cart"
        component={Cart}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="cart-outline" size={25} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={Orders}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="receipt-outline" size={25} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Account"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={25} color={color} />
          ),
        }}
      >
        {() => (
          <AfterLogin
            favoriteRestaurantIds={favoriteRestaurantIds}
            onToggleFavorite={onToggleFavorite}
            onSelectRestaurant={onSelectRestaurant}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default BottomTapsNavigator;
