import * as SecureStore from "expo-secure-store";
import { createContext, useEffect, useState } from "react";
import { Platform } from "react-native";

export const AuthContext = createContext(null);

const KEY = "session";
const isWeb = Platform.OS === "web";

// Read saved user
async function readUser() {
  const raw = isWeb
    ? localStorage.getItem(KEY)
    : await SecureStore.getItemAsync(KEY);

  return raw ? JSON.parse(raw) : null;
}

// Save user
async function writeUser(user) {
  const raw = JSON.stringify(user);

  if (isWeb) localStorage.setItem(KEY, raw);
  else await SecureStore.setItemAsync(KEY, raw);
}

// Remove user
async function removeUser() {
  if (isWeb) localStorage.removeItem(KEY);
  else await SecureStore.deleteItemAsync(KEY);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  // Restore saved session
  useEffect(() => {
    readUser()
      .then(setUser)
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  // Dummy sign up
  async function signUp(name, email) {
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    };

    await writeUser(newUser);
    setUser(newUser);
  }

  // Dummy sign in
  async function signIn(email) {
    const normalizedEmail = email.trim().toLowerCase();

    const newUser = {
      name: normalizedEmail.split("@")[0],
      email: normalizedEmail,
    };

    await writeUser(newUser);
    setUser(newUser);
  }

  // Sign out
  async function signOut() {
    await removeUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        checking,
        signUp,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
