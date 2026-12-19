
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { s, vs } from "react-native-size-matters";
import { useAuthContext } from "../context/AppContexts";

const Personalinfo = () => {
  const { user, login } = useAuthContext();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user?.id, user?.name, user?.phone]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter your name");
      return;
    }

    if (!user?.id) {
      Alert.alert("Error", "Please login first");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        `https://6b0dd939895470b8a1610aba.mockapi.io/api/v1/users/${user.id}`,
        {
          ...user,
          name: name.trim(),
          phone: phone.trim(),
        }
      );

      login(response.data);
      setEditing(false);

      Alert.alert("Success", "Personal information updated!");
    } catch (error) {
      console.log("Update error:", error);
      Alert.alert("Error", "Could not update information");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setEditing(false);
  };

  return (
    <View style={styles.cont}>
      <View style={styles.header}>
        <Text style={styles.title}>Personal info</Text>

        {!editing && (
          <TouchableOpacity onPress={() => setEditing(true)}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      {!editing ? (
        <>
          <View style={styles.infoCont}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>
              {user?.name || "Not added"}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoCont}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>
              {user?.email || "Not added"}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoCont}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>
              {user?.phone || "Not added"}
            </Text>
          </View>
        </>
      ) : (
        <>
          <Text style={styles.inputLabel}>Full name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.inputLabel}>Email</Text>

          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={user?.email || ""}
            editable={false}
          />

          <Text style={styles.inputLabel}>Phone number</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <View style={styles.btns}>
            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleSave}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <Text style={styles.saveText}>Save Changes</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={handleCancel}
              disabled={loading}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

export default Personalinfo;

const styles = StyleSheet.create({
  cont: {
    width: "100%",
    borderRadius: s(20),
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#f2ecf8",
    padding: s(16),
    marginBottom: s(20),
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: s(15),
  },

  title: {
    fontWeight: "bold",
    fontSize: s(15),
    color: "black",
  },

  editText: {
    fontWeight: "bold",
    color: "#075B36",
    fontSize: s(14),
  },

  infoCont: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: vs(30),
  },

  label: {
    color: "gray",
    fontSize: s(13),
  },

  value: {
    color: "black",
    fontSize: s(13),
    fontWeight: "500",
    flexShrink: 1,
    textAlign: "right",
    marginLeft: s(10),
  },

  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#f4f1f7",
    marginVertical: s(8),
  },

  inputLabel: {
    marginBottom: s(7),
    fontWeight: "600",
    fontSize: s(13),
    color: "#333",
  },

  input: {
    width: "100%",
    height: vs(42),
    borderRadius: s(12),
    backgroundColor: "#f8f7fa",
    paddingHorizontal: s(12),
    marginBottom: s(15),
    borderWidth: 1,
    borderColor: "#e4dfea",
    color: "black",
    fontSize: s(13),
  },

  disabledInput: {
    backgroundColor: "#eeeeee",
    color: "#888",
  },

  btns: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: s(5),
  },

  saveBtn: {
    backgroundColor: "#075B36",
    minWidth: s(120),
    height: vs(38),
    paddingHorizontal: s(12),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(20),
    marginRight: s(12),
  },

  saveText: {
    color: "white",
    fontWeight: "600",
    fontSize: s(12),
  },

  cancelBtn: {
    padding: s(8),
  },

  cancelText: {
    color: "gray",
    fontWeight: "600",
    fontSize: s(13),
  },
});
