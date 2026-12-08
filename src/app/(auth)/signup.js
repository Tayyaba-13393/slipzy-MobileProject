import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View, } from "react-native";
import Input from "../../components/Input";
import { AuthContext } from "../../context/AuthContext";
export default function Signup() {
  const { signUp } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { control, handleSubmit, getValues, } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  async function onSubmit(data) {
    try {
      await signUp(
        data.name,
        data.email
      );

      Alert.alert(
        "Success",
        "Your account has been created successfully.",
        [
          {
            text: "OK",
            onPress: () => router.replace("/(auth)/login"),
          },
        ]
      );
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
    }
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.push("/")}>
          <FontAwesome name="chevron-left" size={18} color="#141414" />
        </Pressable>
      </View>
      <Text style={styles.heading}>Create your</Text>
      <Text style={styles.heading}>Slipzy account</Text>
      <Text style={styles.description}>
        Save receipts and track every warranty in one place.
      </Text>
      <View style={styles.form}>
        <Controller
          control={control}
          name="name"
          rules={{
            required: "Full name is required",
            minLength: {
              value: 3,
              message: "Name must contain at least 3 characters",
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="Name"
              placeholder="UserName"
              value={value}
              onChangeText={onChange}
              error={error?.message}
            />
          )}
        />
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
                placeholder="Create password"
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
        <Controller
          control={control}
          name="confirmPassword"
          rules={{
            required: "Please confirm your password",
            validate: (value) =>
              value === getValues("password") ||
              "Passwords do not match",
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View>
              <Input
                label="Confirm Password"
                placeholder="Re-enter password"
                value={value}
                onChangeText={onChange}
                secureTextEntry={!showConfirmPassword}
                error={error?.message}
              />
              <Pressable
                style={styles.eyeButton}
                onPress={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                <FontAwesome
                  name={showConfirmPassword ? "eye-slash" : "eye"}
                  size={18}
                  color="#79695B"
                />
              </Pressable>
            </View>
          )}
        />
        <Pressable
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Sign up</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Already have an account?
        </Text>
        <Pressable onPress={() => router.replace("/login")}>
          <Text style={styles.link}> Log in</Text>
        </Pressable>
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
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 45,
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#141414",
  },
  description: {
    fontSize: 14,
    color: "#444748",
    marginTop: 10,
    marginBottom: 25,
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
});
