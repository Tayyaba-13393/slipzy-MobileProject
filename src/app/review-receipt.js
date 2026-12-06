import { FontAwesome } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";
import { useReceipts } from "../hooks/useReceipts";
export default function ReviewReceipt() {
  const router = useRouter();
  const { mode, imageUri } = useLocalSearchParams();
  const { addReceipt } = useReceipts();

  const isScan = mode === "scan";

  // Temporary dummy OCR data.
  const [storeName, setStoreName] = useState(
    isScan ? "Samsung Store" : ""
  );

  const [itemName, setItemName] = useState("");

  const [purchaseDate, setPurchaseDate] = useState(
    isScan ? "2026-11-15" : ""
  );

  const [totalAmount, setTotalAmount] = useState(
    isScan ? "85000" : ""
  );

  const [warrantyDate, setWarrantyDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const [focusedField, setFocusedField] = useState(null);

  const renderField = (
    label,
    value,
    setValue,
    field,
    keyboardType = "default"
  ) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={setValue}
        style={[
          styles.input,
          focusedField === field && styles.focusedInput,
        ]}
        onFocus={() => setFocusedField(field)}
        onBlur={() => setFocusedField(null)}
        keyboardType={keyboardType}
        placeholder={`Enter ${label.toLowerCase()}`}
        placeholderTextColor="#8A929A"
      />
    </View>
  );

  const handleSave = () => {
    if (
      !storeName.trim() ||
      !itemName.trim() ||
      !purchaseDate.trim() ||
      !totalAmount.trim() ||
      !warrantyDate.trim() ||
      !returnDate.trim()
    ) {
      Alert.alert(
        "Missing details",
        "Please complete all fields."
      );
      return;
    }

    if (
      Number.isNaN(Number(totalAmount)) ||
      Number(totalAmount) <= 0
    ) {
      Alert.alert("Invalid amount", "Please enter a valid amount.");
      return;
    }

    const newReceipt = {
      store: storeName.trim(),
      itemName: itemName.trim(),
      date: purchaseDate.trim(),
      total: Number(totalAmount),
      warrantyDate: warrantyDate.trim(),
      returnDate: returnDate.trim(),
      dueDate: warrantyDate.trim(),
      color: "#C2D1F7",
      category: "Warranty",
      isCompleted: false,
      imageUri: imageUri || null,
    };

    addReceipt(newReceipt);

    Alert.alert(
      "Receipt saved",
      "Your receipt has been added successfully.",
      [
        {
          text: "OK",
          onPress: () => router.replace("/(tabs)/home"),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <FontAwesome
              name="arrow-left"
              size={17}
              color="#141414"
            />
          </TouchableOpacity>

          <Text style={styles.heading}>Review Receipt</Text>
        </View>

        {/* Selected receipt preview */}
        {imageUri && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUri }}
              style={styles.receiptImage}
              resizeMode="cover"
            />
            <Text style={styles.imageLabel}>
              Selected receipt
            </Text>
          </View>
        )}

        {/* Form */}
        <View style={styles.formCard}>
          {renderField(
            "Store name",
            storeName,
            setStoreName,
            "store"
          )}

          {renderField(
            "Item name",
            itemName,
            setItemName,
            "item"
          )}

          <View style={styles.fieldRow}>
            <View style={styles.halfField}>
              {renderField(
                "Purchase date",
                purchaseDate,
                setPurchaseDate,
                "purchase"
              )}
            </View>

            <View style={styles.halfField}>
              {renderField(
                "Total amount (Rs.)",
                totalAmount,
                setTotalAmount,
                "amount",
                "numeric"
              )}
            </View>
          </View>

          <View style={styles.fieldRow}>
            <View style={styles.halfField}>
              {renderField(
                "Warranty end date",
                warrantyDate,
                setWarrantyDate,
                "warranty"
              )}
            </View>

            <View style={styles.halfField}>
              {renderField(
                "Return deadline",
                returnDate,
                setReturnDate,
                "return"
              )}
            </View>
          </View>

          {/* Reminder */}
          <View style={styles.reminderRow}>
            <FontAwesome
              name="bell-o"
              size={15}
              color="#525860"
            />

            <Text style={styles.reminderText}>
              Local reminder scheduled 7 days before each deadline.
            </Text>
          </View>

          {/* Save */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Text style={styles.saveText}>✓  Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
  },
  header: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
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
  heading: {
    position: "absolute",
    left: 50,
    right: 50,
    textAlign: "center",
    fontSize: 25,
    fontWeight: "600",
    color: "#141414",
    marginTop: 40,
  },
  imageContainer: {
    backgroundColor: "#E6F1FA",
    borderRadius: 16,
    padding: 12,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  receiptImage: {
    width: 55,
    height: 65,
    borderRadius: 9,
  },
  imageLabel: {
    fontSize: 13,
    color: "#525860",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 18,
    gap: 15,
    borderWidth: 1,
    borderColor: "#EEF0F2",
  },
  field: {
    gap: 7,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#141414",
  },
  input: {
    height: 47,
    borderRadius: 30,
    backgroundColor: "#EDF1F5",
    borderWidth: 1,
    borderColor: "#DCE2E8",
    paddingHorizontal: 15,
    fontSize: 13,
    color: "#141414",
  },
  focusedInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 2,
    borderColor: "#0018D8",
  },
  fieldRow: {
    flexDirection: "row",
    gap: 12,
  },
  halfField: {
    flex: 1,
    minWidth: 0,
  },
  reminderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 2,
  },
  reminderText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: "#525860",
  },
  saveButton: {
    height: 51,
    borderRadius: 30,
    backgroundColor: "#141414",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 3,
  },
  saveText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
