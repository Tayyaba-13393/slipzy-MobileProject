import { FontAwesome } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function PillButton({
  title,
  icon,
  onPress,
  variant = "blue",
  disabled = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[variant],
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <FontAwesome
        name={icon}
        size={17}
        color={variant === "dark" ? "#FFFFFF" : "#141414"}
      />

      <Text
        style={[
          styles.text,
          variant === "dark" && styles.whiteText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    width: "100%",
  },
  blue: {
    backgroundColor: "#CBE6F5",
  },
  lightBlue: {
    backgroundColor: "#D9ECFA",
  },
  dark: {
    backgroundColor: "#141414",
  },
  outline: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#C5CBD2",
  },
  disabled: {
    opacity: 0.4,
  },
  text: {
    fontSize: 15,
    fontWeight: "600",
    color: "#141414",
  },
  whiteText: {
    color: "#FFFFFF",
  },
});