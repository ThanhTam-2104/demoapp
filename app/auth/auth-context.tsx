import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";

type User = {
  username: string;
  password: string;
  fullName: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (newUser: User) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load dữ liệu khi mở app
  useEffect(() => {
    (async () => {
      const storedUser = await AsyncStorage.getItem("currentUser");
      if (storedUser) setUser(JSON.parse(storedUser));
    })();
  }, []);

  const login = async (username: string, password: string) => {
    const users = await AsyncStorage.getItem("users");
    const userList: User[] = users ? JSON.parse(users) : [];

    const found = userList.find(
      (u) => u.username === username && u.password === password
    );

    if (found) {
      setUser(found);
      await AsyncStorage.setItem("currentUser", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const register = async (newUser: User) => {
    const users = await AsyncStorage.getItem("users");
    const userList: User[] = users ? JSON.parse(users) : [];

    // Kiểm tra trùng username
    if (userList.find((u) => u.username === newUser.username)) {
      return false;
    }

    userList.push(newUser);
    await AsyncStorage.setItem("users", JSON.stringify(userList));
    setUser(newUser);
    await AsyncStorage.setItem("currentUser", JSON.stringify(newUser));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth phải dùng trong AuthProvider");
  return ctx;
}
