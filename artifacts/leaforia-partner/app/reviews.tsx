import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppData } from "@/context/AppDataContext";
import { ReviewCard } from "@/components/ReviewCard";
import { useColors } from "@/hooks/useColors";

export default function ReviewsScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { reviews, addReview } = useAppData();

  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;
  const ratingCounts = [5, 4, 3, 2, 1].map((r) => ({
    star: r,
    count: reviews.filter((rv) => rv.rating === r).length,
  }));
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.foreground }]}>Ratings & Reviews</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}>
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.summaryLeft}>
            <Text style={[styles.avgNumber, { color: colors.foreground }]}>{avgRating.toFixed(1)}</Text>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Feather
                  key={i}
                  name="star"
                  size={16}
                  color={i <= Math.round(avgRating) ? "#F5A623" : "#D5D8DC"}
                />
              ))}
            </View>
            <Text style={[styles.totalReviews, { color: colors.mutedForeground }]}>
              {reviews.length} review{reviews.length !== 1 ? "s" : ""}
            </Text>
          </View>
          <View style={styles.summaryRight}>
            {ratingCounts.map(({ star, count }) => {
              const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <View key={star} style={styles.ratingBar}>
                  <Text style={[styles.ratingBarLabel, { color: colors.mutedForeground }]}>{star}</Text>
                  <Feather name="star" size={10} color="#F5A623" />
                  <View style={[styles.ratingBarTrack, { backgroundColor: colors.secondary }]}>
                    <View style={[styles.ratingBarFill, { width: `${pct}%` as any, backgroundColor: "#F5A623" }]} />
                  </View>
                  <Text style={[styles.ratingBarCount, { color: colors.mutedForeground }]}>{count}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {avgRating < 4 && (
          <View style={[styles.alertCard, { backgroundColor: "#FEF9E7", borderColor: "#F5A623" + "50" }]}>
            <Feather name="alert-triangle" size={16} color="#F5A623" />
            <Text style={[styles.alertText, { color: "#7D6608" }]}>
              Your average rating is below 4.0. Focus on packaging quality and order accuracy to improve.
            </Text>
          </View>
        )}

        <Text style={[styles.reviewsListTitle, { color: colors.foreground }]}>All Reviews</Text>

        {reviews.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="star" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No reviews yet</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Customer reviews will appear here after deliveries
            </Text>
          </View>
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review.id} review={review} onReply={addReview} />
          ))
        )}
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
  scroll: { padding: 16, gap: 14 },
  summaryCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 20,
    flexDirection: "row",
    gap: 20,
  },
  summaryLeft: { alignItems: "center", justifyContent: "center", width: 90 },
  avgNumber: { fontSize: 44, fontFamily: "Inter_700Bold", lineHeight: 52 },
  stars: { flexDirection: "row", gap: 2, marginTop: 4 },
  totalReviews: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 4 },
  summaryRight: { flex: 1, justifyContent: "center", gap: 4 },
  ratingBar: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingBarLabel: { fontSize: 12, fontFamily: "Inter_500Medium", width: 12, textAlign: "right" },
  ratingBarTrack: { flex: 1, height: 6, borderRadius: 3, overflow: "hidden" },
  ratingBarFill: { height: "100%", borderRadius: 3 },
  ratingBarCount: { fontSize: 11, fontFamily: "Inter_400Regular", width: 20 },
  alertCard: {
    flexDirection: "row",
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    alignItems: "flex-start",
  },
  alertText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
  reviewsListTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  empty: { alignItems: "center", paddingTop: 40, gap: 8 },
  emptyTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold", marginTop: 8 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
});
