import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  FlatList,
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
import { BarcodeScannerModal } from "@/components/BarcodeScannerModal";
import { useColors } from "@/hooks/useColors";
import {
  LEAFORIA_CATALOG,
  type CatalogPlant,
} from "@/constants/mockData";

type Step = "catalog" | "details";

export default function EditProductScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, updateProduct, addProduct } = useAppData();

  const existing = id ? products.find((p) => p.id === id) : null;
  const isNew = !existing;

  const [step, setStep] = useState<Step>(isNew ? "catalog" : "details");
  const [search, setSearch] = useState("");
  const [selectedPlant, setSelectedPlant] = useState<CatalogPlant | null>(null);

  const [price, setPrice] = useState(existing?.price.toString() ?? "");
  const [stock, setStock] = useState(existing?.stock.toString() ?? "");
  const [inStock, setInStock] = useState(existing?.inStock ?? true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<string>("");
  const [showScanner, setShowScanner] = useState(false);
  const micScale = useRef(new Animated.Value(1)).current;
  const micOpacity = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef<Animated.CompositeAnimation | null>(null);

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const filtered = useMemo(() => {
    if (!search.trim()) return LEAFORIA_CATALOG;
    const q = search.toLowerCase().trim();
    return LEAFORIA_CATALOG.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.aliases.some((a) => a.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }, [search]);

  const startPulse = () => {
    pulseAnim.current?.stop();
    const loop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(micScale, { toValue: 1.3, duration: 600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(micOpacity, { toValue: 0.5, duration: 600, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(micScale, { toValue: 1, duration: 600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(micOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
        ]),
      ])
    );
    pulseAnim.current = loop;
    loop.start();
  };

  const stopPulse = () => {
    pulseAnim.current?.stop();
    micScale.setValue(1);
    micOpacity.setValue(1);
  };

  const handleVoice = () => {
    if (isListening) {
      stopListening();
      return;
    }

    if (Platform.OS === "web") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setVoiceStatus("Voice not supported in this browser");
        setTimeout(() => setVoiceStatus(""), 2500);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = "hi-IN";
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatus("Listening… speak the plant name");
        startPulse();
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results as any[])
          .map((r: any) => r[0].transcript)
          .join("");
        setSearch(transcript);
        if (event.results[0].isFinal) {
          setVoiceStatus(`Heard: "${transcript}"`);
          stopListening();
        }
      };

      recognition.onerror = (event: any) => {
        setVoiceStatus(
          event.error === "no-speech"
            ? "No speech detected. Try again."
            : `Error: ${event.error}`
        );
        stopListening();
      };

      recognition.onend = () => stopListening();

      (window as any).__leaforiaRecognition = recognition;
      recognition.start();
    } else {
      setIsListening(true);
      setVoiceStatus("Listening… speak the plant name");
      startPulse();
      setTimeout(() => {
        setVoiceStatus("Voice search available on device build");
        stopListening();
      }, 2500);
    }
  };

  const stopListening = () => {
    setIsListening(false);
    stopPulse();
    if (Platform.OS === "web" && (window as any).__leaforiaRecognition) {
      try { (window as any).__leaforiaRecognition.stop(); } catch {}
    }
    setTimeout(() => setVoiceStatus(""), 3000);
  };

  useEffect(() => {
    return () => { stopPulse(); };
  }, []);

  const handleSelectPlant = async (plant: CatalogPlant) => {
    await Haptics.selectionAsync();
    setSelectedPlant(plant);
    setPrice(plant.suggestedPrice.toString());
    setStep("details");
  };

  const handleConfirm = async () => {
    const e: Record<string, string> = {};
    if (!price || isNaN(Number(price)) || Number(price) <= 0) e.price = "Enter a valid price";
    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) e.stock = "Enter a valid stock count";
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (isNew && selectedPlant) {
      addProduct({
        name: selectedPlant.name,
        category: selectedPlant.category,
        price: Number(price),
        stock: Number(stock),
        inStock,
        description: "",
        image: "plant",
      });
    } else if (existing) {
      updateProduct(existing.id, {
        price: Number(price),
        stock: Number(stock),
        inStock,
      });
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View
        style={[
          styles.header,
          {
            paddingTop: topInset + 12,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => {
            if (step === "details" && isNew) {
              setStep("catalog");
              setSelectedPlant(null);
            } else {
              router.back();
            }
          }}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          {isNew
            ? step === "catalog"
              ? "Select Plant"
              : "Set Price & Stock"
            : "Edit Product"}
        </Text>
        <View style={{ width: 36 }} />
      </View>

      {step === "catalog" ? (
        <CatalogStep
          search={search}
          setSearch={setSearch}
          filtered={filtered}
          isListening={isListening}
          voiceStatus={voiceStatus}
          micScale={micScale}
          micOpacity={micOpacity}
          onVoice={handleVoice}
          onScan={() => setShowScanner(true)}
          onSelect={handleSelectPlant}
          insets={insets}
          colors={colors}
        />
      ) : (
        <DetailsStep
          plant={selectedPlant}
          existing={existing}
          price={price}
          setPrice={setPrice}
          stock={stock}
          setStock={setStock}
          inStock={inStock}
          setInStock={setInStock}
          errors={errors}
          onSave={handleConfirm}
          onCancel={() => router.back()}
          insets={insets}
          colors={colors}
        />
      )}

      <BarcodeScannerModal
        visible={showScanner}
        catalog={LEAFORIA_CATALOG}
        onScan={(plant) => {
          setShowScanner(false);
          handleSelectPlant(plant);
        }}
        onClose={() => setShowScanner(false)}
      />
    </KeyboardAvoidingView>
  );
}

function CatalogStep({
  search, setSearch, filtered, isListening, voiceStatus,
  micScale, micOpacity, onVoice, onScan, onSelect, insets, colors,
}: any) {
  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.searchArea, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: isListening ? colors.primary : colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search plant name (Hindi / English)…"
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
            autoFocus
          />
          {search.length > 0 && !isListening && (
            <TouchableOpacity onPress={() => setSearch("")} activeOpacity={0.7}>
              <Feather name="x" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={onVoice}
            activeOpacity={0.8}
            style={[styles.micBtn, { backgroundColor: isListening ? colors.primary + "20" : "transparent" }]}
          >
            <Animated.View style={{ transform: [{ scale: micScale }], opacity: micOpacity }}>
              <Feather
                name="mic"
                size={20}
                color={isListening ? colors.primary : colors.mutedForeground}
              />
            </Animated.View>
          </TouchableOpacity>

          <View style={[styles.iconDivider, { backgroundColor: colors.border }]} />

          <TouchableOpacity
            onPress={onScan}
            activeOpacity={0.8}
            style={styles.micBtn}
          >
            <Feather name="maximize" size={20} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        {voiceStatus ? (
          <Text style={[styles.voiceStatus, { color: isListening ? colors.primary : colors.mutedForeground }]}>
            {voiceStatus}
          </Text>
        ) : (
          <Text style={[styles.searchHint, { color: colors.mutedForeground }]}>
            {filtered.length} plants · Tap 🎤 to speak · Tap ⬜ to scan barcode
          </Text>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlantRow plant={item} onSelect={onSelect} colors={colors} />
        )}
        contentContainerStyle={[styles.catalogList, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.noResult}>
            <Text style={styles.noResultEmoji}>🌱</Text>
            <Text style={[styles.noResultTitle, { color: colors.foreground }]}>No plants found</Text>
            <Text style={[styles.noResultSub, { color: colors.mutedForeground }]}>
              Try the name in Hindi or English
            </Text>
          </View>
        }
      />
    </View>
  );
}

function PlantRow({ plant, onSelect, colors }: { plant: CatalogPlant; onSelect: (p: CatalogPlant) => void; colors: any }) {
  return (
    <TouchableOpacity
      style={[styles.plantRow, { borderBottomColor: colors.border }]}
      onPress={() => onSelect(plant)}
      activeOpacity={0.75}
    >
      <View style={[styles.plantEmoji, { backgroundColor: colors.secondary }]}>
        <Text style={styles.plantEmojiText}>{plant.emoji}</Text>
      </View>
      <View style={styles.plantInfo}>
        <Text style={[styles.plantName, { color: colors.foreground }]}>{plant.name}</Text>
        <Text style={[styles.plantCat, { color: colors.mutedForeground }]}>{plant.category}</Text>
      </View>
      <View style={styles.plantRight}>
        <Text style={[styles.plantPrice, { color: colors.primary }]}>
          from ₹{plant.suggestedPrice}
        </Text>
        <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
      </View>
    </TouchableOpacity>
  );
}

function DetailsStep({
  plant, existing, price, setPrice, stock, setStock,
  inStock, setInStock, errors, onSave, onCancel, insets, colors,
}: any) {
  const displayName = plant?.name ?? existing?.name ?? "";
  const displayCat = plant?.category ?? existing?.category ?? "";
  const displayEmoji = plant?.emoji ?? "🌿";

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.detailsScroll, { paddingBottom: insets.bottom + 100 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.selectedPlantCard, { backgroundColor: colors.primary + "14", borderColor: colors.primary + "40" }]}>
          <View style={[styles.selectedEmoji, { backgroundColor: colors.primary + "20" }]}>
            <Text style={{ fontSize: 32 }}>{displayEmoji}</Text>
          </View>
          <View style={styles.selectedInfo}>
            <Text style={[styles.selectedName, { color: colors.primary }]}>{displayName}</Text>
            <Text style={[styles.selectedCat, { color: colors.mutedForeground }]}>{displayCat}</Text>
          </View>
          <View style={[styles.confirmedBadge, { backgroundColor: colors.success + "20" }]}>
            <Feather name="check" size={14} color={colors.success} />
            <Text style={[styles.confirmedText, { color: colors.success }]}>Selected</Text>
          </View>
        </View>

        <View style={styles.fieldsGroup}>
          <Text style={[styles.fieldsGroupTitle, { color: colors.mutedForeground }]}>
            SET PRICE & AVAILABILITY
          </Text>

          <View style={[styles.fieldCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.fieldRow, { borderBottomColor: colors.border }]}>
              <View style={styles.fieldLabelRow}>
                <View style={[styles.fieldIcon, { backgroundColor: colors.secondary }]}>
                  <Text style={{ fontSize: 14 }}>₹</Text>
                </View>
                <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Selling Price</Text>
              </View>
              <TextInput
                value={price}
                onChangeText={(v) => { setPrice(v.replace(/[^0-9]/g, "")); }}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.fieldInput, { color: errors.price ? colors.destructive : colors.foreground }]}
                textAlign="right"
              />
            </View>
            {errors.price ? (
              <Text style={[styles.fieldError, { color: colors.destructive }]}>{errors.price}</Text>
            ) : null}

            <View style={[styles.fieldRow, { borderBottomColor: colors.border }]}>
              <View style={styles.fieldLabelRow}>
                <View style={[styles.fieldIcon, { backgroundColor: colors.secondary }]}>
                  <Feather name="box" size={14} color={colors.primary} />
                </View>
                <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Stock Quantity</Text>
              </View>
              <View style={styles.stockStepper}>
                <TouchableOpacity
                  style={[styles.stepperBtn, { backgroundColor: colors.secondary }]}
                  onPress={() => setStock((s: string) => String(Math.max(0, Number(s) - 1)))}
                  activeOpacity={0.7}
                >
                  <Feather name="minus" size={14} color={colors.primary} />
                </TouchableOpacity>
                <TextInput
                  value={stock}
                  onChangeText={(v) => setStock(v.replace(/[^0-9]/g, ""))}
                  keyboardType="number-pad"
                  style={[styles.stockInput, { color: colors.foreground }]}
                  textAlign="center"
                />
                <TouchableOpacity
                  style={[styles.stepperBtn, { backgroundColor: colors.secondary }]}
                  onPress={() => setStock((s: string) => String(Number(s) + 1))}
                  activeOpacity={0.7}
                >
                  <Feather name="plus" size={14} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
            {errors.stock ? (
              <Text style={[styles.fieldError, { color: colors.destructive }]}>{errors.stock}</Text>
            ) : null}

            <View style={styles.fieldRow}>
              <View style={styles.fieldLabelRow}>
                <View style={[styles.fieldIcon, { backgroundColor: colors.secondary }]}>
                  <Feather name="tag" size={14} color={colors.primary} />
                </View>
                <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Mark as In Stock</Text>
              </View>
              <TouchableOpacity
                style={[styles.toggle, { backgroundColor: inStock ? colors.primary : colors.border }]}
                onPress={() => setInStock((v: boolean) => !v)}
                activeOpacity={0.8}
              >
                <View style={[styles.toggleThumb, { left: inStock ? 18 : 2 }]} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity
          style={[styles.cancelBtn, { borderColor: colors.border }]}
          onPress={onCancel}
          activeOpacity={0.8}
        >
          <Text style={[styles.cancelText, { color: colors.foreground }]}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: colors.primary, flex: 1 }]}
          onPress={onSave}
          activeOpacity={0.85}
        >
          <Feather name="check" size={18} color="#fff" />
          <Text style={styles.saveText}>
            {plant ? "Add to Inventory" : "Save Changes"}
          </Text>
        </TouchableOpacity>
      </View>
    </>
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
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },

  searchArea: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 6,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  micBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  iconDivider: {
    width: 1,
    height: 20,
    marginHorizontal: 2,
  },
  voiceStatus: { fontSize: 13, fontFamily: "Inter_500Medium", textAlign: "center" },
  searchHint: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center" },

  catalogList: { paddingHorizontal: 0, paddingTop: 4 },
  plantRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  plantEmoji: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  plantEmojiText: { fontSize: 24 },
  plantInfo: { flex: 1 },
  plantName: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  plantCat: { fontSize: 12, fontFamily: "Inter_400Regular" },
  plantRight: { flexDirection: "row", alignItems: "center", gap: 4 },
  plantPrice: { fontSize: 13, fontFamily: "Inter_500Medium" },

  noResult: { alignItems: "center", paddingTop: 60, gap: 8 },
  noResultEmoji: { fontSize: 48 },
  noResultTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold" },
  noResultSub: { fontSize: 13, fontFamily: "Inter_400Regular" },

  detailsScroll: { padding: 16, gap: 20 },
  selectedPlantCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    gap: 14,
  },
  selectedEmoji: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedInfo: { flex: 1 },
  selectedName: { fontSize: 18, fontFamily: "Inter_700Bold", marginBottom: 2 },
  selectedCat: { fontSize: 13, fontFamily: "Inter_400Regular" },
  confirmedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  confirmedText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },

  fieldsGroup: { gap: 8 },
  fieldsGroupTitle: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    paddingHorizontal: 4,
  },
  fieldCard: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  fieldRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
    justifyContent: "space-between",
  },
  fieldLabelRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  fieldIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  fieldLabel: { fontSize: 14, fontFamily: "Inter_500Medium" },
  fieldInput: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    minWidth: 80,
  },
  fieldError: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  stockStepper: { flexDirection: "row", alignItems: "center", gap: 8 },
  stepperBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  stockInput: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    width: 56,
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
});
