
import React, { useEffect, useState } from "react";

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
} from "react-native";

import { s, vs } from "react-native-size-matters";

import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";

type OrderStatusProps = {
  onBack: () => void;
  estimatedArrival?: string;
};

const OrderStatus = ({
  onBack,
  estimatedArrival,
}: OrderStatusProps) => {
  const orderNum = "#DSZABTGY";

  // Use the estimated arrival time from the actual order
  const orderTime =
    estimatedArrival ??
    new Date(Date.now() + 30 * 60 * 1000).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });

  const steps = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];

  const [activeStep, setActiveStep] = useState(1);

  const statusInfo = [
    {
      label: "Order confirmed",
      desc: "The restaurant has received your order.",
    },
    {
      label: "Preparing your food",
      desc: "The kitchen is cooking your meal fresh.",
    },
    {
      label: "On the way",
      desc: "Your courier is heading to you.",
    },
    {
      label: "Delivered",
      desc: "Enjoy your meal!",
    },
  ];

  const [curStatus, setStatus] = useState(0);

  // Update order status every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => Math.min(prev + 1, 4));
      setStatus((prev) => Math.min(prev + 1, 3));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const RestaurantName = "Forno Rosso";

  const orderInfo = [
    { quantity: 1, productName: "Margherita", price: "14.00" },
    { quantity: 1, productName: "Diavola", price: "16.50" },
    { quantity: 1, productName: "Garlic Knots", price: "6.00" },
    { quantity: 1, productName: "San Pellegrino", price: "3.50" },
  ];

  const totalPrice = orderInfo.reduce(
    (total, item) => total + parseFloat(item.price),
    0
  );

  const userAddress = "221 Harbor St.Apt 4B";

  return (
    <ScrollView style={styles.cont}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconCont}
          onPress={onBack}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.title}>Order {orderNum}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.cont2}>
        {/* Order Progress */}
        <View style={styles.topBox}>
          <Text
            style={{
              fontSize: s(14),
              color: "#f7f7f7c4",
              fontWeight: "500",
              marginTop: s(5),
            }}
          >
            {curStatus < 3 ? "Estimated Arrival" : "Delivered"}
          </Text>

          <Text
            style={{
              color: "white",
              fontSize: s(45),
              fontWeight: "800",
            }}
          >
            {curStatus < 3 ? orderTime : "Enjoy!"}
          </Text>

          <Text
            style={{
              fontSize: s(14),
              color: "#FFC928",
              fontWeight: "600",
              marginBottom: s(18),
            }}
          >
            {statusInfo[curStatus].label}
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            {steps.map((el) => {
              const isActive = el.id <= activeStep;

              return (
                <View
                  key={el.id}
                  style={[
                    styles.step,
                    isActive && styles.activeStep,
                    !isActive && styles.inActiveStep,
                  ]}
                />
              );
            })}
          </View>
        </View>

        {/* Status Steps */}
        <View style={{ marginBottom: s(20) }}>
          {statusInfo.map((el, idx) => (
            <View style={{ flexDirection: "row" }} key={idx}>
              <View style={styles.circleCont}>
                <View
                  style={[
                    styles.circle,
                    curStatus === idx && styles.activeCircle,
                    idx > curStatus && styles.inActiveCircle,
                    idx < curStatus && styles.pastCircle,
                  ]}
                >
                  {idx >= curStatus && (
                    <View
                      style={[
                        styles.innerCircle,
                        curStatus === idx && styles.activeInner,
                        idx > curStatus && styles.inActiveinner,
                      ]}
                    />
                  )}

                  {idx < curStatus && (
                    <Entypo name="check" size={17} color="white" />
                  )}
                </View>

                {idx !== 3 && (
                  <View
                    style={[
                      styles.line,
                      idx > curStatus && styles.inActiveLine,
                    ]}
                  />
                )}
              </View>

              <View>
                <Text
                  style={[
                    {
                      fontSize: s(14),
                      fontWeight: "600",
                    },
                    idx > curStatus && { color: "#6f6c6c" },
                  ]}
                >
                  {el.label}
                </Text>

                {idx <= curStatus && (
                  <Text
                    style={{
                      color: "#3d3838e7",
                      marginTop: s(4),
                    }}
                  >
                    {el.desc}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Delivery Information */}
        {curStatus === 2 && (
          <View style={styles.delivery}>
            <Image
              source={require("../assets/courier.png")}
              style={styles.img}
            />

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontWeight: "700",
                  fontSize: s(14),
                }}
              >
                Marco is on the way
              </Text>

              <Text>Green bike 4.9 rating</Text>
            </View>

            <View
              style={[
                styles.icon,
                { backgroundColor: "#eae8e8" },
              ]}
            >
              <Feather
                name="message-circle"
                size={22}
                color="black"
              />
            </View>

            <View
              style={[
                styles.icon,
                {
                  backgroundColor: "black",
                  marginLeft: s(10),
                },
              ]}
            >
              <Ionicons
                name="call-outline"
                size={22}
                color="white"
              />
            </View>
          </View>
        )}

        {/* Order Details */}
        <View style={styles.orderCont}>
          <Text style={styles.restName}>{RestaurantName}</Text>

          <View>
            {orderInfo.map((el, idx) => (
              <View
                style={{
                  flexDirection: "row",
                  marginBottom: s(5),
                }}
                key={idx}
              >
                <Text
                  style={{
                    marginRight: s(5),
                    fontWeight: "700",
                  }}
                >
                  {el.quantity}x
                </Text>

                <Text
                  style={{
                    flex: 1,
                    fontWeight: "500",
                  }}
                >
                  {el.productName}
                </Text>

                <Text style={{ color: "#6f6c6c" }}>
                  ${el.price}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <View
            style={{
              flexDirection: "row",
              marginBottom: s(12),
            }}
          >
            <Text
              style={{
                fontWeight: "700",
                fontSize: s(15),
                flex: 1,
              }}
            >
              Total paid
            </Text>

            <Text
              style={{
                fontWeight: "700",
                fontSize: s(15),
              }}
            >
              ${totalPrice.toFixed(2)}
            </Text>
          </View>

          <Text style={{ color: "#6f6c6c" }}>
            Delivering to {userAddress}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default OrderStatus;

// Sizes
const iconBgSz = 37;
const circleSz = 30;
const activeStepColor = "#FFC928";
const inActiveStepColor = "#f7f7f736";
const imgSz = 50;

// Styles
const styles = StyleSheet.create({
  cont: {
    flex: 1,
    backgroundColor: "#f4f1f7",
  },

  cont2: {
    padding: s(20),
    paddingTop: 0,
  },

  header: {
    marginTop: s(17),
    flexDirection: "row",
    alignItems: "center",
    padding: s(20),
    paddingBottom: 0,
  },

  iconCont: {
    width: s(iconBgSz),
    height: s(iconBgSz),
    borderRadius: s(iconBgSz / 2),
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: s(20),
    fontWeight: "800",
    marginLeft: s(12),
  },

  divider: {
    alignSelf: "center",
    width: "100%",
    height: s(0.5),
    backgroundColor: "#b9b6b67e",
    margin: s(12),
  },

  topBox: {
    width: "100%",
    height: s(140),
    borderRadius: s(20),
    backgroundColor: "#075B36",
    padding: s(13),
    marginBottom: s(17),
  },

  step: {
    width: "23%",
    height: vs(5),
    borderRadius: s(10),
  },

  activeStep: {
    backgroundColor: activeStepColor,
  },

  inActiveStep: {
    backgroundColor: inActiveStepColor,
  },

  circleCont: {
    width: s(circleSz),
    marginRight: s(12),
  },

  circle: {
    width: s(circleSz),
    height: s(circleSz),
    borderRadius: s(circleSz / 2),
    justifyContent: "center",
    alignItems: "center",
    marginRight: s(12),
    borderWidth: s(1.5),
  },

  innerCircle: {
    width: s(circleSz / 4),
    height: s(circleSz / 4),
    borderRadius: s(circleSz / 4 / 2),
  },

  activeCircle: {
    backgroundColor: "#FFC928",
  },

  inActiveCircle: {
    backgroundColor: "white",
    borderColor: "#7c7a7a96",
  },

  activeInner: {
    backgroundColor: "black",
  },

  inActiveinner: {
    backgroundColor: "#7c7a7a96",
  },

  pastCircle: {
    backgroundColor: "black",
  },

  line: {
    width: s(0.5),
    height: s(35),
    backgroundColor: "#7c7a7a96",
    alignSelf: "center",
  },

  inActiveLine: {
    height: s(23),
  },

  delivery: {
    width: "100%",
    height: vs(65),
    borderRadius: s(20),
    backgroundColor: "white",
    padding: s(13),
    borderWidth: s(1),
    borderColor: "#7c7a7a2c",
    marginBottom: s(25),
    flexDirection: "row",
    alignItems: "center",
  },

  img: {
    width: s(imgSz),
    height: s(imgSz),
    borderRadius: s(imgSz / 2),
    borderWidth: s(1),
    borderColor: "#dbb1b158",
    marginRight: s(7),
  },

  icon: {
    width: s(iconBgSz),
    height: s(iconBgSz),
    borderRadius: s(iconBgSz / 2),
    justifyContent: "center",
    alignItems: "center",
  },

  orderCont: {
    width: "100%",
    height: s(200),
    borderRadius: s(20),
    backgroundColor: "white",
    padding: s(13),
    borderWidth: s(1),
    borderColor: "#7c7a7a2c",
  },

  restName: {
    fontSize: s(18),
    fontWeight: "700",
    marginBottom: s(12),
  },
});
