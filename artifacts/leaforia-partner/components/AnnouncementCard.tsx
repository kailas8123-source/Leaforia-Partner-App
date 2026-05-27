import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { Announcement } from "@/constants/mockData";

const typeConfig = {
  promo: { icon: "tag" as const, bg: "#FFF3E0", text: "#E65100" },
  info: { icon: "info" as const, bg: "#E3F2FD", text: "#1565C0" },
  alert: { icon: "alert-triangle" as const, bg: "#FFF8E1", text: "#F57F17" },
  tip: { icon: "star" as const, bg: "#E8F5E9", text: "#2E7D32" },
};

interface Props {
  announcement: Announcement;
}

export function AnnouncementCard({ announcement }: Props) {
  const colors = useColors();
  const cfg = typeConfig[announcement.type];

  return (
    <View style={[styles.card, { backgroundColor: cfg.bg, borderColor: cfg.text + "30" }]}>
      <View style={[styles.iconWrap, { backgroundColor: cfg.text + "20" }]}>
        <Feather name={cfg.icon} size={15} color={cfg.text} />
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.foreground }]}>{announcement.title}</Text>
        <Text style={[styles.text, { color: colors.mutedForeground }]} numberOfLines={2}>
          {announcement.body}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    gap: 10,
    marginBottom: 8,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  body: { flex: 1 },
  title: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 3 },
  text: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 17 },
});
