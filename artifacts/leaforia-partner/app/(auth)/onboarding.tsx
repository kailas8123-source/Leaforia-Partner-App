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
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const STEPS = ["Shop Info", "Address", "KYC"];

export default function OnboardingScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useAuth();
  const [step, setStep] = useState(0);

  const [shopName, setShopName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const handleNext = async () => {
    if (step < STEPS.length - 1) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setStep((s) => s + 1);
    } else {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await completeOnboarding({
        shopName,
        name: ownerName,
        address: `${address}, ${city} - ${pincode}`,
        city,
      });
      router.replace("/(tabs)");
    }
  };

  const canProceed =
    step === 0 ? shopName.trim().length > 0 && ownerName.trim().length > 0 :
    step === 1 ? address.trim().length > 0 && city.trim().length > 0 :
    true;

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Complete Profile</Text>
        <View style={styles.progressRow}>
          {STEPS.map((s, i) => (
            <View key={i} style={styles.stepItem}>
              <View style={[
                styles.stepDot,
                { backgroundColor: i <= step ? colors.primary : colors.border }
              ]}>
                {i < step && <Feather name="check" size={12} color="#fff" />}
                {i === step && <View style={styles.stepDotInner} />}
              </View>
              <Text style={[styles.stepLabel, { color: i <= step ? colors.primary : colors.mutedForeground }]}>{s}</Text>
              {i < STEPS.length - 1 && (
                <View style={[styles.stepLine, { backgroundColor: i < step ? colors.primary : colors.border }]} />
              )}
            </View>
          ))}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {step === 0 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>Tell us about your shop</Text>
            <Text style={[styles.stepSub, { color: colors.mutedForeground }]}>This information will be shown to customers</Text>
            <Field label="Shop Name" value={shopName} onChange={setShopName} placeholder="e.g. Green Roots Nursery" colors={colors} />
            <Field label="Your Name" value={ownerName} onChange={setOwnerName} placeholder="e.g. Ramesh Patel" colors={colors} />
            <Field
              label="Shop Description (optional)"
              value={description}
              onChange={setDescription}
              placeholder="Describe what you sell..."
              multiline
              colors={colors}
            />
          </View>
        )}
        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>Shop Address</Text>
            <Text style={[styles.stepSub, { color: colors.mutedForeground }]}>For delivery and proximity recommendations</Text>
            <Field label="Street Address" value={address} onChange={setAddress} placeholder="123 Nursery Lane" colors={colors} />
            <Field label="City" value={city} onChange={setCity} placeholder="Mumbai" colors={colors} />
            <Field label="PIN Code" value={pincode} onChange={setPincode} placeholder="400001" keyboardType="number-pad" colors={colors} />
          </View>
        )}
        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>KYC Documents</Text>
            <Text style={[styles.stepSub, { color: colors.mutedForeground }]}>Verification is required to receive payouts</Text>
            <DocUpload
              label="Aadhaar Card"
              description="Front and back of Aadhaar"
              icon="credit-card"
              colors={colors}
            />
            <DocUpload
              label="PAN Card"
              description="PAN card photo"
              icon="file-text"
              colors={colors}
            />
            <DocUpload
              label="Bank Account"
              description="Passbook or cancelled cheque"
              icon="briefcase"
              colors={colors}
            />
            <View style={[styles.skipNote, { backgroundColor: colors.secondary }]}>
              <Feather name="info" size={14} color={colors.mutedForeground} />
              <Text style={[styles.skipText, { color: colors.mutedForeground }]}>
                You can skip KYC for now and complete it later from Profile settings
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: insets.bottom + 16 }]}>
        {step > 0 && (
          <TouchableOpacity
            onPress={() => setStep((s) => s - 1)}
            style={[styles.backBtn, { borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Feather name="arrow-left" size={18} color={colors.foreground} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: canProceed ? colors.primary : colors.muted, flex: 1 }]}
          onPress={handleNext}
          disabled={!canProceed}
          activeOpacity={0.85}
        >
          <Text style={[styles.nextText, { color: canProceed ? "#fff" : colors.mutedForeground }]}>
            {step === STEPS.length - 1 ? "Start Selling" : "Continue"}
          </Text>
          <Feather name="arrow-right" size={18} color={canProceed ? "#fff" : colors.mutedForeground} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

function Field({ label, value, onChange, placeholder, multiline, keyboardType, colors }: any) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={[{ fontSize: 13, fontFamily: "Inter_500Medium", color: colors.foreground, marginBottom: 6 }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        multiline={multiline}
        keyboardType={keyboardType ?? "default"}
        style={[{
          backgroundColor: colors.card,
          borderColor: colors.border,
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
    </View>
  );
}

function DocUpload({ label, description, icon, colors }: any) {
  const [uploaded, setUploaded] = useState(false);
  return (
    <TouchableOpacity
      style={[{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: uploaded ? "#E9F7EF" : colors.card,
        borderColor: uploaded ? "#27AE60" : colors.border,
        borderWidth: 1.5,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        gap: 12,
      }]}
      onPress={() => setUploaded((u) => !u)}
      activeOpacity={0.8}
    >
      <View style={[{ width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: uploaded ? "#27AE60" + "20" : colors.secondary }]}>
        <Feather name={uploaded ? "check-circle" : icon} size={20} color={uploaded ? "#27AE60" : colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[{ fontSize: 14, fontFamily: "Inter_600SemiBold", color: colors.foreground, marginBottom: 2 }]}>{label}</Text>
        <Text style={[{ fontSize: 12, fontFamily: "Inter_400Regular", color: colors.mutedForeground }]}>{uploaded ? "Uploaded" : description}</Text>
      </View>
      <Feather name={uploaded ? "check" : "upload"} size={18} color={uploaded ? "#27AE60" : colors.mutedForeground} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 24, paddingBottom: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold", marginBottom: 16 },
  progressRow: { flexDirection: "row", alignItems: "center" },
  stepItem: { flexDirection: "row", alignItems: "center", flex: 1 },
  stepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#fff" },
  stepLabel: { fontSize: 11, fontFamily: "Inter_500Medium", marginLeft: 6 },
  stepLine: { flex: 1, height: 2, marginHorizontal: 4 },
  scroll: { flex: 1 },
  content: { padding: 24 },
  stepContent: {},
  stepTitle: { fontSize: 22, fontFamily: "Inter_700Bold", marginBottom: 6 },
  stepSub: { fontSize: 14, fontFamily: "Inter_400Regular", marginBottom: 24, lineHeight: 20 },
  skipNote: {
    flexDirection: "row",
    gap: 8,
    borderRadius: 10,
    padding: 12,
    alignItems: "flex-start",
  },
  skipText: { fontSize: 12, fontFamily: "Inter_400Regular", flex: 1, lineHeight: 17 },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 12,
    borderTopWidth: 1,
  },
  backBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  nextBtn: {
    height: 52,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  nextText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
});
