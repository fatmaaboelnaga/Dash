import React, { useState } from "react";
import axios from "axios";
import type { User } from "../context/AppContexts";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

interface SignInProps {
  onCreateAccount?: (user: User) => void;
  onSignIn?: (user: User) => void;
}

export default function SignIn({ onCreateAccount, onSignIn }: SignInProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    try {
      setError("");

      const response = await axios.get(
        "https://6b0dd939895470b8a1610aba.mockapi.io/api/v1/users",
      );

      const users = response.data;

      const user = users.find(
        (item: any) =>
          item.email === email.trim() && item.password === password,
      );

      if (user) {
        console.log("Login successful:", user);
        onSignIn?.(user);
        
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      console.log("Login error:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="on-drag"
        >
          <View style={styles.content}>
            {/* Logo */}
            <Text style={styles.logo}>
              Dash<Text style={styles.logoDot}>.</Text>
            </Text>

            {/* Heading */}
            <View style={styles.heading}>
              <Text style={styles.title}>Welcome Back</Text>

              <Text style={styles.subtitle}>
                Sign in to see your orders, addresses and favorites.
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
              {/* Email */}
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#999999"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                value={email}
                onChangeText={setEmail}
              />

              {/* Password */}
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#999999"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  returnKeyType="done"
                  onSubmitEditing={handleSignIn}
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                  activeOpacity={0.7}
                >
                  <View style={styles.eyeShape}>
                    <View style={styles.eyePupil} />
                  </View>
                </TouchableOpacity>
              </View>

              {/* Error */}
              {error ? <Text style={styles.error}>{error}</Text> : null}

              {/* Sign In Button */}
              <TouchableOpacity
                style={styles.mainButton}
                onPress={handleSignIn}
                activeOpacity={0.85}
              >
                <Text style={styles.mainButtonText}>Sign In</Text>
              </TouchableOpacity>

              {/* Footer */}
              <View style={styles.footer}>
                <Text style={styles.footerText}>New to Dash? </Text>

                <TouchableOpacity onPress={onCreateAccount}>
                  <Text style={styles.linkText}>Create Account</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f1f7",
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    // justifyContent: "center",
    paddingVertical: 40,
  },

  content: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 24,
  },

  logo: {
    fontSize: 30,
    fontWeight: "900",
    color: "#111B19",
    letterSpacing: -1,
    marginBottom: 50,
  },

  logoDot: {
    color: "#FFC21A",
  },

  heading: {
    marginBottom: 42,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#111B19",
    letterSpacing: -0.8,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#777B76",
  },

  form: {
    width: "100%",
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#26312D",
    marginBottom: 12,
    marginTop: 22,
  },

  input: {
    height: 60,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#DEDFDA",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#202820",
  },

  passwordContainer: {
    height: 60,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#DEDFDA",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 20,
    paddingRight: 16,
  },

  passwordInput: {
    flex: 1,
    height: "100%",
    fontSize: 16,
    color: "#202820",
  },

  eyeButton: {
    width: 40,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },

  eyeShape: {
    width: 20,
    height: 16,
    borderWidth: 2,
    borderColor: "#737A75",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  eyePupil: {
    width: 7,
    height: 7,
    borderWidth: 2,
    borderColor: "#737A75",
    borderRadius: 5,
  },

  error: {
    color: "#C43D3D",
    fontSize: 13,
    marginTop: 10,
  },

  mainButton: {
    height: 64,
    borderRadius: 19,
    backgroundColor: "#FFC21A",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 38,
  },

  mainButtonText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#17221D",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 35,
  },

  footerText: {
    fontSize: 15,
    color: "#777B76",
  },

  linkText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#26764F",
  },
});
