import { createContext, useState } from "react";
export const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [registeredUser, setRegisteredUser] = useState(null);
  async function signUp(name, email, password) {
    setRegisteredUser({
      name,
      email,
      password,
    });
  }
  async function signIn(email, password) {
    if (!registeredUser) {
      throw new Error("Please create an account first.");
    }
    if (
      email !== registeredUser.email ||
      password !== registeredUser.password
    ) {
      throw new Error("Incorrect email or password.");
    }
    return registeredUser;
  }
  return (
    <AuthContext.Provider value={{ signUp, signIn }}>
      {children}
    </AuthContext.Provider>
  );
}
