import { FontAwesome } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";

export default function ReceiptDropzone({ imageUri }) {
  return (
    <View style={styles.container}>
      {imageUri ? (
        <>
          <Image source={{ uri: imageUri }} style={styles.preview} />
          <View style={styles.label}>
            <FontAwesome name="check-circle" size={15} color="#FFFFFF" />
            <Text style={styles.labelText}>Photo selected</Text>
          </View>
        </>
      ) : (
        <>
          <View style={styles.iconCircle}>
            <FontAwesome name="file-text-o" size={30} color="#141414" />
          </View>
          <Text style={styles.title}>No receipt photo selected</Text>
          <Text style={styles.description}>
            Take a photo or choose one from your gallery to scan.
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 250,
    backgroundColor: "#F3F5F7",
    borderWidth: 1.2,
    borderColor: "#C5CBD2",
    borderStyle: "dashed",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    overflow: "hidden",
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#CBE6F5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#141414",
    textAlign: "center",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: "#525860",
    textAlign: "center",
    maxWidth: 260,
  },
  preview: {
    width: "100%",
    height: 250,
    borderRadius: 14,
  },
  label: {
    position: "absolute",
    bottom: 12,
    backgroundColor: "#141414",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  labelText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});
