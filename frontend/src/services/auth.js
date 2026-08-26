import API from "./api";

export const login = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.role);
};

export const register = async (username, email, password, role) => {
  await API.post("/auth/register", {
    username,
    email,
    password,
    role
  });
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

export const getRole = () => {
  return localStorage.getItem("role");
};
