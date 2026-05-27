import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { CatalogPlant } from "@/constants/mockData";

const DEMO_SCANS: { barcode: string; plantId: string; label: string; emoji: string }[] = [
  { barcode: "8906002652611", plantId: "c1", label: "Money Plant", emoji: "🪴" },
  { barcode: "8906012480017", plantId: "c2", label: "Snake Plant", emoji: "🌿" },
  { barcode: "8901030940025", plantId: "c10", label: "Monstera", emoji: "🌿" },
  { barcode: "8906078540019", plantId: "c4", label: "Aloe Vera", emoji: "🌵" },
  { barcode: "8901396310215", plantId: "c5", label: "Rose", emoji: "🌹" },
  { barcode: "8906099260023", plantId: "c6", label: "Tulsi", emoji: "🌱" },
];

interface Props {
  visible: boolean;
  catalog: CatalogPlant[];
  onScan: (plant: CatalogPlant) => void;
  onClose: () => void;
}

export function BarcodeScannerModal({ visible, catalog, onScan, onClose }: Props) {
  const colors = useColors();
  const scanLine = useRef(new Animated.Value(0)).current;
  const cornerScale = useRef(new Animated.Value(0.95)).current;
  const [scanning, setScanning] = useState(false);
  const [detected, setDetected] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) {
      setDetected(null);
      setScanning(false);
      return;
    }
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLine, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(scanLine, { toValue: 0, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(cornerScale, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(cornerScale, { toValue: 0.95, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, [visible]);

  const handleDemoScan = (demoItem: typeof DEMO_SCANS[0]) => {
    const plant = catalog.find((p) => p.id === demoItem.plantId);
    if (!plant) return;
    setDetected(demoItem.barcode);
    setScanning(true);
    setTimeout(() => {
      onScan(plant);
    }, 900);
  };

  const scanLineTranslate = scanLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 180],
  });

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn} activeOpacity={0.7}>
            <Feather name="arrow-left" size={22} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.foreground }]}>Scan Product Tag</Text>
          <View style={{ width: 36 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <View style={[styles.viewfinderOuter, { backgroundColor: "#000" }]}>
            <View style={styles.viewfinderDark} />
            <View style={styles.viewfinderRow}>
              <View style={styles.viewfinderDark} />
              <Animated.View style={[styles.viewfinder, { transform: [{ scale: cornerScale }] }]}>
                <Corner pos="tl" color={colors.primary} />
                <Corner pos="tr" color={colors.primary} />
                <Corner pos="bl" color={colors.primary} />
                <Corner pos="br" color={colors.primary} />
                <Animated.View
                  style={[
                    styles.scanLine,
                    { backgroundColor: colors.primary },
                    { transform: [{ translateY: scanLineTranslate }] },
                  ]}
                />
                {detected && (
                  <View style={[styles.detectedOverlay, { backgroundColor: colors.primary + "CC" }]}>
                    <Feather name="check-circle" size={32} color="#fff" />
                    <Text style={styles.detectedText}>Detected!</Text>
                    <Text style={styles.detectedBarcode}>{detected}</Text>
                  </View>
                )}
              </Animated.View>
              <View style={styles.viewfinderDark} />
            </View>
            <View style={styles.viewfinderDark} />
          </View>

          <Text style={[styles.hint, { color: colors.mutedForeground }]}>
            Point the camera at a plant tag, pot label, or QR code
          </Text>

          <View style={[styles.demoSection, { borderTopColor: colors.border }]}>
            <View style={styles.demoBadgeRow}>
              <View style={[styles.demoBadge, { backgroundColor: colors.accent + "20", borderColor: colors.accent + "50" }]}>
                <Feather name="zap" size={12} color={colors.accent} />
                <Text style={[styles.demoBadgeText, { color: colors.accent }]}>Demo Mode</Text>
              </View>
              <Text style={[styles.demoSubtitle, { color: colors.mutedForeground }]}>
                Tap any tag below to simulate a scan
              </Text>
            </View>

            <View style={styles.demoGrid}>
              {DEMO_SCANS.map((item) => (
                <TouchableOpacity
                  key={item.barcode}
                  style={[styles.demoCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                  onPress={() => handleDemoScan(item)}
                  activeOpacity={0.75}
                  disabled={scanning}
                >
                  <View style={[styles.demoEmoji, { backgroundColor: colors.secondary }]}>
                    <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
                  </View>
                  <Text style={[styles.demoLabel, { color: colors.foreground }]} numberOfLines={2}>
                    {item.label}
                  </Text>
                  <View style={styles.demoBarcodeRow}>
                    <Feather name="maximize" size={10} color={colors.mutedForeground} />
                    <Text style={[styles.demoBarcodeText, { color: colors.mutedForeground }]}>
                      {item.barcode.slice(-6)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={[styles.tipCard, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
            <Feather name="info" size={16} color={colors.primary} />
            <Text style={[styles.tipText, { color: colors.mutedForeground }]}>
              In the full app, your device camera will automatically scan plant barcodes, QR codes, and nursery tags in real time.
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

function Corner({ pos, color }: { pos: "tl" | "tr" | "bl" | "br"; color: string }) {
  const isTop = pos.startsWith("t");
  const isLeft = pos.endsWith("l");
  return (
    <View
      style={[
        styles.corner,
        isTop ? { top: 0 } : { bottom: 0 },
        isLeft ? { left: 0 } : { right: 0 },
        {
          borderTopWidth: isTop ? 3 : 0,
          borderBottomWidth: !isTop ? 3 : 0,
          borderLeftWidth: isLeft ? 3 : 0,
          borderRightWidth: !isLeft ? 3 : 0,
          borderColor: color,
          borderTopLeftRadius: pos === "tl" ? 8 : 0,
          borderTopRightRadius: pos === "tr" ? 8 : 0,
          borderBottomLeftRadius: pos === "bl" ? 8 : 0,
          borderBottomRightRadius: pos === "br" ? 8 : 0,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "web" ? 80 : 56,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 17, fontFamily: "Inter_700Bold" },
  scroll: { paddingBottom: 40 },

  viewfinderOuter: { height: 280, width: "100%" },
  viewfinderDark: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)" },
  viewfinderRow: { flexDirection: "row", height: 200 },
  viewfinder: {
    width: 200,
    height: 200,
    position: "relative",
    overflow: "hidden",
  },
  corner: { position: "absolute", width: 24, height: 24 },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.85,
  },
  detectedOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  detectedText: { color: "#fff", fontSize: 18, fontFamily: "Inter_700Bold" },
  detectedBarcode: { color: "rgba(255,255,255,0.8)", fontSize: 12, fontFamily: "Inter_400Regular" },

  hint: { textAlign: "center", fontSize: 13, fontFamily: "Inter_400Regular", padding: 16 },

  demoSection: { borderTopWidth: 1, paddingHorizontal: 16, paddingTop: 16 },
  demoBadgeRow: { gap: 6, marginBottom: 14 },
  demoBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  demoBadgeText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  demoSubtitle: { fontSize: 13, fontFamily: "Inter_400Regular" },
  demoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  demoCard: {
    width: "30%",
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    gap: 8,
  },
  demoEmoji: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  demoLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold", textAlign: "center", lineHeight: 16 },
  demoBarcodeRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  demoBarcodeText: { fontSize: 10, fontFamily: "Inter_400Regular" },

  tipCard: {
    margin: 16,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  tipText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
});
