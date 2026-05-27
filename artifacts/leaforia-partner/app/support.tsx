import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const FAQS = [
  { q: "When will my payout be processed?", a: "Payouts are processed every Monday and Thursday. Minimum withdrawal is ₹500." },
  { q: "How do I update my bank account details?", a: "Go to Profile → Bank Account to update your bank details. Changes take 24 hours to verify." },
  { q: "A product review seems unfair. What can I do?", a: "You can reply to reviews professionally from the Reviews section. For fraudulent reviews, raise a support ticket." },
  { q: "How can I improve my listing visibility?", a: "Use high quality photos, detailed descriptions, competitive pricing, and maintain good ratings and fast order fulfilment." },
  { q: "What are commission charges?", a: "Leaforia charges 8% commission on each completed order. This is deducted before payout." },
];

const TICKETS = [
  { id: "t1", subject: "Payout delay for order LF-2024-001", status: "open", date: "2024-01-14", priority: "high" },
  { id: "t2", subject: "Product listing not visible in search", status: "resolved", date: "2024-01-08", priority: "medium" },
];

export default function SupportScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketDesc, setTicketDesc] = useState("");
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.foreground }]}>Help & Support</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}>
        <View style={styles.contactRow}>
          {[
            { icon: "message-circle" as const, label: "Live Chat", sub: "Avg 5 min reply", color: colors.primary },
            { icon: "phone" as const, label: "Call Back", sub: "Mon-Sat 9am-6pm", color: "#2980B9" },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.contactBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              activeOpacity={0.8}
            >
              <View style={[styles.contactIcon, { backgroundColor: item.color + "18" }]}>
                <Feather name={item.icon} size={22} color={item.color} />
              </View>
              <Text style={[styles.contactLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Text style={[styles.contactSub, { color: colors.mutedForeground }]}>{item.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>My Tickets</Text>
            <TouchableOpacity
              style={[styles.newTicketBtn, { backgroundColor: colors.primary }]}
              onPress={() => setShowTicket((v) => !v)}
              activeOpacity={0.85}
            >
              <Feather name="plus" size={14} color="#fff" />
              <Text style={styles.newTicketText}>New</Text>
            </TouchableOpacity>
          </View>

          {showTicket && (
            <View style={[styles.ticketForm, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.formLabel, { color: colors.foreground }]}>Subject</Text>
              <TextInput
                value={ticketSubject}
                onChangeText={setTicketSubject}
                placeholder="Briefly describe your issue"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.formInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              />
              <Text style={[styles.formLabel, { color: colors.foreground, marginTop: 12 }]}>Description</Text>
              <TextInput
                value={ticketDesc}
                onChangeText={setTicketDesc}
                placeholder="Describe the issue in detail..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                style={[styles.formInput, styles.formTextarea, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              />
              <TouchableOpacity
                style={[styles.submitBtn, { backgroundColor: ticketSubject && ticketDesc ? colors.primary : colors.muted }]}
                onPress={() => { if (ticketSubject && ticketDesc) { setShowTicket(false); setTicketSubject(""); setTicketDesc(""); } }}
                activeOpacity={0.85}
              >
                <Text style={[styles.submitText, { color: ticketSubject && ticketDesc ? "#fff" : colors.mutedForeground }]}>Submit Ticket</Text>
              </TouchableOpacity>
            </View>
          )}

          {TICKETS.map((t) => (
            <View key={t.id} style={[styles.ticketRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.ticketInfo}>
                <Text style={[styles.ticketSubject, { color: colors.foreground }]}>{t.subject}</Text>
                <Text style={[styles.ticketDate, { color: colors.mutedForeground }]}>{t.date}</Text>
              </View>
              <View style={[styles.ticketStatus, { backgroundColor: t.status === "open" ? "#EBF5FB" : "#E9F7EF" }]}>
                <Text style={[styles.ticketStatusText, { color: t.status === "open" ? "#2980B9" : "#27AE60" }]}>
                  {t.status === "open" ? "Open" : "Resolved"}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>FAQs</Text>
          {FAQS.map((faq, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.faqItem, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => setOpenFAQ(openFAQ === i ? null : i)}
              activeOpacity={0.8}
            >
              <View style={styles.faqHeader}>
                <Text style={[styles.faqQ, { color: colors.foreground }]}>{faq.q}</Text>
                <Feather name={openFAQ === i ? "chevron-up" : "chevron-down"} size={18} color={colors.mutedForeground} />
              </View>
              {openFAQ === i && (
                <Text style={[styles.faqA, { color: colors.mutedForeground }]}>{faq.a}</Text>
              )}
            </TouchableOpacity>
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
  scroll: { padding: 16, gap: 20 },
  contactRow: { flexDirection: "row", gap: 12 },
  contactBtn: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    alignItems: "center",
    gap: 8,
  },
  contactIcon: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  contactLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  contactSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  section: { gap: 10 },
  sectionHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  newTicketBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  newTicketText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
  ticketForm: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 4,
  },
  formLabel: { fontSize: 13, fontFamily: "Inter_500Medium", marginBottom: 4 },
  formInput: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  formTextarea: { minHeight: 80, textAlignVertical: "top" },
  submitBtn: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  ticketRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  ticketInfo: { flex: 1 },
  ticketSubject: { fontSize: 14, fontFamily: "Inter_500Medium", marginBottom: 4 },
  ticketDate: { fontSize: 12, fontFamily: "Inter_400Regular" },
  ticketStatus: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  ticketStatusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  faqItem: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
  },
  faqHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  faqQ: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium", lineHeight: 20 },
  faqA: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 10, lineHeight: 19 },
});
