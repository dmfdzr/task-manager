import { api } from "./api.js";

export async function registerUser(payload) {
  const { data } = await api.post("/auth/register", payload);
  return data;
}

export async function loginUser(payload) {
  const { data } = await api.post("/auth/login", payload);
  return data;
}

export async function getMe() {
  const { data } = await api.get("/auth/me");
  return data.user;
}
export async function updateProfile(payload) {
  const { data } = await api.put("/auth/profile", payload);
  return data.user;
}

export async function updatePassword(payload) {
  const { data } = await api.put("/auth/password", payload);
  return data;
}

export async function deleteAccount() {
  const { data } = await api.delete("/auth/profile");
  return data;
}
