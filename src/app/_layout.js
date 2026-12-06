import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { ReceiptsProvider } from "../context/ReceiptsContext";
export default function RootLayout() {
  return (
    <AuthProvider>
      <ReceiptsProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="review-receipt" />
          <Stack.Screen name="receipt" />
        </Stack>
      </ReceiptsProvider>
    </AuthProvider>
  );
}