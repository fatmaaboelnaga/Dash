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



import React from "react";
import { createStackNavigator, StackScreenProps } from "@react-navigation/stack";

import BottomTapsNavigator from "./BottomTapsNavigator";
import RestaurantDetails from "../pages/RestaurantDetails";
import Checkout from "../pages/Checkout";
import OrderStatus from "../pages/OrderStatus";
import CartModal from "../components/CartModal";
import restaurants from "../data/restaurants.json";
import { useCartContext, useFavoritesContext } from "../context/AppContexts";
import { RootStackParamList } from "./type";

const Stack = createStackNavigator<RootStackParamList>();

function RestaurantDetailsScreen({
  navigation,
  route,
}: StackScreenProps<RootStackParamList, "RestaurantDetails">) {
  const restaurant = restaurants.find((r) => r.id === route.params.restaurantId);
  const { itemCounts, cartRestaurantId, cartItems, handleAddItem, removeItem } = useCartContext();
  const { favoriteRestaurantIds, toggleFavorite } = useFavoritesContext();

  if (!restaurant) return null;

  return (
    <RestaurantDetails
      restaurant={restaurant}
      onBack={() => navigation.goBack()}
      itemCounts={cartRestaurantId === restaurant.id ? itemCounts : {}}
      onAddItem={(itemId: string) => handleAddItem(itemId, restaurant.id)}
      onRemoveItem={removeItem}
      onViewCart={() => {
        if (cartItems.length > 0) navigation.navigate("Checkout");
      }}
      favoriteRestaurantIds={favoriteRestaurantIds}
      onToggleFavorite={toggleFavorite}
    />
  );
}

function CheckoutScreen({ navigation }: StackScreenProps<RootStackParamList, "Checkout">) {
  const { cartRestaurant, cartItems, increaseCartItem, removeItem } = useCartContext();

  if (!cartRestaurant) return null;

  return (
    <Checkout
      restaurant={cartRestaurant}
      items={cartItems}
      onBack={() => navigation.goBack()}
      onAddMoreItems={() => navigation.goBack()}
      onIncreaseItem={increaseCartItem}
      onDecreaseItem={removeItem}
      onPlaceOrder={() => navigation.navigate("OrderStatus")}
    />
  );
}

function OrderStatusScreen({ navigation }: StackScreenProps<RootStackParamList, "OrderStatus">) {
  return (
    <OrderStatus
      onBack={() => navigation.navigate("MyTabs", { screen: "Home" })}
    />
  );
}

export default function MainStackNavigator() {
  const { showCartModal, cartRestaurant, pendingRestaurant, handleStartNewCart, handleKeepCurrentCart } =
    useCartContext();

  return (
    <>
      <Stack.Navigator initialRouteName="MyTabs" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MyTabs" component={BottomTapsNavigator} />
        <Stack.Screen name="RestaurantDetails" component={RestaurantDetailsScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="OrderStatus" component={OrderStatusScreen} />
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