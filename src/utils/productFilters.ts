import type {
  Product,
  ProductFilters,
  ProductSortOption,
} from "@/types/product";

const normalize = (value: string) => value.trim().toLowerCase();

const parseNumber = (value: string) => {
  if (!value.trim()) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

export const defaultProductFilters: ProductFilters = {
  category: "all",
  brand: "all",
  sortBy: "featured",
  color: "all",
  material: "all",
  featured: "all",
  freeShipping: "all",
  stockState: "all",
  discount: "all",
  minPrice: "",
  maxPrice: "",
  minRating: "",
  releaseYear: "",
  tag: "",
};

export const filterProducts = (
  products: Product[],
  search: string,
  filters: ProductFilters,
) => {
  const query = normalize(search);
  const minPrice = parseNumber(filters.minPrice);
  const maxPrice = parseNumber(filters.maxPrice);
  const minRating = parseNumber(filters.minRating);
  const releaseYear = parseNumber(filters.releaseYear);
  const tagQuery = normalize(filters.tag);

  return products.filter((product) => {
    const matchesSearch = !query || product.name.toLowerCase().includes(query);
    const matchesCategory =
      filters.category === "all" || product.category === filters.category;
    const matchesBrand =
      filters.brand === "all" || product.brand === filters.brand;
    const matchesColor =
      filters.color === "all" || product.color === filters.color;
    const matchesMaterial =
      filters.material === "all" || product.material === filters.material;
    const matchesFeatured =
      filters.featured === "all" ||
      (filters.featured === "featured" && product.featured);
    const matchesShipping =
      filters.freeShipping === "all" ||
      (filters.freeShipping === "free" && product.freeShipping);

    const stockState =
      product.stock === 0
        ? "out-of-stock"
        : product.stock < 20
          ? "low-stock"
          : "in-stock";
    const matchesStock =
      filters.stockState === "all" || stockState === filters.stockState;
    const matchesDiscount =
      filters.discount === "all" ||
      (filters.discount === "discounted" && product.discount > 0);
    const matchesMinPrice = minPrice === undefined || product.price >= minPrice;
    const matchesMaxPrice = maxPrice === undefined || product.price <= maxPrice;
    const matchesRating =
      minRating === undefined || product.rating >= minRating;
    const matchesReleaseYear =
      releaseYear === undefined || product.releaseYear === releaseYear;
    const matchesTag =
      !tagQuery ||
      product.tags.some((tag) => tag.toLowerCase().includes(tagQuery));

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand &&
      matchesColor &&
      matchesMaterial &&
      matchesFeatured &&
      matchesShipping &&
      matchesStock &&
      matchesDiscount &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesRating &&
      matchesReleaseYear &&
      matchesTag
    );
  });
};

export const getFilterCounts = (products: Product[]) => {
  const unique = (selector: (product: Product) => string) =>
    Array.from(new Set(products.map(selector))).sort();

  return {
    categories: unique((product) => product.category),
    brands: unique((product) => product.brand),
    colors: unique((product) => product.color),
    materials: unique((product) => product.material),
  };
};

export const sortProducts = (
  products: Product[],
  sortBy: ProductSortOption,
) => {
  const sorted = products.slice();

  sorted.sort((left, right) => {
    switch (sortBy) {
      case "price-asc":
        return left.price - right.price;
      case "price-desc":
        return right.price - left.price;
      case "rating-desc":
        return (
          right.rating - left.rating || right.releaseYear - left.releaseYear
        );
      case "newest":
        return right.releaseYear - left.releaseYear || right.id - left.id;
      case "featured":
      default:
        return (
          Number(right.featured) - Number(left.featured) || right.id - left.id
        );
    }
  });

  return sorted;
};
