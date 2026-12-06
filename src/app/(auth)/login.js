import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, StyleSheet, Text, View, } from "react-native";
import Input from "../../components/Input";
import { AuthContext } from "../../context/AuthContext";
export default function Login() {
  const router = useRouter();
  const { signIn } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
async function onSubmit(data) {
  try {
    await signIn(data.email.trim().toLowerCase());

    Alert.alert(
      "Success",
      "You have logged in successfully."
    );

    router.replace("/(tabs)/home");
  } catch (error) {
    Alert.alert("Login Failed", error.message);
  }
}
  const handleForgotPassword = () => {
    Alert.alert(
      "Password Recovery",
      "Password recovery will be added later."
    );
  };
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.push("/home")}>
          <FontAwesome name="chevron-left" size={18} color="#141414" />
        </Pressable>
      </View>
      <Text style={styles.heading}>Welcome</Text>
      <Text style={styles.heading}>back</Text>
      <Text style={styles.description}>
        Open your saved receipts & alerts.
      </Text>
      <View style={styles.form}>
        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email address",
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="Email"
              placeholder="you@example.com"
              value={value}
              onChangeText={onChange}
              keyboardType="email-address"
              autoCapitalize="none"
              error={error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          rules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View>
              <Input
                label="Password"
                placeholder="Enter your password"
                value={value}
                onChangeText={onChange}
                secureTextEntry={!showPassword}
                error={error?.message}
              />

              <Pressable
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <FontAwesome
                  name={showPassword ? "eye-slash" : "eye"}
                  size={18}
                  color="#79695B"
                />
              </Pressable>
            </View>
          )}
        />
        <Pressable
          style={styles.forgotPassword}
          onPress={handleForgotPassword}
        >
          <Text style={styles.forgotPasswordText}>
            Forgot Password?
          </Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Log in</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Don't have an account?
        </Text>

        <Pressable onPress={() => router.push("/signup")}>
          <Text style={styles.link}> Sign up</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#95c7e0",
    paddingHorizontal: 25,
    paddingTop: 55,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 55,
  },
  heading: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#141414",
  },
  description: {
    fontSize: 14,
    color: "#444748",
    marginTop: 10,
    marginBottom: 30,
  },
  form: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 25,
  },
  eyeButton: {
    position: "absolute",
    right: 15,
    top: 30,
    padding: 5,
  },
  button: {
    backgroundColor: "#141414",
    paddingVertical: 15,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
  },
  footerText: {
    color: "#444748",
    fontSize: 13,
  },
  link: {
    color: "#141414",
    fontSize: 13,
    fontWeight: "bold",
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 5,
    marginBottom: 5,
    paddingVertical: 5,
  },

  forgotPasswordText: {
    color: "#141414",
    fontSize: 13,
    fontWeight: "600",
  },
});
