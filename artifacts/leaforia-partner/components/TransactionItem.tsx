import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { Transaction } from "@/constants/mockData";

interface Props {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: Props) {
  const colors = useColors();
  const isCredit = transaction.type === "credit";

  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: isCredit ? "#E9F7EF" : "#FDEDEC" }]}>
        <Feather name={isCredit ? "arrow-down-left" : "arrow-up-right"} size={16} color={isCredit ? "#27AE60" : "#E74C3C"} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.desc, { color: colors.foreground }]} numberOfLines={1}>
          {transaction.description}
        </Text>
        <Text style={[styles.date, { color: colors.mutedForeground }]}>{formatDate(transaction.date)}</Text>
      </View>
      <Text style={[styles.amount, { color: isCredit ? "#27AE60" : "#E74C3C" }]}>
        {isCredit ? "+" : "-"}₹{transaction.amount.toLocaleString("en-IN")}
      </Text>
    </View>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  desc: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  amount: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
});
