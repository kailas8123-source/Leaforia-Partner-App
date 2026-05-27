import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const OTP_LENGTH = 6;

export default function OTPScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { login } = useAuth();
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  useEffect(() => {
    setTimeout(() => inputRefs.current[0]?.focus(), 400);
  }, []);

  const handleChange = (val: string, idx: number) => {
    if (val.length > 1) {
      const digits = val.replace(/\D/g, "").slice(0, OTP_LENGTH).split("");
      const newOtp = [...otp];
      digits.forEach((d, i) => { if (idx + i < OTP_LENGTH) newOtp[idx + i] = d; });
      setOtp(newOtp);
      const nextIdx = Math.min(idx + digits.length, OTP_LENGTH - 1);
      inputRefs.current[nextIdx]?.focus();
      return;
    }
    const newOtp = [...otp];
    newOtp[idx] = val.replace(/\D/g, "");
    setOtp(newOtp);
    if (val && idx < OTP_LENGTH - 1) inputRefs.current[idx + 1]?.focus();
  };

  const handleKeyPress = (e: { nativeEvent: { key: string } }, idx: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < OTP_LENGTH) return;
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await new Promise((r) => setTimeout(r, 1000));
    await login(phone ?? "");
    setLoading(false);
    router.replace("/(auth)/onboarding");
  };

  const allFilled = otp.every((d) => d !== "");

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.container, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16) }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>

        <Text style={[styles.heading, { color: colors.foreground }]}>Verify OTP</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          Enter the 6-digit code sent to{"\n"}
          <Text style={[styles.phone, { color: colors.foreground }]}>{phone}</Text>
        </Text>

        <View style={styles.otpRow}>
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputRefs.current[i] = r; }}
              style={[
                styles.cell,
                {
                  backgroundColor: colors.card,
                  borderColor: digit ? colors.primary : colors.border,
                  color: colors.foreground,
                },
              ]}
              value={digit}
              onChangeText={(v) => handleChange(v, i)}
              onKeyPress={(e) => handleKeyPress(e, i)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: allFilled ? colors.primary : colors.muted }]}
          onPress={handleVerify}
          disabled={!allFilled || loading}
          activeOpacity={0.85}
        >
          <Text style={[styles.btnText, { color: allFilled ? "#fff" : colors.mutedForeground }]}>
            {loading ? "Verifying..." : "Verify & Continue"}
          </Text>
        </TouchableOpacity>

        <View style={styles.resendRow}>
          {countdown > 0 ? (
            <Text style={[styles.resendText, { color: colors.mutedForeground }]}>
              Resend OTP in {countdown}s
            </Text>
          ) : (
            <TouchableOpacity onPress={() => setCountdown(30)} activeOpacity={0.7}>
              <Text style={[styles.resendLink, { color: colors.primary }]}>Resend OTP</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={[styles.hint, { color: colors.mutedForeground }]}>
          Use 123456 to proceed for demo
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 24 },
  back: { marginBottom: 32 },
  heading: { fontSize: 26, fontFamily: "Inter_700Bold", marginBottom: 8 },
  sub: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22, marginBottom: 36 },
  phone: { fontFamily: "Inter_600SemiBold" },
  otpRow: { flexDirection: "row", gap: 10, marginBottom: 32, justifyContent: "center" },
  cell: {
    width: 48,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  btn: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  btnText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  resendRow: { marginTop: 20, alignItems: "center" },
  resendText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  resendLink: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  hint: { marginTop: 32, fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center" },
});
