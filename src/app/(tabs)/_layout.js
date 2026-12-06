import { FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import { useReceipts } from "../../hooks/useReceipts";
const getDaysLeft = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Math.ceil(
        (new Date(`${date}T00:00:00`) - today) / 86400000
    );
};
export default function TabsLayout() {
    const { data = [] } = useReceipts();

    const dueSoonCount = data.filter((item) => {
        if (!item.dueDate) return false;

        const days = getDaysLeft(item.dueDate);
        return days >= 0 && days <= 7;
    }).length;

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#090809",
                tabBarInactiveTintColor: "#747878",
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome name="home" size={20} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="deadlines"
                options={{
                    title: "Deadlines",
                    tabBarIcon: ({ color }) => (
                        <View>
                            <FontAwesome
                                name="calendar-check-o"
                                size={20}
                                color={color}
                            />

                            {dueSoonCount > 0 && (
                                <View style={{
                                    position: "absolute",
                                    top: -9,
                                    right: -12,
                                    minWidth: 16,
                                    height: 16,
                                    borderRadius: 10,
                                    backgroundColor: "#0018D8",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    paddingHorizontal: 4,
                                }}>
                                    <Text style={{
                                        color: "#FFFFFF",
                                        fontSize: 10,
                                        fontWeight: "700",
                                    }}>
                                        {dueSoonCount}
                                    </Text>
                                </View>
                            )}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="add-receipt"
                options={{
                    title: "Add",
                    tabBarLabel: () => null,
                    tabBarIcon: () => (
                        <View
                            style={{
                                width: 30,
                                height: 30,
                                borderRadius: 24,
                                marginTop: 10,
                                backgroundColor: "#030303",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <FontAwesome name="plus" size={10} color="#FFFFFF" />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="summary"
                options={{
                    title: "Summary",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome name="bar-chart" size={20} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Account",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome name="user" size={20} color={color} />
                    ),
                }}
            />

        </Tabs>
    );
}
