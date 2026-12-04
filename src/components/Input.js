import { StyleSheet, Text, TextInput, View } from "react-native";
export default function Input({
  label,
  error,
  ...props
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholderTextColor="#747878"
        {...props}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#141414",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F6F4EA",
    borderWidth: 1,
    borderColor: "#D5D5D0",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    color: "#141414",
  },
  error: {
    color: "#D93025",
    fontSize: 12,
    marginTop: 4,
  },
});
