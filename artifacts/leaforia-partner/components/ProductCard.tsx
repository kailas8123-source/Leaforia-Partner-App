import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { Product } from "@/constants/mockData";

interface Props {
  product: Product;
  onPress: () => void;
  onToggleStock: () => void;
  onTranslate?: () => void;
}

export function ProductCard({ product, onPress, onToggleStock, onTranslate }: Props) {
  const colors = useColors();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[styles.imageArea, { backgroundColor: colors.secondary }]}>
        <Feather
          name={product.image === "pot" ? "circle" : product.image === "box" ? "package" : "feather"}
          size={32}
          color={colors.primary}
        />
        {!product.inStock && (
          <View style={styles.outBadge}>
            <Text style={styles.outText}>Out</Text>
          </View>
        )}
        {onTranslate && (
          <TouchableOpacity
            style={[styles.translateBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={(e) => { e.stopPropagation(); onTranslate(); }}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={{ fontSize: 11 }}>🌐</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={[styles.category, { color: colors.mutedForeground }]}>{product.category}</Text>

        <View style={styles.row}>
          <Text style={[styles.price, { color: colors.foreground }]}>₹{product.price}</Text>
          <View style={styles.stockRow}>
            <View
              style={[
                styles.stockDot,
                { backgroundColor: product.stock <= 5 ? colors.warning : colors.success },
              ]}
            />
            <Text style={[styles.stockText, { color: colors.mutedForeground }]}>
              {product.stock === 0 ? "0" : product.stock <= 5 ? `Low: ${product.stock}` : product.stock}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.toggleBtn,
            {
              backgroundColor: product.inStock ? "#E9F7EF" : "#FDEDEC",
              borderColor: product.inStock ? "#27AE60" : "#E74C3C",
            },
          ]}
          onPress={onToggleStock}
          activeOpacity={0.8}
        >
          <Text style={[styles.toggleText, { color: product.inStock ? "#27AE60" : "#E74C3C" }]}>
            {product.inStock ? "In Stock" : "Out of Stock"}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    flex: 1,
    margin: 5,
  },
  imageArea: {
    height: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  outBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#E74C3C",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  outText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  translateBtn: {
    position: "absolute",
    top: 8,
    left: 8,
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: 10,
    gap: 4,
  },
  name: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 17,
  },
  category: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  price: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  stockRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  stockDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  stockText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  toggleBtn: {
    borderRadius: 6,
    paddingVertical: 5,
    alignItems: "center",
    borderWidth: 1,
    marginTop: 6,
  },
  toggleText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
});
