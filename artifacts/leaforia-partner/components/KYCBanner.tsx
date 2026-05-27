import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/useColors";
import type { KYCStatus } from "@/constants/mockData";

interface Props {
  kycStatus: KYCStatus;
  profileComplete: number;
}

export function KYCBanner({ kycStatus, profileComplete }: Props) {
  const colors = useColors();
  const router = useRouter();

  if (kycStatus === "approved" && profileComplete >= 90) return null;

  const isKYCPending = kycStatus === "pending";
  const needsKYC = kycStatus === "not_started";

  return (
    <TouchableOpacity
      style={[styles.banner, { backgroundColor: needsKYC ? "#FEF9E7" : "#EBF5FB", borderColor: needsKYC ? "#F5A623" : "#2980B9" }]}
      onPress={() => router.push("/(auth)/onboarding")}
      activeOpacity={0.85}
    >
      <View style={[styles.iconWrap, { backgroundColor: needsKYC ? "#F5A623" + "20" : "#2980B9" + "20" }]}>
        <Feather name={isKYCPending ? "clock" : "alert-circle"} size={18} color={needsKYC ? "#F5A623" : "#2980B9"} />
      </View>
      <View style={styles.text}>
        <Text style={[styles.title, { color: colors.foreground }]}>
          {isKYCPending ? "KYC Verification Pending" : "Complete Your Profile"}
        </Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          {isKYCPending
            ? "Your documents are under review. Usually takes 24-48 hrs."
            : `Profile ${profileComplete}% complete. Add KYC to start selling.`}
        </Text>
      </View>
      <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    gap: 12,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1 },
  title: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  sub: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 16 },
});
