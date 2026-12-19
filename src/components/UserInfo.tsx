import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import ProfilePic from "./ProfilePic";
import UserDashboard from "./UserDashboard";
import { useAuthContext } from "../context/AppContexts";

type UserInfoProps = {
  favoriteCount: number;
};

const UserInfo = ({ favoriteCount }: UserInfoProps) => {
  const { user } = useAuthContext();

  return (
    <View style={styles.cont}>
      <View style={styles.userInfoTop}>
        <View style={{ paddingRight: s(20) }}>
          <ProfilePic />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: s(20),
              paddingBottom: s(3),
            }}
          >
            {user?.name}
          </Text>

          <Text
            style={{
              color: "rgba(255,255,255,0.5)",
              fontWeight: "bold",
            }}
          >
            {user?.email}
          </Text>

          <Text
            style={{
              color: "rgba(255,255,255,0.5)",
              fontWeight: "bold",
            }}
          >
            Member since{" "}
            {user?.joinedAt
              ? new Date(user.joinedAt).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })
              : "Recently"}
          </Text>
        </View>
      </View>

      <UserDashboard favoriteCount={favoriteCount} />
    </View>
  );
};

export default UserInfo;

const styles = StyleSheet.create({
  cont: {
    backgroundColor: "#075B36",
    width: "100%",
    height: vs(135),
    borderRadius: s(20),
    padding: s(15),
    justifyContent: "space-between",
    marginBottom: s(20),
  },

  userInfoTop: {
    flexDirection: "row",
  },
});