import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { useCartContext } from "../context/AppContexts";

type UserDashboardProps = {
  favoriteCount: number;
};

const UserDashboard = ({ favoriteCount }: UserDashboardProps) => {
  const { orders } = useCartContext();

  const ordersCount = orders.length;

  const totalSpent = orders.reduce(
    (total, order) => total + Number(order.totalPrice || 0),
    0
  );

  return (
    <View style={styles.cont}>
      <View style={styles.info}>
        <Text style={styles.value}>{ordersCount}</Text>
        <Text style={styles.keys}>Orders</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.info}>
        <Text style={styles.value}>${totalSpent.toFixed(2)}</Text>
        <Text style={styles.keys}>Spent</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.info}>
        <Text style={styles.value}>{favoriteCount}</Text>
        <Text style={styles.keys}>Favorites</Text>
      </View>
    </View>
  );
};

export default UserDashboard;

const styles = StyleSheet.create({
  cont: {
    width: "100%",
    height: vs(50),
    backgroundColor: "rgba(43, 146, 101, 0.3)",
    borderRadius: s(20),
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  info: {
    alignItems: "center",
  },

  keys: {
    color: "rgba(255,255,255,0.5)",
  },

  value: {
    color: "white",
    fontSize: s(20),
    fontWeight: "bold",
  },

  divider: {
    width: 1,
    height: "60%",
    backgroundColor: "rgba(255,255,255,0.2)",
  },
});