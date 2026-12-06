
// import { FontAwesome } from "@expo/vector-icons";
// import { useRouter } from "expo-router";
// import {
//     Image,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";

// export default function Header({ showNotification = true }) {
//   const router = useRouter();

//   return (
//     <View style={styles.header}>
//       <View style={styles.logoSection}>
//         <Image
//           source={require("../../assets/images/slipzy_screen_character.png")}
//           style={styles.logoImage}
//           resizeMode="contain"
//         />

//         <Text style={styles.logoText}>Slipzy</Text>
//       </View>

//       {showNotification && (
//         <TouchableOpacity
//           style={styles.notificationButton}
//           onPress={() => router.push("/notifications")}
//         >
//           <FontAwesome name="bell-o" size={19} color="#141414" />
//           <View style={styles.notificationDot} />
//         </TouchableOpacity>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 25,
//     marginTop: 19,
//   },

//   logoSection: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 10,
//   },

//   logoImage: {
//     width: 30,
//     height: 30,
//   },

//   logoText: {
//     fontSize: 21,
//     fontWeight: "700",
//     color: "#141414",
//   },

//   notificationButton: {
//     width: 42,
//     height: 42,
//     borderRadius: 25,
//     backgroundColor: "#FFFFFF",
//     borderWidth: 1,
//     borderColor: "#E5E2D9",
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   notificationDot: {
//     position: "absolute",
//     top: 9,
//     right: 10,
//     width: 8,
//     height: 8,
//     borderRadius: 5,
//     backgroundColor: "#A92975",
//   },
// });

import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View, } from "react-native";
export default function Header({ showNotification = true }) {
    const router = useRouter();
    return (
        <View style={styles.header}>
            <View style={styles.logoSection}>
                <Image
                    source={require("../../assets/images/slipzy_screen_character.png")}
                    style={styles.logoImage}
                    resizeMode="contain"
                />
                <Text style={styles.logoText}>Slipzy</Text>
            </View>
            {showNotification && (
                <TouchableOpacity
                    style={styles.notificationButton}
                    onPress={() => router.push("/(tabs)/deadlines")}                >
                    <FontAwesome name="bell-o" size={19} color="#141414" />
                    <View style={styles.notificationDot} />
                </TouchableOpacity>
            )}
        </View>
    );
}
const styles = StyleSheet.create({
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

    logoImage: {
        width: 30,
        height: 30,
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
        backgroundColor: "#0018D8",
    },
});
