import React, { useRef, useState } from "react";
import {
  Animated,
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
import { INDIAN_LANGUAGES, getTranslation } from "@/constants/translations";

interface Props {
  visible: boolean;
  plantName: string;
  onClose: () => void;
}

export function PlantTranslatorModal({ visible, plantName, onClose }: Props) {
  const colors = useColors();
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: visible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  const translated = selectedLang ? getTranslation(plantName, selectedLang) : null;
  const selectedLangObj = INDIAN_LANGUAGES.find((l) => l.code === selectedLang);

  const handleCopy = async () => {
    if (!translated) return;
    if (Platform.OS === "web" && navigator.clipboard) {
      await navigator.clipboard.writeText(translated);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    setSelectedLang(null);
    setCopied(false);
    onClose();
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={handleClose}>
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.sheet, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <View style={[styles.globeIcon, { backgroundColor: colors.secondary }]}>
                <Text style={{ fontSize: 18 }}>🌐</Text>
              </View>
              <View>
                <Text style={[styles.sheetTitle, { color: colors.foreground }]}>Translate Name</Text>
                <Text style={[styles.plantNameSmall, { color: colors.primary }]}>{plantName}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={handleClose} style={styles.closeBtn} activeOpacity={0.7}>
              <Feather name="x" size={20} color={colors.mutedForeground} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            SELECT LANGUAGE
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.langScroll}
          >
            {INDIAN_LANGUAGES.map((lang) => {
              const isSelected = selectedLang === lang.code;
              return (
                <TouchableOpacity
                  key={lang.code}
                  style={[
                    styles.langChip,
                    {
                      backgroundColor: isSelected ? colors.primary : colors.secondary,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => { setSelectedLang(lang.code); setCopied(false); }}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.langNative, { color: isSelected ? "#fff" : colors.foreground }]}>
                    {lang.nativeName}
                  </Text>
                  <Text style={[styles.langEnglish, { color: isSelected ? "rgba(255,255,255,0.75)" : colors.mutedForeground }]}>
                    {lang.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {translated ? (
            <View style={[styles.translationBox, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
              <View style={styles.translationHeader}>
                <Text style={[styles.translationLang, { color: colors.mutedForeground }]}>
                  {selectedLangObj?.name} · {selectedLangObj?.nativeName}
                </Text>
                <TouchableOpacity
                  style={[styles.copyBtn, { backgroundColor: copied ? colors.success + "20" : colors.card, borderColor: colors.border }]}
                  onPress={handleCopy}
                  activeOpacity={0.8}
                >
                  <Feather
                    name={copied ? "check" : "copy"}
                    size={14}
                    color={copied ? colors.success : colors.mutedForeground}
                  />
                  <Text style={[styles.copyText, { color: copied ? colors.success : colors.mutedForeground }]}>
                    {copied ? "Copied!" : "Copy"}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={[styles.translationText, { color: colors.foreground }]}>
                {translated}
              </Text>
              {translated !== plantName && (
                <Text style={[styles.translationEnglish, { color: colors.mutedForeground }]}>
                  {plantName}
                </Text>
              )}
            </View>
          ) : (
            <View style={[styles.emptyTranslation, { backgroundColor: colors.secondary }]}>
              <Text style={[styles.emptyTranslationText, { color: colors.mutedForeground }]}>
                ☝️ Tap a language above to see the translation
              </Text>
            </View>
          )}

          <View style={styles.allTranslationsArea}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
              ALL TRANSLATIONS
            </Text>
            <View style={[styles.allGrid, { backgroundColor: colors.background, borderColor: colors.border }]}>
              {INDIAN_LANGUAGES.map((lang, i) => {
                const t = getTranslation(plantName, lang.code);
                const isLast = i === INDIAN_LANGUAGES.length - 1;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    style={[
                      styles.allGridRow,
                      !isLast && { borderBottomColor: colors.border, borderBottomWidth: 1 },
                      selectedLang === lang.code && { backgroundColor: colors.primary + "10" },
                    ]}
                    onPress={() => { setSelectedLang(lang.code); setCopied(false); }}
                    activeOpacity={0.7}
                  >
                    <View style={styles.allGridLeft}>
                      <Text style={[styles.allGridLang, { color: colors.foreground }]}>{lang.nativeName}</Text>
                      <Text style={[styles.allGridLangEn, { color: colors.mutedForeground }]}>{lang.name}</Text>
                    </View>
                    <Text style={[styles.allGridTranslation, { color: selectedLang === lang.code ? colors.primary : colors.foreground }]}>
                      {t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingHorizontal: 16,
    paddingBottom: 32,
    maxHeight: "90%",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  globeIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  plantNameSmall: { fontSize: 13, fontFamily: "Inter_500Medium", marginTop: 2 },
  closeBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  langScroll: { gap: 8, paddingBottom: 4, paddingRight: 16 },
  langChip: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
    minWidth: 72,
  },
  langNative: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  langEnglish: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  translationBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginTop: 12,
    marginBottom: 16,
  },
  translationHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  translationLang: { fontSize: 12, fontFamily: "Inter_500Medium" },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  copyText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  translationText: { fontSize: 28, fontFamily: "Inter_700Bold", lineHeight: 38 },
  translationEnglish: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 4 },
  emptyTranslation: {
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginVertical: 12,
  },
  emptyTranslationText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  allTranslationsArea: { marginTop: 4 },
  allGrid: { borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  allGridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  allGridLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  allGridLang: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  allGridLangEn: { fontSize: 12, fontFamily: "Inter_400Regular" },
  allGridTranslation: { fontSize: 14, fontFamily: "Inter_500Medium", textAlign: "right", flex: 1, marginLeft: 12 },
});
