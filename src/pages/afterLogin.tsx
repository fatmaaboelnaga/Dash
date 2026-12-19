import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

import axios from "axios";
import { s } from "react-native-size-matters";
import React from "react";

import UserInfo from "../components/UserInfo";
import Personalinfo from "../components/Personalinfo";
import SavedAddresses from "../components/SavedAddresses";
import Favorites from "../components/Favorites";
import PaymentAndNotifications from "../components/PaymentAndNotifications";
import OrderHistory from "../components/OrderHistory";
import Password from "../components/Password";
import SignOut from "../components/SignOut";

import { useAuthContext } from "../context/AppContexts";

type AfterLoginProps = {
  favoriteRestaurantIds: string[];
  onToggleFavorite: (restaurantId: string) => void;
  onSelectRestaurant: (restaurantId: string) => void;
};

const AfterLogin = ({
  favoriteRestaurantIds,
  onToggleFavorite,
  onSelectRestaurant,
}: AfterLoginProps) => {
  const { user, logout } = useAuthContext();

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete your account?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (!user?.id) return;

            try {
              await axios.delete(
                `https://6b0dd939895470b8a1610aba.mockapi.io/api/v1/users/${user.id}`
              );

              logout();

              Alert.alert("Success", "Your account has been deleted.");
            } catch (error) {
              console.log(error);
              Alert.alert("Error", "Could not delete your account.");
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.afterLoginCont}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Account</Text>
      </View>

      <View style={styles.userInfoCont}>
        <UserInfo favoriteCount={favoriteRestaurantIds.length} />
      </View>

      <Personalinfo />

      <SavedAddresses />

      <Favorites
        favoriteRestaurantIds={favoriteRestaurantIds}
        onToggleFavorite={onToggleFavorite}
        onSelectRestaurant={onSelectRestaurant}
      />

      <PaymentAndNotifications />

      <OrderHistory />

      <Password />

      <SignOut />

      <TouchableOpacity onPress={handleDeleteAccount}>
        <Text style={styles.delAcc}>Delete account</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AfterLogin;

const styles = StyleSheet.create({
  afterLoginCont: {
    paddingHorizontal: s(22),
    backgroundColor: "#f4f1f7",
  },

  header: {
    paddingTop: s(45),
    paddingBottom: s(20),
  },

  headerTitle: {
    fontSize: s(30),
    fontWeight: "700",
  },

  userInfoCont: {
    alignItems: "center",
  },

  delAcc: {
    color: "#ca3939",
    marginBottom: s(70),
    fontSize: s(13),
    alignSelf: "center",
  },
});