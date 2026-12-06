
import { StyleSheet, Text, View } from "react-native";

export default function DeadlineCard({ item, daysLeft }) {
  const expired = daysLeft < 0;
  const urgent = daysLeft >= 0 && daysLeft <= 7;

  const badge = expired
    ? ["Passed", styles.expired]
    : urgent
    ? ["Due soon", styles.dueSoon]
    : ["Active", styles.active];
    const remaining = () => {
  const days = Math.abs(daysLeft);

  if (daysLeft === 0) return "Today";

  if (days < 30) {
    return expired
      ? `${days} days ago`
      : `${days} days left`;
  }

  const months = Math.floor(days / 30);

  return expired
    ? `${months} month${months > 1 ? "s" : ""} ago`
    : `${months} month${months > 1 ? "s" : ""} left`;
};
  const date = new Date(`${item.dueDate}T00:00:00`)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.details}>
          <Text style={styles.store}>
            {item.store} · {item.itemName}
          </Text>
          <Text style={styles.date}>
            {item.category || "Deadline"}: {date}
          </Text>
        </View>
        <View style={[styles.badge, badge[1]]}>
          <Text style={styles.badgeText}>{badge[0]}</Text>
        </View>
      </View>
      <View style={styles.bottom}>
           <Text style={[
          styles.remaining,
          expired && styles.expiredText
        ]}>
          {remaining()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
card: {
  backgroundColor: "#FFF",
  borderRadius: 16,
  padding: 16,
  marginBottom: 12,
  borderWidth: 1,
  borderColor: "#E5E2D9",
},
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  details: { flex: 1 },
  store: {
    fontSize: 16,
    fontWeight: "600",
    color: "#141414",
  },
  date: {
    fontSize: 13,
    color: "#525860",
    marginTop: 6,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 30,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#141414",
  },
  expired: { backgroundColor: "#FFDAD6" },
  dueSoon: { backgroundColor: "#CBE6F5" },
  active: { backgroundColor: "#B8DFD8" },
  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(197,203,210,0.3)",
    marginTop: 14,
    paddingTop: 10,
    gap: 6,
  },
  remaining: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0018D8",
  },
  expiredText: { color: "#BA1A1A" },
});
