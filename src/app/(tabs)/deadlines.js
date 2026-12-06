
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

import DeadlineCard from "../../components/DeadlineCard";
import Header from "../../components/Header";
import { useReceipts } from "../../hooks/useReceipts";
const getDaysLeft = (date) => {
  if (!date) return null;
  const [year, month, day] = date.split("-").map(Number);
  const deadline = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil(
    (deadline - today) / 86400000
  );
};
export default function Deadlines() {
  const { data, loading, error } = useReceipts();
  const deadlines = data
  .flatMap((receipt) => {
    const items = [];

    if (receipt.warrantyDate || receipt.dueDate) {
      items.push({
        ...receipt,
        id: `${receipt.id}-warranty`,
        category: "Warranty",
        dueDate: receipt.warrantyDate || receipt.dueDate,
      });
    }

    if (receipt.returnDate) {
      items.push({
        ...receipt,
        id: `${receipt.id}-return`,
        category: "Return",
        dueDate: receipt.returnDate,
      });
    }

    return items;
  })
  .map((item) => {
    const daysLeft = getDaysLeft(item.dueDate);

    return {
      ...item,
      daysLeft,
      status:
        daysLeft < 0
          ? "Passed"
          : daysLeft <= 7
          ? "Due soon"
          : "Active",
    };
  })
  .sort((a, b) => a.daysLeft - b.daysLeft);
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.heading}>Deadlines</Text>

      <Text style={styles.subtitle}>
        Warranty & returns · Sorted by nearest date
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#0018D8"
          style={styles.loader}
        />
      ) : error ? (
        <Text style={styles.empty}>
          Unable to load deadlines.
        </Text>
      ) : (
        <FlatList
          data={deadlines}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <DeadlineCard
              item={item}
              daysLeft={getDaysLeft(item.dueDate)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.empty}>
              No deadlines found.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  heading: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: "700",
    letterSpacing: -0.5,
    color: "#141414",
    marginTop:12,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: "#525860",
    marginTop: 6,
    marginBottom: 16,
  },
  list: {
    gap: 12,
    paddingBottom: 100,
  },
  loader: {
    marginTop: 40,
  },
  empty: {
    textAlign: "center",
    marginTop: 35,
    color: "#525860",
  },
});
