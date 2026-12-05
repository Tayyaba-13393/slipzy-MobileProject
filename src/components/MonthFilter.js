
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const months = [
  { label: "All", value: "all" },
  { label: "Nov 2026", value: "2026-11" },
  { label: "Oct 2026", value: "2026-10" },
  { label: "Sep 2026", value: "2026-09" },
];

export default function MonthFilter({ selectedMonth, onSelectMonth }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {months.map((month) => {
        const isSelected = selectedMonth === month.value;

        return (
          <TouchableOpacity
            key={month.value}
            style={[
              styles.chip,
              isSelected && styles.selectedChip,
            ]}
            onPress={() => onSelectMonth(month.value)}
          >
            <Text
              style={[
                styles.chipText,
                isSelected && styles.selectedText,
              ]}
            >
              {month.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    gap: 10,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#C4C7C7",
  },
  selectedChip: {
    backgroundColor: "#141414",
    borderColor: "#141414",
  },
  chipText: {
    color: "#141414",
    fontSize: 13,
    fontWeight: "500",
  },
  selectedText: {
    color: "#FFFFFF",
  },
});
