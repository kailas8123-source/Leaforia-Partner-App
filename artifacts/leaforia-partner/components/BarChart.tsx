import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface Props {
  data: number[];
  labels?: string[];
  height?: number;
}

export function BarChart({ data, labels, height = 120 }: Props) {
  const colors = useColors();
  const max = Math.max(...data, 1);

  return (
    <View style={styles.container}>
      <View style={[styles.chartArea, { height }]}>
        {data.map((val, i) => {
          const barH = Math.max((val / max) * height * 0.85, 4);
          const isLast = i === data.length - 1;
          return (
            <View key={i} style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: barH,
                    backgroundColor: isLast ? colors.primary : colors.secondary,
                    borderColor: isLast ? colors.primary : colors.border,
                  },
                ]}
              />
            </View>
          );
        })}
      </View>
      {labels && (
        <View style={styles.labelsRow}>
          {labels.map((label, i) => (
            <View key={i} style={styles.labelWrapper}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  chartArea: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  barWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 2,
  },
  bar: {
    width: "100%",
    borderRadius: 6,
    borderWidth: 0,
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    paddingHorizontal: 4,
  },
  labelWrapper: {
    flex: 1,
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
  },
});
