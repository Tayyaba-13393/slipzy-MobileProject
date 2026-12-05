
import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";
import MonthFilter from "../components/MonthFilter";
import ReceiptCard from "../components/ReceiptCard";
import { receipts } from "./data/receipts";
export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const filteredReceipts = receipts.filter((receipt) => {
    const matchesMonth =
      selectedMonth === "all" ||
      receipt.date.startsWith(selectedMonth);
    const query = search.toLowerCase();
    const matchesSearch =
      receipt.store.toLowerCase().includes(query) ||
      receipt.itemName.toLowerCase().includes(query);
    return matchesMonth && matchesSearch;
  });
  const handleReceiptPress = (receipt) => {
    Alert.alert(
      receipt.store,
      `Item: ${receipt.itemName}\nDate: ${receipt.date}\nTotal: Rs. ${receipt.total.toLocaleString("en-PK")}`
    );
  };
  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <View style={styles.logoSection}>
          <View style={styles.logoIcon}>
            <FontAwesome
              name="file-text"
              size={20}
              color="#141414"
            />
          </View>
          <Text style={styles.logoText}>Slipzy</Text>
        </View>
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() =>
            Alert.alert("Notifications", "Notifications will be available later.")
          }
        >
          <FontAwesome
            name="bell-o"
            size={19}
            color="#141414"
          />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>
      <View style={styles.headingSection}>
        <Text style={styles.heading}>Your receipts</Text>
        <Text style={styles.subtitle}>
          Search by store or item, or filter by month.
        </Text>
      </View>
      <View style={styles.searchContainer}>
        <FontAwesome
          name="search"
          size={17}
          color="#747878"
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search store or item..."
          placeholderTextColor="#747878"
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <MonthFilter
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
      />
      <Text style={styles.listHeading}>Saved receipts</Text>
    </View>
  );
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIcon}>
        <FontAwesome
          name="file-text-o"
          size={25}
          color="#141414"
        />
      </View>

      <Text style={styles.emptyText}>
        No receipts yet. Tap Add to save your first one.
      </Text>
    </View>
  );
  return (
    <View style={styles.container}>
      <FlatList
        data={filteredReceipts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <ReceiptCard
            receipt={item}
            onPress={() => handleReceiptPress(item)}
          />
        )}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCF9EF",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    marginTop: 19,
  },
  logoSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 25,
    backgroundColor: "#FBE073",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 21,
    fontWeight: "700",
    color: "#141414",
  },
  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E2D9",
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#A92975",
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
    marginBottom:12,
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
    backgroundColor: "#FBE073",
    opacity: 0.9,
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
    backgroundColor: "#FBE073",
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
