import api from "./api";

//Fetch my Profile
export const getMe = async () => {
  const res = await api.get("/users/me");
  return res.data;
};

//Update my Profile
export const updateMe = async (data: { name?: string; email?: string }) => {
  const res = await api.patch("/users/me", data);
  return res.data;
};

// Fetch all users
export const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

// Fetch one user
export const getUserById = async (id: number) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

// Update a user
export const updateuser = async (
  id: number,
  data: { email?: string; name?: string; role?: "ADMIN" | "AUTHOR" }
) => {
  const res = await api.patch(`/users/${id}`, data);
  return res.data;
};

// Delete a user
export const deleteUser = async (id: number) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};
