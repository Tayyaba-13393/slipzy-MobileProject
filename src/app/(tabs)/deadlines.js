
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
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil(
    (new Date(`${date}T00:00:00`) - today) / 86400000
  );
};
export default function Deadlines() {
  const { data, loading, error } = useReceipts();
  const deadlines = data
    .filter((item) => item.dueDate)
    .sort(
      (a, b) =>
        getDaysLeft(a.dueDate) - getDaysLeft(b.dueDate)
    );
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
