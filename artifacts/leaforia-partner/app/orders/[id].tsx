import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppData } from "@/context/AppDataContext";
import { StatusBadge } from "@/components/StatusBadge";
import { useColors } from "@/hooks/useColors";
import type { Order, OrderStatus } from "@/constants/mockData";

const STATUS_FLOW: Record<OrderStatus, OrderStatus | null> = {
  new: "accepted",
  accepted: "preparing",
  preparing: "dispatched",
  dispatched: "delivered",
  delivered: null,
  cancelled: null,
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Accept Order",
  accepted: "Mark Preparing",
  preparing: "Mark Dispatched",
  dispatched: "Mark Delivered",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrderDetailScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders, updateOrderStatus } = useAppData();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.mutedForeground }]}>Order not found</Text>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text style={[styles.backLink, { color: colors.primary }]}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const nextStatus = STATUS_FLOW[order.status];

  const handleStatusUpdate = async () => {
    if (!nextStatus) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    updateOrderStatus(order.id, nextStatus);
  };

  const handleReject = () => {
    Alert.alert("Reject Order", "Are you sure you want to reject this order?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reject",
        style: "destructive",
        onPress: async () => {
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          updateOrderStatus(order.id, "cancelled");
        },
      },
    ]);
  };

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>{order.orderNumber}</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 100 }]}>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardRow}>
            <Text style={[styles.cardLabel, { color: colors.mutedForeground }]}>Status</Text>
            <StatusBadge status={order.status} size="md" />
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.cardRow}>
            <Text style={[styles.cardLabel, { color: colors.mutedForeground }]}>Customer</Text>
            <Text style={[styles.cardValue, { color: colors.foreground }]}>{order.customerName}</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.cardRow}>
            <Text style={[styles.cardLabel, { color: colors.mutedForeground }]}>Phone</Text>
            <View style={styles.phoneRow}>
              <Text style={[styles.cardValue, { color: colors.foreground }]}>{order.customerPhone}</Text>
              <View style={[styles.callBtn, { backgroundColor: colors.secondary }]}>
                <Feather name="phone" size={14} color={colors.primary} />
              </View>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.cardRowColumn}>
            <Text style={[styles.cardLabel, { color: colors.mutedForeground }]}>Delivery Address</Text>
            <Text style={[styles.addressText, { color: colors.foreground }]}>{order.address}</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.cardRow}>
            <Text style={[styles.cardLabel, { color: colors.mutedForeground }]}>Payment</Text>
            <StatusBadge status={order.paymentStatus} />
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.itemsTitle, { color: colors.foreground }]}>Order Items</Text>
          {order.items.map((item, i) => (
            <View key={i} style={styles.itemRow}>
              <View style={[styles.itemQty, { backgroundColor: colors.secondary }]}>
                <Text style={[styles.itemQtyText, { color: colors.primary }]}>×{item.quantity}</Text>
              </View>
              <Text style={[styles.itemName, { color: colors.foreground }]}>{item.productName}</Text>
              <Text style={[styles.itemPrice, { color: colors.foreground }]}>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </Text>
            </View>
          ))}
          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.mutedForeground }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.foreground }]}>
              ₹{order.total.toLocaleString("en-IN")}
            </Text>
          </View>
        </View>

        {order.rating != null && (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.itemsTitle, { color: colors.foreground }]}>Customer Feedback</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Feather key={i} name="star" size={18} color={i <= order.rating! ? "#F5A623" : "#D5D8DC"} />
              ))}
              <Text style={[styles.ratingNum, { color: colors.foreground }]}>{order.rating}/5</Text>
            </View>
            {order.review && (
              <Text style={[styles.reviewText, { color: colors.mutedForeground }]}>{order.review}</Text>
            )}
          </View>
        )}
      </ScrollView>

      {(order.status !== "delivered" && order.status !== "cancelled") && (
        <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: insets.bottom + 12 }]}>
          {order.status === "new" && (
            <TouchableOpacity
              style={[styles.rejectBtn, { borderColor: colors.destructive }]}
              onPress={handleReject}
              activeOpacity={0.8}
            >
              <Text style={[styles.rejectText, { color: colors.destructive }]}>Reject</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.primary, flex: 1 }]}
            onPress={handleStatusUpdate}
            activeOpacity={0.85}
          >
            <Text style={styles.actionText}>{STATUS_LABELS[order.status]}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  notFoundText: { fontSize: 16, fontFamily: "Inter_400Regular" },
  backLink: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  scroll: { padding: 16, gap: 12 },
  card: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  cardRowColumn: { paddingHorizontal: 16, paddingVertical: 13, gap: 6 },
  cardLabel: { fontSize: 13, fontFamily: "Inter_400Regular" },
  cardValue: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  phoneRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  callBtn: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  addressText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  divider: { height: 1, marginHorizontal: 16 },
  itemsTitle: { fontSize: 15, fontFamily: "Inter_700Bold", padding: 16, paddingBottom: 12 },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  itemQty: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  itemQtyText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  itemName: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  itemPrice: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    marginTop: 4,
  },
  totalLabel: { fontSize: 14, fontFamily: "Inter_500Medium" },
  totalValue: { fontSize: 18, fontFamily: "Inter_700Bold" },
  starsRow: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 16, marginBottom: 8 },
  ratingNum: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginLeft: 4 },
  reviewText: { paddingHorizontal: 16, paddingBottom: 16, fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
    borderTopWidth: 1,
  },
  rejectBtn: {
    width: 90,
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  rejectText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  actionBtn: {
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
});
