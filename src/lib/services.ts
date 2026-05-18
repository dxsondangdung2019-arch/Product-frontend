import api from "@/lib/api";
import { products } from "@/data/products";
import type { AuthSession, LoginCredentials, Product } from "@/types/product";

const demoSession: AuthSession = {
  token: "demo-token-2026",
  user: {
    id: 1,
    name: "Demo User",
    email: "demo@showcase.app",
    role: "assessment",
  },
};

export const loginRequest = async (credentials: LoginCredentials) => {
  if (import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
    if (
      credentials.email === "demo@showcase.app" &&
      credentials.password === "password123"
    ) {
      return demoSession;
    }

    throw new Error("Invalid demo credentials.");
  }

  const { data } = await api.post<AuthSession>("/auth/login", credentials);
  return data;
};

export const fetchProducts = async () => {
  if (import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
    return products;
  }

  try {
    const { data } = await api.get<Product[]>("/products");
    return data;
  } catch {
    return products;
  }
};

export const fetchProductById = async (id: number) => {
  const products = await fetchProducts();
  return products.find((product) => product.id === id) ?? null;
};
