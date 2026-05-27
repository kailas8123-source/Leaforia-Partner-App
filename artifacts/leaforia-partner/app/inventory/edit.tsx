import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppData } from "@/context/AppDataContext";
import { useColors } from "@/hooks/useColors";

const CATEGORIES = ["Indoor Plants", "Outdoor Plants", "Flowering Plants", "Succulents", "Accessories"];

export default function EditProductScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, updateProduct, addProduct } = useAppData();

  const existing = id ? products.find((p) => p.id === id) : null;
  const isNew = !existing;

  const [name, setName] = useState(existing?.name ?? "");
  const [category, setCategory] = useState(existing?.category ?? CATEGORIES[0]);
  const [price, setPrice] = useState(existing?.price.toString() ?? "");
  const [stock, setStock] = useState(existing?.stock.toString() ?? "");
  const [description, setDescription] = useState(existing?.description ?? "");
  const [inStock, setInStock] = useState(existing?.inStock ?? true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Product name is required";
    if (!price || isNaN(Number(price)) || Number(price) <= 0) e.price = "Enter a valid price";
    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) e.stock = "Enter a valid stock count";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (isNew) {
      addProduct({
        name: name.trim(),
        category,
        price: Number(price),
        stock: Number(stock),
        inStock,
        description: description.trim(),
        image: "plant",
      });
    } else {
      updateProduct(existing!.id, {
        name: name.trim(),
        category,
        price: Number(price),
        stock: Number(stock),
        inStock,
        description: description.trim(),
      });
    }
    router.back();
  };

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>{isNew ? "Add Product" : "Edit Product"}</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 100 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.imageArea, { backgroundColor: colors.secondary }]}>
          <Feather name="camera" size={32} color={colors.mutedForeground} />
          <Text style={[styles.imageHint, { color: colors.mutedForeground }]}>Tap to add photo</Text>
        </View>

        <Field label="Product Name" value={name} onChange={setName} placeholder="e.g. Peace Lily" error={errors.name} colors={colors} />
        <Field label="Price (₹)" value={price} onChange={setPrice} placeholder="0" keyboardType="number-pad" error={errors.price} colors={colors} />
        <Field label="Stock Count" value={stock} onChange={setStock} placeholder="0" keyboardType="number-pad" error={errors.stock} colors={colors} />

        <View style={styles.fieldBlock}>
          <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: category === cat ? colors.primary : colors.secondary,
                    borderColor: category === cat ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setCategory(cat)}
                activeOpacity={0.8}
              >
                <Text style={[styles.catChipText, { color: category === cat ? "#fff" : colors.foreground }]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Field
          label="Description"
          value={description}
          onChange={setDescription}
          placeholder="Describe the product..."
          multiline
          colors={colors}
        />

        <View style={[styles.stockToggleRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Mark as In Stock</Text>
          <TouchableOpacity
            style={[styles.toggle, { backgroundColor: inStock ? colors.primary : colors.border }]}
            onPress={() => setInStock((v) => !v)}
            activeOpacity={0.8}
          >
            <View style={[styles.toggleThumb, { left: inStock ? 18 : 2 }]} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity
          style={[styles.cancelBtn, { borderColor: colors.border }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={[styles.cancelText, { color: colors.foreground }]}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: colors.primary, flex: 1 }]}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Text style={styles.saveText}>{isNew ? "Add Product" : "Save Changes"}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

function Field({ label, value, onChange, placeholder, multiline, keyboardType, error, colors }: any) {
  return (
    <View style={styles.fieldBlock}>
      <Text style={[styles.fieldLabel, { color: colors.foreground }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        multiline={multiline}
        keyboardType={keyboardType ?? "default"}
        style={[{
          backgroundColor: colors.card,
          borderColor: error ? colors.destructive : colors.border,
          borderWidth: 1.5,
          borderRadius: 10,
          paddingHorizontal: 14,
          paddingVertical: 12,
          fontSize: 15,
          fontFamily: "Inter_400Regular",
          color: colors.foreground,
          minHeight: multiline ? 80 : undefined,
          textAlignVertical: multiline ? "top" : undefined,
        }]}
      />
      {error && <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>}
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
  headerTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold" },
  scroll: { padding: 16, gap: 4 },
  imageArea: {
    height: 160,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    gap: 8,
  },
  imageHint: { fontSize: 13, fontFamily: "Inter_400Regular" },
  fieldBlock: { marginBottom: 16 },
  fieldLabel: { fontSize: 13, fontFamily: "Inter_500Medium", marginBottom: 6 },
  errorText: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 4 },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  catChipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  stockToggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 8,
  },
  toggle: { width: 40, height: 24, borderRadius: 12, position: "relative" },
  toggleThumb: {
    position: "absolute",
    top: 3,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#fff",
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
    borderTopWidth: 1,
  },
  cancelBtn: {
    width: 90,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  saveBtn: {
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  saveText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
});
