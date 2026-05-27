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
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppData } from "@/context/AppDataContext";
import { useColors } from "@/hooks/useColors";

export default function PromotionsScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { promotions, products } = useAppData();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.foreground }]}>Promotions</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}>
        <TouchableOpacity
          style={[styles.createBtn, { backgroundColor: colors.primary }]}
          activeOpacity={0.85}
        >
          <Feather name="plus" size={18} color="#fff" />
          <Text style={styles.createBtnText}>Create New Offer</Text>
        </TouchableOpacity>

        {promotions.map((promo) => {
          const promoProducts = products.filter((p) => promo.productIds.includes(p.id));
          const convRate = promo.views > 0 ? ((promo.conversions / promo.views) * 100).toFixed(1) : "0";
          return (
            <View key={promo.id} style={[styles.promoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.promoHeader}>
                <View style={styles.promoTitleRow}>
                  <Text style={[styles.promoTitle, { color: colors.foreground }]}>{promo.title}</Text>
                  <View style={[styles.promoBadge, { backgroundColor: promo.active ? "#E9F7EF" : "#F2F3F4" }]}>
                    <Text style={[styles.promoBadgeText, { color: promo.active ? "#27AE60" : "#717D7E" }]}>
                      {promo.active ? "Active" : "Ended"}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.promoDiscount, { color: colors.primary }]}>
                  {promo.discountType === "percentage" ? `${promo.discountValue}% off` : `₹${promo.discountValue} off`}
                </Text>
                <Text style={[styles.promoDates, { color: colors.mutedForeground }]}>
                  {promo.startDate} → {promo.endDate}
                </Text>
              </View>

              <View style={[styles.promoDivider, { backgroundColor: colors.border }]} />

              <View style={styles.promoStats}>
                <View style={styles.promoStat}>
                  <Feather name="eye" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.promoStatValue, { color: colors.foreground }]}>{promo.views.toLocaleString()}</Text>
                  <Text style={[styles.promoStatLabel, { color: colors.mutedForeground }]}>Views</Text>
                </View>
                <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
                <View style={styles.promoStat}>
                  <Feather name="shopping-cart" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.promoStatValue, { color: colors.foreground }]}>{promo.conversions}</Text>
                  <Text style={[styles.promoStatLabel, { color: colors.mutedForeground }]}>Conversions</Text>
                </View>
                <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
                <View style={styles.promoStat}>
                  <Feather name="percent" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.promoStatValue, { color: colors.foreground }]}>{convRate}%</Text>
                  <Text style={[styles.promoStatLabel, { color: colors.mutedForeground }]}>Conv. Rate</Text>
                </View>
              </View>

              <View style={[styles.promoDivider, { backgroundColor: colors.border }]} />

              <View style={styles.promoProducts}>
                <Text style={[styles.promoProductsLabel, { color: colors.mutedForeground }]}>
                  Applied to {promoProducts.length} product{promoProducts.length !== 1 ? "s" : ""}
                </Text>
                <View style={styles.productTags}>
                  {promoProducts.slice(0, 3).map((p) => (
                    <View key={p.id} style={[styles.productTag, { backgroundColor: colors.secondary }]}>
                      <Text style={[styles.productTagText, { color: colors.primary }]}>{p.name}</Text>
                    </View>
                  ))}
                  {promoProducts.length > 3 && (
                    <View style={[styles.productTag, { backgroundColor: colors.secondary }]}>
                      <Text style={[styles.productTagText, { color: colors.mutedForeground }]}>+{promoProducts.length - 3}</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          );
        })}

        <View style={[styles.adSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.adTitle, { color: colors.foreground }]}>Advertising Slots</Text>
          <Text style={[styles.adDesc, { color: colors.mutedForeground }]}>
            Boost your products in search results and category pages
          </Text>
          {[
            { name: "Featured Listing", desc: "Top placement in category", price: "₹499/week", reach: "~2,000 views" },
            { name: "Banner Ad", desc: "Homepage banner placement", price: "₹1,499/week", reach: "~8,000 views" },
          ].map((slot) => (
            <View key={slot.name} style={[styles.adSlot, { borderColor: colors.border }]}>
              <View style={styles.adSlotInfo}>
                <Text style={[styles.adSlotName, { color: colors.foreground }]}>{slot.name}</Text>
                <Text style={[styles.adSlotDesc, { color: colors.mutedForeground }]}>{slot.desc}</Text>
                <Text style={[styles.adSlotReach, { color: colors.primary }]}>{slot.reach}</Text>
              </View>
              <TouchableOpacity style={[styles.adSlotBtn, { borderColor: colors.primary }]} activeOpacity={0.8}>
                <Text style={[styles.adSlotBtnText, { color: colors.primary }]}>{slot.price}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 18, fontFamily: "Inter_700Bold" },
  scroll: { padding: 16, gap: 14 },
  createBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 14,
    paddingVertical: 14,
  },
  createBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  promoCard: { borderRadius: 14, borderWidth: 1 },
  promoHeader: { padding: 16, gap: 4 },
  promoTitleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  promoTitle: { fontSize: 15, fontFamily: "Inter_700Bold", flex: 1 },
  promoBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  promoBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  promoDiscount: { fontSize: 18, fontFamily: "Inter_700Bold" },
  promoDates: { fontSize: 12, fontFamily: "Inter_400Regular" },
  promoDivider: { height: 1 },
  promoStats: { flexDirection: "row", paddingVertical: 12 },
  promoStat: { flex: 1, alignItems: "center", gap: 4 },
  promoStatValue: { fontSize: 16, fontFamily: "Inter_700Bold" },
  promoStatLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  statDivider: { width: 1, marginVertical: 4 },
  promoProducts: { padding: 14, gap: 8 },
  promoProductsLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  productTags: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  productTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  productTagText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  adSection: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 12 },
  adTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  adDesc: { fontSize: 13, fontFamily: "Inter_400Regular" },
  adSlot: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 12,
  },
  adSlotInfo: { flex: 1, gap: 2 },
  adSlotName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  adSlotDesc: { fontSize: 12, fontFamily: "Inter_400Regular" },
  adSlotReach: { fontSize: 12, fontFamily: "Inter_500Medium" },
  adSlotBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  adSlotBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
});
