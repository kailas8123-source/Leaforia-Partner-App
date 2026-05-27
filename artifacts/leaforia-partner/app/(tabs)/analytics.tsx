import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useAppData } from "@/context/AppDataContext";
import { BarChart } from "@/components/BarChart";
import { TransactionItem } from "@/components/TransactionItem";
import { SectionHeader } from "@/components/SectionHeader";
import { MetricCard } from "@/components/MetricCard";
import { useColors } from "@/hooks/useColors";
import { WEEKLY_EARNINGS, MONTHLY_EARNINGS } from "@/constants/mockData";

const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_LABELS = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];

export default function AnalyticsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();
  const { transactions, orders, products } = useAppData();
  const [period, setPeriod] = useState<"week" | "month">("week");

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const deliveredOrders = orders.filter((o) => o.status === "delivered");
  const avgOrderValue = deliveredOrders.length
    ? Math.round(deliveredOrders.reduce((s, o) => s + o.total, 0) / deliveredOrders.length)
    : 0;
  const ratedOrders = deliveredOrders.filter((o) => o.rating);
  const avgRating = ratedOrders.length
    ? (ratedOrders.reduce((s, o) => s + (o.rating ?? 0), 0) / ratedOrders.length).toFixed(1)
    : "-";

  const chartData = period === "week" ? WEEKLY_EARNINGS : MONTHLY_EARNINGS;
  const chartLabels = period === "week" ? WEEK_LABELS : MONTH_LABELS;
  const totalEarnings = chartData.reduce((s, v) => s + v, 0);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Analytics</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 90 }]}
      >
        <View style={[styles.walletCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.walletLabel}>Wallet Balance</Text>
          <Text style={styles.walletAmount}>
            ₹{(profile?.walletBalance ?? 0).toLocaleString("en-IN")}
          </Text>
          <View style={styles.walletActions}>
            <TouchableOpacity style={[styles.walletBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]} activeOpacity={0.8}>
              <Feather name="arrow-up-right" size={16} color="#fff" />
              <Text style={styles.walletBtnText}>Withdraw</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.walletBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]} activeOpacity={0.8}>
              <Feather name="file-text" size={16} color="#fff" />
              <Text style={styles.walletBtnText}>Statement</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.metricsRow}>
          <MetricCard label="Avg Order Value" value={`₹${avgOrderValue}`} icon="trending-up" />
          <MetricCard label="Avg Rating" value={avgRating} icon="star" iconColor="#F5A623" />
          <MetricCard label="Total Orders" value={orders.length} icon="package" />
        </View>

        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={[styles.chartTitle, { color: colors.foreground }]}>Revenue</Text>
              <Text style={[styles.chartTotal, { color: colors.primary }]}>
                ₹{totalEarnings.toLocaleString("en-IN")}
              </Text>
            </View>
            <View style={[styles.periodPills, { backgroundColor: colors.secondary }]}>
              {(["week", "month"] as const).map((p) => (
                <TouchableOpacity
                  key={p}
                  style={[styles.periodPill, period === p && { backgroundColor: colors.card }]}
                  onPress={() => setPeriod(p)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.periodText, { color: period === p ? colors.foreground : colors.mutedForeground }]}>
                    {p === "week" ? "7 Days" : "6 Months"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <BarChart data={chartData} labels={chartLabels} height={140} />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Top Selling Products" />
          {products
            .sort((a, b) => b.sold - a.sold)
            .slice(0, 5)
            .map((p, i) => (
              <View key={p.id} style={[styles.topProduct, { borderBottomColor: colors.border }]}>
                <Text style={[styles.topRank, { color: colors.mutedForeground }]}>#{i + 1}</Text>
                <View style={styles.topInfo}>
                  <Text style={[styles.topName, { color: colors.foreground }]}>{p.name}</Text>
                  <Text style={[styles.topCat, { color: colors.mutedForeground }]}>{p.category}</Text>
                </View>
                <View style={styles.topRight}>
                  <Text style={[styles.topSold, { color: colors.foreground }]}>{p.sold}</Text>
                  <Text style={[styles.topSoldLabel, { color: colors.mutedForeground }]}>sold</Text>
                </View>
              </View>
            ))}
        </View>

        <View style={styles.section}>
          <SectionHeader title="Recent Transactions" />
          <View style={[styles.txnCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {transactions.slice(0, 8).map((t) => (
              <TransactionItem key={t.id} transaction={t} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  title: { fontSize: 26, fontFamily: "Inter_700Bold" },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  walletCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  walletLabel: { color: "rgba(255,255,255,0.8)", fontSize: 13, fontFamily: "Inter_500Medium", marginBottom: 4 },
  walletAmount: { color: "#fff", fontSize: 34, fontFamily: "Inter_700Bold", marginBottom: 16 },
  walletActions: { flexDirection: "row", gap: 10 },
  walletBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  walletBtnText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
  metricsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  chartCard: { borderRadius: 14, padding: 16, borderWidth: 1, marginBottom: 24 },
  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  chartTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  chartTotal: { fontSize: 22, fontFamily: "Inter_700Bold" },
  periodPills: { flexDirection: "row", borderRadius: 8, padding: 2 },
  periodPill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  periodText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  section: { marginBottom: 24 },
  topProduct: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  topRank: { width: 24, fontSize: 13, fontFamily: "Inter_700Bold", textAlign: "center" },
  topInfo: { flex: 1 },
  topName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  topCat: { fontSize: 12, fontFamily: "Inter_400Regular" },
  topRight: { alignItems: "flex-end" },
  topSold: { fontSize: 16, fontFamily: "Inter_700Bold" },
  topSoldLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  txnCard: { borderRadius: 14, paddingHorizontal: 16, borderWidth: 1 },
});
