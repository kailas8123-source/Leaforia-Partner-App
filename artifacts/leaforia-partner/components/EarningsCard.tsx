import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";

const periods = ["Today", "Week", "Month"] as const;
type Period = (typeof periods)[number];

const earningsData: Record<Period, { amount: number; change: number; pending: number }> = {
  Today: { amount: 3240, change: 12.4, pending: 897 },
  Week: { amount: 18650, change: 8.2, pending: 2796 },
  Month: { amount: 68400, change: 15.7, pending: 4200 },
};

export function EarningsCard() {
  const colors = useColors();
  const [period, setPeriod] = useState<Period>("Today");
  const data = earningsData[period];

  return (
    <View style={[styles.card, { backgroundColor: colors.primary }]}>
      <View style={styles.header}>
        <Text style={styles.label}>Earnings</Text>
        <View style={[styles.pills, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
          {periods.map((p) => (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriod(p)}
              style={[styles.pill, period === p && styles.pillActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, period === p && styles.pillTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Text style={styles.amount}>₹{data.amount.toLocaleString("en-IN")}</Text>

      <View style={styles.footer}>
        <View style={styles.changeRow}>
          <Feather name={data.change >= 0 ? "trending-up" : "trending-down"} size={14} color="#A8F5C0" />
          <Text style={styles.changeText}>{data.change}% vs last {period.toLowerCase()}</Text>
        </View>
        <View style={styles.pendingRow}>
          <Feather name="clock" size={13} color="rgba(255,255,255,0.7)" />
          <Text style={styles.pendingText}>₹{data.pending.toLocaleString("en-IN")} pending</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  label: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  pills: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 2,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },
  pillActive: {
    backgroundColor: "#FFFFFF",
  },
  pillText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    fontFamily: "Inter_500Medium",
  },
  pillTextActive: {
    color: "#1A5C2B",
  },
  amount: {
    fontSize: 38,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  changeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  changeText: {
    color: "#A8F5C0",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  pendingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  pendingText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
});
