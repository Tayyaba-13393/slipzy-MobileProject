import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View, } from "react-native";
export default function Splash() {
  const router = useRouter();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headingSection}>
        <Text style={styles.heading}>
          Slipzy{"\n"}
          always within{"\n"}
          reach
        </Text>
      </View>
      <View style={styles.stickerSection}>
        <View style={styles.topStickers}>
          <View style={styles.receiptSticker}>
            <Text style={styles.stickerTitle}>
              Receipts
            </Text>
            <Text style={styles.stickerSubtitle}>
              Sorted fast
            </Text>
          </View>
          <View style={styles.scanSticker}>
            <Text style={styles.stickerTitle}>
              Smart Scan
            </Text>
            <Text style={styles.stickerSubtitle}>
              OCR in seconds
            </Text>
          </View>
        </View>
        <View style={styles.warrantySticker}>
          <Text style={styles.stickerTitle}>
            Warranties
          </Text>
          <Text style={styles.stickerSubtitle}>
            Return alerts
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Pressable
          style={styles.loginButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.loginText}>
            Log in
          </Text>
        </Pressable>
        <View style={styles.footerRight}>
          <Text style={styles.tagline}>
            Your receipts, always within reach.
          </Text>
          <Pressable
            style={styles.startButton}
            onPress={() => router.push("/signup")}
          >
            <Text style={styles.startText}>
              Get started  →
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FCF9EF",
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    justifyContent: "space-between",
  },
  headingSection: {
    paddingTop: 8,
  },
  heading: {
    fontSize: 43,
    lineHeight: 49,
    fontWeight: "700",
    color: "#141414",
    letterSpacing: -1.5,
  },
  stickerSection: {
    flex: 1,
    justifyContent: "center",
    gap: 25,
    paddingVertical: 25,
  },
  topStickers: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
  },
  receiptSticker: {
    flex: 1,
    height: 150,
    backgroundColor: "#F8BBE4",
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    transform: [{ rotate: "-6deg" }],
  },
  scanSticker: {
    flex: 1,
    height: 160,
    backgroundColor: "#FBE073",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    transform: [{ rotate: "6deg" }],
  },
  warrantySticker: {
    alignSelf: "center",
    width: 195,
    height: 145,
    borderRadius: 100,
    backgroundColor: "#C2D1F7",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    transform: [{ rotate: "-3deg" }],
  },
  stickerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#141414",
    textAlign: "center",
  },
  stickerSubtitle: {
    fontSize: 13,
    color: "#141414",
    marginTop: 5,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 10,
  },
  loginButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D5D5D0",
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  loginText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#141414",
  },
  footerRight: {
    flex: 1,
    alignItems: "flex-end",
    gap: 12,
  },
  tagline: {
    fontSize: 12,
    color: "#444748",
    textAlign: "right",
    maxWidth: 160,
  },
  startButton: {
    backgroundColor: "#141414",
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  startText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
