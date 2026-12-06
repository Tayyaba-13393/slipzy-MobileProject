import { FontAwesome } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function ReceiptCard({ receipt, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.topRow}>
        <View style={styles.storeSection}>
          <View style={styles.iconBox}>
            <FontAwesome
              name="file-text-o"
              size={15}
              color="#607F95"
            />
          </View>
          <View style={styles.details}>
            <Text style={styles.storeName}>
              {receipt.store}
            </Text>
            <Text style={styles.itemName}>
              {receipt.itemName}
            </Text>
          </View>
        </View>
        <Text style={styles.amount}>
          Rs. {receipt.total.toLocaleString("en-PK")}
        </Text>
      </View>
      <View style={styles.bottomRow}>
        <Text style={styles.date}>
          {receipt.date}
        </Text>
        <View style={styles.viewDetails}>
          <Text style={styles.viewText}>View details</Text>
          <FontAwesome
            name="chevron-right"
            size={12}
            color="#607F95"
          />
        </View>
      </View>
    </TouchableOpacity>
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
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  storeSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#E4EBF0",
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
  },
  storeName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#141414",
  },
  itemName: {
    fontSize: 13,
    color: "#747878",
    marginTop: 4,
  },
  amount: {
    fontSize: 13,
    fontWeight: "600",
    color: "#141414",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5E2D9",
    marginTop: 15,
    paddingTop: 12,
  },
  date: {
    fontSize: 12,
    color: "#747878",
  },
  viewDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  viewText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#141414",
  },
});
