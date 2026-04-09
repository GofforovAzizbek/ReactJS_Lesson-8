import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authService = {
  login: async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    return data.data.token;
  },
};

export const productService = {
  getProducts: async () => {
    const { data } = await api.get("/products");
    return data.data;
  },
  getProductById: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data.data;
  },
  createProduct: async (payload) => {
    const { data } = await api.post("/products", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data.data;
  },
  updateProduct: async (id, payload) => {
    const { data } = await api.patch(`/products/${id}`, payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data.data;
  },
  deleteProduct: async (id) => {
    await api.delete(`/products/${id}`);
  },
};

export { API_BASE_URL };
