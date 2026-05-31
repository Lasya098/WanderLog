import {
  createContext,
  useEffect,
  useState
} from "react";

import {
  login,
  register
} from "../api/authApi";

export const AuthContext =
  createContext();

export function AuthProvider({
  children
}) {
  const [user, setUser] =
    useState(null);

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token) {
      setUser({ token });
    }
  }, []);

  const signIn = async (
    email,
    password
  ) => {
    const data = await login(
      email,
      password
    );

    localStorage.setItem(
      "token",
      data.token
    );

    setUser(data);
  };

  const signUp = async (
    email,
    password
  ) => {
    const data = await register(
      email,
      password
    );

    localStorage.setItem(
      "token",
      data.token
    );

    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        signUp,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}