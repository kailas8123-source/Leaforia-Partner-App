import React, { useState } from "react";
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
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { StatusBadge } from "@/components/StatusBadge";
import { useColors } from "@/hooks/useColors";

export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, logout } = useAuth();
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifPayouts, setNotifPayouts] = useState(true);
  const [notifLowStock, setNotifLowStock] = useState(true);
  const [notifPromos, setNotifPromos] = useState(false);

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: async () => { await logout(); router.replace("/(auth)/login"); } },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 90 }]}>
        <View style={[styles.profileCard, { backgroundColor: colors.primary }]}>
          <View style={styles.profileAvatar}>
            <Text style={styles.avatarText}>
              {(profile?.shopName || profile?.name || "L").charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.shopName}>{profile?.shopName || "Your Shop"}</Text>
          <Text style={styles.ownerName}>{profile?.name || profile?.phone}</Text>
          <View style={styles.ratingRow}>
            <Feather name="star" size={14} color="#F5A623" />
            <Text style={styles.ratingText}>{profile?.rating ?? 4.6}</Text>
            <Text style={styles.ratingOrders}>· {profile?.totalOrders ?? 0} orders</Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Account</Text>
          <SettingRow icon="phone" label="Phone" value={profile?.phone} colors={colors} />
          <SettingRow icon="mail" label="Email" value={profile?.email || "Not set"} onPress={() => {}} colors={colors} />
          <SettingRow icon="map-pin" label="Address" value={profile?.address || "Not set"} onPress={() => {}} colors={colors} />
          <SettingRow icon="briefcase" label="Bank Account" value={profile?.bankAccountLast4 ? `****${profile.bankAccountLast4}` : "Not linked"} onPress={() => {}} colors={colors} />
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>KYC Status</Text>
          <View style={styles.kycRow}>
            <View style={styles.kycInfo}>
              <Feather name="shield" size={18} color={profile?.kycStatus === "approved" ? "#27AE60" : colors.warning} />
              <View>
                <Text style={[styles.kycLabel, { color: colors.foreground }]}>KYC Verification</Text>
                <Text style={[styles.kycSub, { color: colors.mutedForeground }]}>
                  {profile?.kycStatus === "pending" ? "Documents under review" :
                   profile?.kycStatus === "approved" ? "Verified" :
                   "Upload documents to start selling"}
                </Text>
              </View>
            </View>
            <StatusBadge status={profile?.kycStatus ?? "not_started"} />
          </View>
          {profile?.kycStatus !== "approved" && (
            <TouchableOpacity
              style={[styles.kycBtn, { backgroundColor: colors.secondary }]}
              onPress={() => router.push("/(auth)/onboarding")}
              activeOpacity={0.8}
            >
              <Text style={[styles.kycBtnText, { color: colors.primary }]}>Complete KYC</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Notifications</Text>
          <ToggleRow label="New Orders" value={notifOrders} onChange={setNotifOrders} colors={colors} />
          <ToggleRow label="Payouts" value={notifPayouts} onChange={setNotifPayouts} colors={colors} />
          <ToggleRow label="Low Stock Alerts" value={notifLowStock} onChange={setNotifLowStock} colors={colors} />
          <ToggleRow label="Promotions" value={notifPromos} onChange={setNotifPromos} colors={colors} last />
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Manage</Text>
          <SettingRow icon="tag" label="Promotions & Offers" onPress={() => router.push("/promotions")} colors={colors} />
          <SettingRow icon="star" label="Ratings & Reviews" onPress={() => router.push("/reviews")} colors={colors} />
          <SettingRow icon="help-circle" label="Help & Support" onPress={() => router.push("/support")} colors={colors} last />
        </View>

        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: "#FDEDEC", borderColor: colors.destructive + "40" }]}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Feather name="log-out" size={18} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>Leaforia Partner v1.0.0</Text>
      </ScrollView>
    </View>
  );
}

function SettingRow({ icon, label, value, onPress, last, colors }: any) {
  return (
    <TouchableOpacity
      style={[styles.settingRow, !last && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
    >
      <View style={[styles.settingIcon, { backgroundColor: colors.secondary }]}>
        <Feather name={icon} size={15} color={colors.primary} />
      </View>
      <Text style={[styles.settingLabel, { color: colors.foreground }]}>{label}</Text>
      <View style={styles.settingRight}>
        {value && <Text style={[styles.settingValue, { color: colors.mutedForeground }]} numberOfLines={1}>{value}</Text>}
        {onPress && <Feather name="chevron-right" size={16} color={colors.mutedForeground} />}
      </View>
    </TouchableOpacity>
  );
}

function ToggleRow({ label, value, onChange, last, colors }: any) {
  return (
    <View style={[styles.settingRow, !last && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
      <Text style={[styles.settingLabel, { color: colors.foreground, flex: 1 }]}>{label}</Text>
      <TouchableOpacity
        style={[styles.toggle, { backgroundColor: value ? colors.primary : colors.border }]}
        onPress={() => onChange(!value)}
        activeOpacity={0.8}
      >
        <View style={[styles.toggleThumb, { left: value ? 18 : 2 }]} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  title: { fontSize: 26, fontFamily: "Inter_700Bold" },
  scroll: { paddingHorizontal: 16, paddingTop: 16, gap: 14 },
  profileCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 4,
  },
  profileAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: { color: "#fff", fontSize: 32, fontFamily: "Inter_700Bold" },
  shopName: { color: "#fff", fontSize: 20, fontFamily: "Inter_700Bold", marginBottom: 2 },
  ownerName: { color: "rgba(255,255,255,0.8)", fontSize: 14, fontFamily: "Inter_400Regular", marginBottom: 8 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { color: "#fff", fontSize: 14, fontFamily: "Inter_600SemiBold" },
  ratingOrders: { color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "Inter_400Regular" },
  section: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  sectionTitle: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.8, padding: 14, paddingBottom: 4, textTransform: "uppercase" },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  settingLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  settingRight: { flexDirection: "row", alignItems: "center", gap: 4, maxWidth: 140 },
  settingValue: { fontSize: 13, fontFamily: "Inter_400Regular" },
  kycRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12, gap: 12 },
  kycInfo: { flex: 1, flexDirection: "row", gap: 10, alignItems: "flex-start" },
  kycLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  kycSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  kycBtn: {
    margin: 14,
    marginTop: 4,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  kycBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  toggle: { width: 40, height: 24, borderRadius: 12, position: "relative" },
  toggleThumb: {
    position: "absolute",
    top: 3,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#fff",
  },
  logoutBtn: {
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
  },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  version: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 4 },
});
