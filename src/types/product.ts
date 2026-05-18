export type Product = {
  id: number;
  sku: string;
  name: string;
  brand: string;
  category: string;
  color: string;
  material: string;
  price: number;
  rating: number;
  stock: number;
  featured: boolean;
  freeShipping: boolean;
  discount: number;
  releaseYear: number;
  accent: string;
  description: string;
  tags: string[];
};

export type ProductFilters = {
  category: string;
  brand: string;
  sortBy: ProductSortOption;
  color: string;
  material: string;
  featured: "all" | "featured";
  freeShipping: "all" | "free";
  stockState: "all" | "in-stock" | "low-stock" | "out-of-stock";
  discount: "all" | "discounted";
  minPrice: string;
  maxPrice: string;
  minRating: string;
  releaseYear: string;
  tag: string;
};

export type ProductSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "newest";

export type LoginCredentials = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};
