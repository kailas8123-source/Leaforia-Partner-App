import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { Review } from "@/constants/mockData";

interface Props {
  review: Review;
  onReply: (reviewId: string, reply: string) => void;
}

export function ReviewCard({ review, onReply }: Props) {
  const colors = useColors();
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState(review.sellerReply ?? "");

  const handleSubmit = () => {
    if (replyText.trim()) {
      onReply(review.id, replyText.trim());
      setShowReply(false);
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: colors.secondary }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {review.customerName.charAt(0)}
          </Text>
        </View>
        <View style={styles.info}>
          <Text style={[styles.name, { color: colors.foreground }]}>{review.customerName}</Text>
          <Text style={[styles.date, { color: colors.mutedForeground }]}>{formatDate(review.date)}</Text>
        </View>
        <Stars rating={review.rating} />
      </View>

      <Text style={[styles.comment, { color: colors.foreground }]}>{review.comment}</Text>

      {review.sellerReply && !showReply && (
        <View style={[styles.replyBox, { backgroundColor: colors.secondary }]}>
          <Text style={[styles.replyLabel, { color: colors.mutedForeground }]}>Your reply</Text>
          <Text style={[styles.replyText, { color: colors.foreground }]}>{review.sellerReply}</Text>
        </View>
      )}

      {!review.sellerReply && !showReply && (
        <TouchableOpacity onPress={() => setShowReply(true)} style={styles.replyBtn} activeOpacity={0.7}>
          <Feather name="message-circle" size={13} color={colors.primary} />
          <Text style={[styles.replyBtnText, { color: colors.primary }]}>Reply</Text>
        </TouchableOpacity>
      )}

      {showReply && (
        <View style={styles.replyInput}>
          <TextInput
            value={replyText}
            onChangeText={setReplyText}
            placeholder="Write a professional reply..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { backgroundColor: colors.muted, color: colors.foreground, borderColor: colors.border }]}
            multiline
            autoFocus
          />
          <View style={styles.replyActions}>
            <TouchableOpacity onPress={() => setShowReply(false)} activeOpacity={0.7}>
              <Text style={[styles.cancelText, { color: colors.mutedForeground }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              style={[styles.submitBtn, { backgroundColor: colors.primary }]}
              activeOpacity={0.85}
            >
              <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <View style={{ flexDirection: "row", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Feather key={i} name="star" size={13} color={i <= rating ? "#F5A623" : "#D5D8DC"} />
      ))}
    </View>
  );
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  info: { flex: 1 },
  name: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  date: { fontSize: 12, fontFamily: "Inter_400Regular" },
  comment: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  replyBox: {
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  replyLabel: { fontSize: 11, fontFamily: "Inter_500Medium", marginBottom: 4 },
  replyText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
  replyBtn: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 10 },
  replyBtnText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  replyInput: { marginTop: 10 },
  input: {
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    borderWidth: 1,
    minHeight: 70,
    textAlignVertical: "top",
  },
  replyActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 8,
    alignItems: "center",
  },
  cancelText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  submitBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  submitText: { color: "#fff", fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
