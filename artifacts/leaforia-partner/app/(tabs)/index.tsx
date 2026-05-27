import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useAppData } from "@/context/AppDataContext";
import { EarningsCard } from "@/components/EarningsCard";
import { MetricCard } from "@/components/MetricCard";
import { OrderCard } from "@/components/OrderCard";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import { KYCBanner } from "@/components/KYCBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";

export default function DashboardScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();
  const { orders, products, announcements } = useAppData();

  const liveOrders = orders.filter((o) => ["new", "accepted", "preparing", "dispatched"].includes(o.status));
  const liveListings = products.filter((p) => p.inStock).length;
  const outOfStock = products.filter((p) => !p.inStock).length;
  const newOrderCount = orders.filter((o) => o.status === "new").length;

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View>
          <Text style={[styles.greeting, { color: colors.mutedForeground }]}>Good morning</Text>
          <Text style={[styles.shopName, { color: colors.foreground }]} numberOfLines={1}>
            {profile?.shopName || profile?.name || "Partner"}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.notifBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => {}}
          activeOpacity={0.7}
        >
          <Feather name="bell" size={20} color={colors.foreground} />
          {newOrderCount > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.accent }]}>
              <Text style={styles.badgeText}>{newOrderCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 90 }]}
      >
        {profile && (profile.kycStatus !== "approved" || profile.profileComplete < 90) && (
          <View style={{ paddingTop: 16 }}>
            <KYCBanner kycStatus={profile.kycStatus} profileComplete={profile.profileComplete} />
          </View>
        )}

        <View style={{ paddingTop: 16, paddingBottom: 4 }}>
          <EarningsCard />
        </View>

        <View style={styles.metricsRow}>
          <MetricCard
            label="Live Listings"
            value={liveListings}
            icon="package"
            subtitle={outOfStock > 0 ? `${outOfStock} out of stock` : undefined}
          />
          <MetricCard
            label="Active Orders"
            value={liveOrders.length}
            icon="shopping-bag"
            iconColor={colors.accent}
            subtitle={newOrderCount > 0 ? `${newOrderCount} new` : undefined}
          />
          <MetricCard
            label="Wallet"
            value={`₹${((profile?.walletBalance ?? 0) / 1000).toFixed(1)}k`}
            icon="credit-card"
            iconColor="#2980B9"
          />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Live Orders" action="View All" onAction={() => router.push("/(tabs)/orders")} />
          {liveOrders.length === 0 ? (
            <View style={[styles.empty, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name="shopping-bag" size={28} color={colors.mutedForeground} />
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No active orders</Text>
            </View>
          ) : (
            liveOrders.slice(0, 3).map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onPress={() => router.push({ pathname: "/orders/[id]", params: { id: order.id } })}
              />
            ))
          )}
        </View>

        <View style={styles.section}>
          <SectionHeader title="Announcements" action="More" onAction={() => {}} />
          {announcements.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </View>

        <View style={styles.section}>
          <SectionHeader title="Quick Actions" />
          <View style={styles.actionsGrid}>
            {[
              { label: "Add Product", icon: "plus-circle" as const, route: "/inventory/edit" as const, color: colors.primary },
              { label: "Promotions", icon: "tag" as const, route: "/promotions" as const, color: "#E65100" },
              { label: "Reviews", icon: "star" as const, route: "/reviews" as const, color: "#F5A623" },
              { label: "Support", icon: "help-circle" as const, route: "/support" as const, color: "#2980B9" },
            ].map((item) => (
              <TouchableOpacity
                key={item.label}
                style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => router.push(item.route as any)}
                activeOpacity={0.75}
              >
                <View style={[styles.actionIcon, { backgroundColor: item.color + "18" }]}>
                  <Feather name={item.icon} size={20} color={item.color} />
                </View>
                <Text style={[styles.actionLabel, { color: colors.foreground }]}>{item.label}</Text>
              </TouchableOpacity>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  greeting: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 2 },
  shopName: { fontSize: 20, fontFamily: "Inter_700Bold", maxWidth: 240 },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 10, fontFamily: "Inter_700Bold" },
  scroll: { paddingHorizontal: 16 },
  metricsRow: { flexDirection: "row", gap: 8, marginTop: 16, marginBottom: 8 },
  section: { marginTop: 24 },
  empty: {
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
    gap: 8,
  },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  actionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  actionBtn: {
    width: "47.5%",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    gap: 10,
  },
  actionIcon: { width: 40, height: 40, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
