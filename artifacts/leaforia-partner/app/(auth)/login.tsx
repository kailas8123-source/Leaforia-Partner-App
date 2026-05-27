import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

export default function LoginScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const isValid = phone.replace(/\D/g, "").length === 10;

  const handleSend = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    router.push({ pathname: "/(auth)/otp", params: { phone: "+91" + digits } });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 0), paddingBottom: insets.bottom + 32 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoArea}>
          <View style={[styles.logoCircle, { backgroundColor: colors.primary }]}>
            <Feather name="feather" size={36} color="#fff" />
          </View>
          <Text style={[styles.appName, { color: colors.primary }]}>Leaforia</Text>
          <Text style={[styles.appSub, { color: colors.mutedForeground }]}>Partner</Text>
        </View>

        <View style={styles.content}>
          <Text style={[styles.heading, { color: colors.foreground }]}>Welcome back</Text>
          <Text style={[styles.subheading, { color: colors.mutedForeground }]}>
            Enter your mobile number to continue
          </Text>

          <View style={[styles.inputGroup, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <View style={[styles.prefix, { borderRightColor: colors.border }]}>
              <Text style={[styles.prefixText, { color: colors.foreground }]}>+91</Text>
            </View>
            <TextInput
              style={[styles.input, { color: colors.foreground }]}
              placeholder="98765 43210"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="phone-pad"
              maxLength={10}
              value={phone}
              onChangeText={(t) => {
                setPhone(t.replace(/\D/g, ""));
                setError("");
              }}
              autoFocus
            />
          </View>

          {error ? <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text> : null}

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: isValid ? colors.primary : colors.muted }]}
            onPress={handleSend}
            activeOpacity={0.85}
            disabled={!isValid}
          >
            <Text style={[styles.btnText, { color: isValid ? "#fff" : colors.mutedForeground }]}>
              Send OTP
            </Text>
            <Feather name="arrow-right" size={18} color={isValid ? "#fff" : colors.mutedForeground} />
          </TouchableOpacity>

          <Text style={[styles.terms, { color: colors.mutedForeground }]}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 24 },
  logoArea: { alignItems: "center", paddingTop: 60, paddingBottom: 48 },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  appName: { fontSize: 28, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  appSub: { fontSize: 14, fontFamily: "Inter_400Regular", marginTop: 2 },
  content: {},
  heading: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 6 },
  subheading: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 28, lineHeight: 22 },
  inputGroup: {
    flexDirection: "row",
    borderRadius: 12,
    borderWidth: 1.5,
    overflow: "hidden",
    marginBottom: 8,
  },
  prefix: {
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRightWidth: 1.5,
  },
  prefixText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 18,
    fontFamily: "Inter_500Medium",
    letterSpacing: 1,
  },
  error: { fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 12 },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 8,
  },
  btnText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  terms: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 24, lineHeight: 18 },
});
