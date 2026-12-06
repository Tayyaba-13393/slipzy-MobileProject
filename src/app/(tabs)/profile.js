
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import Header from "../../components/Header";
import { AuthContext } from "../../context/AuthContext";
import { useReceipts } from "../../hooks/useReceipts";

const getDaysLeft = (date) => {
    if (!date) return null;

    const [year, month, day] = date.split("-").map(Number);
    const deadline = new Date(year, month - 1, day);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return Math.ceil((deadline - today) / 86400000);
};

export default function Profile() {
    const router = useRouter();

    const { user } = useContext(AuthContext);
    const { data = [] } = useReceipts();

    const [alertsEnabled, setAlertsEnabled] = useState(true);

    const activeAlerts = data.reduce((total, receipt) => {
        const dates = [
            receipt.warrantyDate || receipt.dueDate,
            receipt.returnDate,
        ];

        return (
            total +
            dates.filter((date) => {
                const days = getDaysLeft(date);
                return days !== null && days >= 0;
            }).length
        );
    }, 0);

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <Header />

            {/* Heading */}
            <View style={styles.titleSection}>
                <Text style={styles.heading}>Your profile</Text>

                <Text style={styles.subtitle}>
                    Manage your account and reminder settings.
                </Text>
            </View>

            {/* User Information */}
            <View style={styles.userCard}>
                <View style={styles.avatar}>
                    <FontAwesome
                        name="user-o"
                        size={30}
                        color="#141414"
                    />
                </View>

                <View style={styles.userInfo}>
                    <Text style={styles.name}>
                        {user?.name || "User"}
                    </Text>

                    <Text style={styles.email}>
                        {user?.email || ""}
                    </Text>
                </View>
            </View>

            {/* Statistics */}
            <View style={styles.statsRow}>
                <View style={[styles.statCard, styles.receiptStat]}>
                    <View style={styles.statTop}>
                        <Text style={styles.statNumber}>
                            {data.length}
                        </Text>

                        <FontAwesome
                            name="file-text-o"
                            size={23}
                            color="#6F8FA3"
                        />
                    </View>

                    <Text style={styles.statLabel}>
                        Saved receipts
                    </Text>
                </View>

                <View style={[styles.statCard, styles.alertStat]}>
                    <View style={styles.statTop}>
                        <Text style={styles.statNumber}>
                            {activeAlerts}
                        </Text>

                        <FontAwesome
                            name="calendar"
                            size={23}
                            color="#6F8FA3"
                        />
                    </View>

                    <Text style={styles.statLabel}>
                        Active alerts
                    </Text>
                </View>
            </View>

            {/* Deadline Alert Settings */}
            <View style={styles.settingsCard}>
                <View style={styles.settingsLeft}>
                    <View style={styles.settingsIcon}>
                        <FontAwesome
                            name="bell-o"
                            size={21}
                            color="#141414"
                        />
                    </View>

                    <View style={styles.settingsText}>
                        <Text style={styles.settingsTitle}>
                            Deadline alerts
                        </Text>

                        <Text style={styles.settingsSubtitle}>
                            Notify 7 days before expiry
                        </Text>
                    </View>
                </View>

                <Switch
                    value={alertsEnabled}
                    onValueChange={setAlertsEnabled}
                    trackColor={{
                        false: "#D5DADD",
                        true: "#B8DFD8",
                    }}
                    thumbColor={
                        alertsEnabled ? "#163628" : "#FFFFFF"
                    }
                />
            </View>

            {/* Account Options */}
            <Text style={styles.sectionTitle}>
                Account
            </Text>

            <TouchableOpacity
                style={styles.option}
                onPress={() => router.push("/(tabs)/deadlines")}
                activeOpacity={0.8}
            >
                <View style={styles.optionIcon}>
                    <FontAwesome
                        name="calendar"
                        size={19}
                        color="#141414"
                    />
                </View>

                <Text style={styles.optionText}>
                    My deadlines
                </Text>

                <FontAwesome
                    name="angle-right"
                    size={20}
                    color="#747878"
                />
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FA",
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 110,
    },

    titleSection: {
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

    userCard: {
        backgroundColor: "#D9ECFA",
        borderRadius: 28,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        marginBottom: 16,
    },

    avatar: {
        width: 70,
        height: 70,
        borderRadius: 40,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    userInfo: {
        flex: 1,
    },

    name: {
        fontSize: 19,
        fontWeight: "700",
        color: "#141414",
    },

    email: {
        fontSize: 13,
        color: "#525860",
        marginTop: 4,
    },

    statsRow: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 16,
    },

    statCard: {
        flex: 1,
        padding: 18,
        borderRadius: 25,
        minHeight: 112,
        justifyContent: "space-between",
    },

    receiptStat: {
        backgroundColor: "#D4E0FA",
    },

    alertStat: {
        backgroundColor: "#E1EFFA",
    },

    statTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    statNumber: {
        fontSize: 34,
        fontWeight: "700",
        color: "#141414",
    },

    statLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#141414",
        marginTop: 8,
    },

    settingsCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 26,
        borderWidth: 1,
        borderColor: "#E0E4E8",
        padding: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 28,
    },

    settingsLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        flex: 1,
    },

    settingsIcon: {
        width: 44,
        height: 44,
        borderRadius: 24,
        backgroundColor: "#CBE8DF",
        alignItems: "center",
        justifyContent: "center",
    },

    settingsText: {
        flex: 1,
    },

    settingsTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#141414",
    },

    settingsSubtitle: {
        fontSize: 12,
        color: "#525860",
        marginTop: 4,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#141414",
        marginBottom: 12,
    },

    option: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
        gap: 13,
        marginBottom: 10,
    },

    optionIcon: {
        width: 38,
        height: 38,
        borderRadius: 20,
        backgroundColor: "#E4EBF0",
        alignItems: "center",
        justifyContent: "center",
    },

    optionText: {
        flex: 1,
        fontSize: 14,
        fontWeight: "600",
        color: "#141414",
    },
});
