import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() =>
    localStorage.getItem("roomkhojToken"),
  );
  const [loading, setLoading] = useState(true);

  const saveAuthData = (authToken, authUser) => {
    localStorage.setItem("roomkhojToken", authToken);
    localStorage.setItem("roomkhojUser", JSON.stringify(authUser));
    setToken(authToken);
    setUser(authUser);
  };

  const register = async (formData) => {
    const response = await API.post("/auth/register", formData);
    saveAuthData(response.data.token, response.data.user);
    return response.data;
  };

  const login = async (formData) => {
    const response = await API.post("/auth/login", formData);
    saveAuthData(response.data.token, response.data.user);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("roomkhojToken");
    localStorage.removeItem("roomkhojUser");
    setToken(null);
    setUser(null);
  };

  const fetchCurrentUser = async () => {
    try {
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await API.get("/auth/me");
      setUser(response.data.user);
      localStorage.setItem("roomkhojUser", JSON.stringify(response.data.user));
    } catch (error) {
      localStorage.removeItem("roomkhojToken");
      localStorage.removeItem("roomkhojUser");
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("roomkhojUser");

    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }

    fetchCurrentUser();
  }, [token]);

  const value = {
    user,
    token,
    loading,
    register,
    login,
    logout,
    refreshUser: fetchCurrentUser,
    setUser,
    isAuthenticated: Boolean(user && token),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
