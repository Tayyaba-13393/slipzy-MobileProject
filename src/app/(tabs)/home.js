import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View, } from "react-native";
import Header from "../../components/Header";
import MonthFilter from "../../components/MonthFilter";
import ReceiptCard from "../../components/ReceiptCard";
import { useReceipts } from "../../hooks/useReceipts";
export default function Dashboard() {
  const router = useRouter();
  const { data, loading, error } = useReceipts();
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");

  const filteredReceipts = data.filter((receipt) => {
    const query = search.toLowerCase().trim();
    const matchesMonth =
      selectedMonth === "all" ||
      receipt.date.startsWith(selectedMonth);
    const matchesSearch =
      receipt.store.toLowerCase().includes(query) ||
      receipt.itemName.toLowerCase().includes(query);
    return matchesMonth && matchesSearch;
  });
  if (loading) {
    return <View style={styles.container} />;
  }
  if (error) {
    return (
      <View style={styles.container}>
        <Text>{error}</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={filteredReceipts}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="always"
        keyboardDismissMode="none"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <Header />
            <View style={styles.headingSection}>
              <Text style={styles.heading}>Your receipts</Text>
              <Text style={styles.subtitle}>
                Search by store or item, or filter by month.
              </Text>
            </View>
            <View style={styles.searchContainer}>
              <FontAwesome name="search" size={17} color="#747878" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search store or item..."
                placeholderTextColor="#747878"
                value={search}
                onChangeText={setSearch}
                // autoCorrect={false}
                returnKeyType="search"
              />
            </View>
            <MonthFilter
              selectedMonth={selectedMonth}
              onSelectMonth={setSelectedMonth}
            />
            <Text style={styles.listHeading}>Saved receipts</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ReceiptCard
            receipt={item}
            onPress={() => router.push(`/receipt/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <FontAwesome
                name="file-text-o"
                size={25}
                color="#6F8FA3"
              />
            </View>
            <Text style={styles.emptyText}>
              No receipts yet. Tap Add to save your first one.
            </Text>
          </View>
        }
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
    flexGrow: 1,
  },
  headingSection: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 32,
    fontWeight: "700",
    color: "#141414",
  },
  subtitle: {
    fontSize: 14,
    color: "#747878",
    marginTop: 6,
  },
  searchContainer: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#C4C7C7",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#141414",
  },
  listHeading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#141414",
    marginTop: 15,
    marginBottom: 12,
  },
  emptyContainer: {
    backgroundColor: "#E4EBF0",
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  emptyIcon: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: "#D1DDE6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    color: "#141414",
    textAlign: "center",
    lineHeight: 22,
  },
});
