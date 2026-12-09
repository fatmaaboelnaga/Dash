import { NavigatorScreenParams } from "@react-navigation/native";

export type TabParamList = {
  Home: undefined;
  Search:
    | { initialCategory?: string | null; initialSearchText?: string }
    | undefined;
  Cart: undefined;
  Orders: undefined;
  Account: undefined;
};

export type RootStackParamList = {
  MyTabs: NavigatorScreenParams<TabParamList> | undefined;
  RestaurantDetails: { restaurantId: string };
  Checkout: undefined;
  OrderStatus: undefined;
  SignIn: undefined;
  CreateAccount: undefined;
};