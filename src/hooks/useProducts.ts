import { useQuery } from "@tanstack/react-query";

import { fetchProductById, fetchProducts } from "@/lib/services";

export const productsQueryKey = ["products"] as const;

export const useProducts = () =>
  useQuery({
    queryKey: productsQueryKey,
    queryFn: fetchProducts,
  });

export const useProduct = (productId: number) =>
  useQuery({
    queryKey: ["products", productId],
    queryFn: () => fetchProductById(productId),
    enabled: Number.isFinite(productId) && productId > 0,
  });
