import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import type { OrderStatus } from "@/constants/mockData";

interface Props {
  status: OrderStatus | "paid" | "pending" | "refunded" | "approved" | "not_started" | "rejected";
  size?: "sm" | "md";
}

export function StatusBadge({ status, size = "sm" }: Props) {
  const colors = useColors();

  const config: Record<string, { bg: string; text: string; label: string }> = {
    new: { bg: "#EBF5FB", text: "#2980B9", label: "New" },
    accepted: { bg: "#E8F8F5", text: "#1A8A6A", label: "Accepted" },
    preparing: { bg: "#FEF9E7", text: "#B7950B", label: "Preparing" },
    dispatched: { bg: "#EAF0FF", text: "#2C5FD4", label: "Dispatched" },
    delivered: { bg: "#E9F7EF", text: "#1E8449", label: "Delivered" },
    cancelled: { bg: "#FDEDEC", text: "#C0392B", label: "Cancelled" },
    paid: { bg: "#E9F7EF", text: "#1E8449", label: "Paid" },
    pending: { bg: "#FEF9E7", text: "#B7950B", label: "Pending" },
    refunded: { bg: "#FDEDEC", text: "#C0392B", label: "Refunded" },
    approved: { bg: "#E9F7EF", text: "#1E8449", label: "Approved" },
    not_started: { bg: "#F2F3F4", text: "#717D7E", label: "Not Started" },
    rejected: { bg: "#FDEDEC", text: "#C0392B", label: "Rejected" },
  };

  const cfg = config[status] ?? config.pending;

  return (
    <View style={[styles.badge, { backgroundColor: cfg.bg }, size === "md" && styles.badgeMd]}>
      <Text style={[styles.text, { color: cfg.text }, size === "md" && styles.textMd]}>
        {cfg.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeMd: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  text: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
  textMd: {
    fontSize: 13,
  },
});
