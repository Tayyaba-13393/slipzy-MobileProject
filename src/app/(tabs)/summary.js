import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

import Header from "../../components/Header";
import { receipts } from "../data/receipts";

const getAmount = (receipt) => {
  const value =
    receipt.total ??
    receipt.totalAmount ??
    receipt.amount ??
    0;

  if (typeof value === "number") return value;

  return Number(String(value).replace(/[^\d.]/g, "")) || 0;
};

const getReceiptDate = (receipt) => {
  const date = new Date(receipt.date ?? receipt.purchaseDate);

  return Number.isNaN(date.getTime()) ? null : date;
};

const getMonthKey = (date) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

const getMonthLabel = (date) => {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

const formatAmount = (amount) => {
  return `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
};

export default function Summary() {
  const router = useRouter();

  // Valid receipts
  const validReceipts = receipts.filter((receipt) =>
    getReceiptDate(receipt)
  );

  // Group receipts by month
  const monthlyGroups = {};

  validReceipts.forEach((receipt) => {
    const date = getReceiptDate(receipt);
    const monthKey = getMonthKey(date);

    if (!monthlyGroups[monthKey]) {
      monthlyGroups[monthKey] = {
        id: monthKey,
        label: getMonthLabel(date),
        total: 0,
        count: 0,
        date,
      };
    }

    monthlyGroups[monthKey].total += getAmount(receipt);
    monthlyGroups[monthKey].count += 1;
  });

  // Latest month first
  const monthlyData = Object.values(monthlyGroups).sort(
    (a, b) => b.date - a.date
  );

  // Latest month from dummy data
  const latestMonth = monthlyData[0];

  const currentMonthReceipts = latestMonth
    ? validReceipts.filter(
        (receipt) =>
          getMonthKey(getReceiptDate(receipt)) === latestMonth.id
      )
    : [];

  // Current month spending
  const currentMonthTotal = currentMonthReceipts.reduce(
    (total, receipt) => total + getAmount(receipt),
    0
  );

  // All-time spending
  const allTimeTotal = receipts.reduce(
    (total, receipt) => total + getAmount(receipt),
    0
  );

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <Header marginTop={25}/>

        {/* Page Title */}
        <View style={styles.titleBlock}>
          <Text style={styles.heading}>Spending summary</Text>

          <Text style={styles.subtitle}>
            Your totals calculated from saved receipts.
          </Text>
        </View>

        {/* Current Month Total */}
        <View style={styles.currentCard}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardLabel}>
              Total spent this month
            </Text>

            <View style={styles.monthPill}>
              <Text style={styles.monthPillText}>
                {latestMonth
                  ? latestMonth.date.toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })
                  : "No data"}
              </Text>
            </View>
          </View>

          <Text style={styles.totalAmount}>
            {formatAmount(currentMonthTotal)}
          </Text>

          <Text style={styles.cardDescription}>
            {currentMonthReceipts.length}{" "}
            {currentMonthReceipts.length === 1
              ? "receipt"
              : "receipts"}{" "}
            in{" "}
            {latestMonth
              ? latestMonth.date.toLocaleDateString("en-US", {
                  month: "long",
                })
              : "this month"}
          </Text>
        </View>

        {/* All Time Total */}
        <View style={styles.allTimeCard}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardLabel}>
              Total spent across all receipts
            </Text>

            <FontAwesome
              name="credit-card"
              size={22}
              color="#141414"
            />
          </View>

          <Text style={styles.totalAmount}>
            {formatAmount(allTimeTotal)}
          </Text>

          <Text style={styles.cardDescription}>
            Across {receipts.length} saved{" "}
            {receipts.length === 1 ? "receipt" : "receipts"}
          </Text>
        </View>

        {/* Monthly Spending */}
        <View style={styles.monthlySection}>
          <Text style={styles.sectionTitle}>
            Monthly spending totals
          </Text>

          {monthlyData.length > 0 ? (
            monthlyData.map((month, index) => (
              <View style={styles.monthCard} key={month.id}>
                <View
                  style={[
                    styles.calendarIcon,
                    {
                      backgroundColor:
                        index % 2 === 0 ? "#E6EEF5" : "#CBE8DF",
                    },
                  ]}
                >
                  <FontAwesome
                    name="calendar-o"
                    size={19}
                    color="#141414"
                  />
                </View>

                <View style={styles.monthDetails}>
                  <Text style={styles.monthName}>
                    {month.label}
                  </Text>

                  <Text style={styles.receiptCount}>
                    {month.count}{" "}
                    {month.count === 1 ? "receipt" : "receipts"}
                  </Text>
                </View>

                <Text style={styles.monthAmount}>
                  {formatAmount(month.total)}
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.emptyCard}>
              <FontAwesome
                name="file-text-o"
                size={28}
                color="#8A929A"
              />

              <Text style={styles.emptyTitle}>
                No spending data yet
              </Text>

              <Text style={styles.emptyText}>
                Add your first receipt to see your monthly spending summary.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 1,
    paddingBottom: 25,
  },

  titleBlock: {
    marginBottom: 22,
  },

  heading: {
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.5,
    color: "#141414",
  },

  subtitle: {
    fontSize: 14,
    color: "#525860",
    marginTop: 6,
  },

  currentCard: {
    backgroundColor: "#D9ECFA",
    borderRadius: 28,
    padding: 20,
    marginBottom: 14,
  },

  allTimeCard: {
    backgroundColor: "#D4E0FA",
    borderRadius: 28,
    padding: 20,
  },

  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },

  cardLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: "#141414",
  },

  monthPill: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
  },

  monthPillText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#141414",
  },

  totalAmount: {
    fontSize: 34,
    fontWeight: "700",
    color: "#141414",
    marginTop: 13,
    marginBottom: 7,
    fontVariant: ["tabular-nums"],
  },

  cardDescription: {
    fontSize: 14,
    color: "#3A3F45",
  },

  monthlySection: {
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: "#141414",
    marginBottom: 13,
  },

  monthCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#C5CBD2",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 13,
  },

  calendarIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  monthDetails: {
    flex: 1,
  },

  monthName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#141414",
  },

  receiptCount: {
    fontSize: 13,
    color: "#525860",
    marginTop: 4,
  },

  monthAmount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#141414",
    fontVariant: ["tabular-nums"],
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#C5CBD2",
    padding: 25,
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#141414",
    marginTop: 12,
  },

  emptyText: {
    fontSize: 13,
    color: "#525860",
    textAlign: "center",
    lineHeight: 19,
    marginTop: 6,
  },

  bottomBar: {
    height: 76,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#C5CBD2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 7,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  navLabel: {
    fontSize: 11,
    color: "#525860",
  },

  activeNavLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0018D8",
  },

  deadlineBadge: {
    position: "absolute",
    top: -7,
    right: -10,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#0018D8",
    alignItems: "center",
    justifyContent: "center",
  },

  deadlineBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  addButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#141414",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
  },
});
