import api from "./api";
import type { LoginData, SignupData } from "../types/auth.types";

// ✅ SIGNUP
export const signup = async (data: SignupData) => {
  const res = await api.post("/auth/signup", data);
  return res.data;
};

export const login = async (data: LoginData) => {
  const res = await api.post("/auth/login", data);
  localStorage.setItem("token", res.data.token);
  return res.data;
};

// ✅ LOGOUT
export const logout = () => {
  localStorage.removeItem("token");
};
