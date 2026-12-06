
import { FontAwesome } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useReceipts } from "../../hooks/useReceipts";

export default function ReceiptDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data } = useReceipts();

  const receipt = data.find(
    (item) => String(item.id) === String(id)
  );

  if (!receipt) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => router.back()}>
          <FontAwesome name="arrow-left" size={20} />
        </TouchableOpacity>
        <Text style={styles.heading}>Receipt not found</Text>
      </View>
    );
  }

  const amount = receipt.total ?? receipt.totalAmount ?? receipt.amount;

  const formatDate = (date) => {
    if (!date) return "Not provided";

    const [year, month, day] = date.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString(
      "en-GB",
      { day: "numeric", month: "short", year: "numeric" }
    );
  };

  const DetailRow = ({ label, value }) => (
    <View style={styles.detailRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || "Not provided"}</Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <FontAwesome name="arrow-left" size={17} color="#141414" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Receipt Details</Text>
        <View style={{ width: 40 }} />
      </View>

      <Text style={styles.heading}>{receipt.store}</Text>
      <Text style={styles.subtitle}>Your saved purchase details</Text>

      <View style={styles.imageCard}>
        {receipt.imageUri || receipt.receiptImage ? (
          <Image
            source={{ uri: receipt.imageUri || receipt.receiptImage }}
            style={styles.receiptImage}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <FontAwesome name="file-image-o" size={40} color="#6F8FA3" />
            <Text style={styles.placeholderText}>
              No receipt picture available
            </Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Purchase information</Text>

        <DetailRow label="Store name" value={receipt.store} />
        <DetailRow label="Item name" value={receipt.itemName} />
        <DetailRow label="Purchase date" value={formatDate(receipt.date)} />

        <DetailRow
          label="Total amount"
          value={amount != null ? `Rs. ${Number(amount).toLocaleString("en-PK")}` : "Not provided"}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Warranty & return</Text>

        <DetailRow
          label="Warranty end date"
          value={formatDate(receipt.warrantyDate)}
        />

        <DetailRow
          label="Return deadline"
          value={formatDate(receipt.returnDate)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E4E8",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#141414",
  },
  heading: {
    fontSize: 30,
    fontWeight: "700",
    color: "#141414",
  },
  subtitle: {
    fontSize: 14,
    color: "#525860",
    marginTop: 5,
    marginBottom: 20,
  },
  imageCard: {
    backgroundColor: "#E4EBF0",
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 18,
    minHeight: 210,
  },
  receiptImage: {
    width: "100%",
    height: 260,
  },
  imagePlaceholder: {
    height: 210,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  placeholderText: {
    color: "#525860",
    fontSize: 14,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E2D9",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#141414",
    marginBottom: 15,
  },
  detailRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF0F2",
  },
  label: {
    fontSize: 13,
    color: "#747878",
    marginBottom: 5,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#141414",
  },
});
