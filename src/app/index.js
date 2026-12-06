import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, } from "react-native";
export default function Splash() {
  const router = useRouter();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headingSection}>
        <Text style={styles.heading}>Slipzy{"\n"}always within{"\n"}reach</Text>
      </View>
      <View style={styles.characterSection}>
        <Image
          source={require("../../assets/images/slipzy-character.png")}
          style={styles.character}
          resizeMode="contain"
        />
      </View>
      <View style={styles.footer}>
        <Pressable
          style={styles.loginButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.loginText}>Log in</Text>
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
              Get started
            </Text>
            <FontAwesome
              name="arrow-right"
              size={14}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#95c7e0",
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

  characterSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 25,
  },

  character: {
    width: "100%",
    height: 350,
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
  startButton: {
    backgroundColor: "#141414",
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
