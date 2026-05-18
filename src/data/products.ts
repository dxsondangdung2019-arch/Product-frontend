import type { Product } from "@/types/product";

const categories = [
  "Audio",
  "Wearables",
  "Workspace",
  "Mobility",
  "Home",
  "Gaming",
];
const brands = ["Northstar", "Aero", "Lumen", "Vertex", "Arc", "Nimbus"];
const colors = [
  "Midnight",
  "Graphite",
  "Pearl",
  "Forest",
  "Coral",
  "Sand",
  "Ocean",
  "Sunset",
];
const materials = [
  "Aluminum",
  "Carbon fiber",
  "Recycled plastic",
  "Soft-touch polymer",
  "Glass",
  "Steel",
];
const adjectives = [
  "Adaptive",
  "Compact",
  "Premium",
  "Smart",
  "Bold",
  "Ultra",
  "Wireless",
  "Modular",
  "Portable",
  "Signature",
];
const nouns = [
  "Hub",
  "Dock",
  "Speaker",
  "Lamp",
  "Watch",
  "Chair",
  "Keyboard",
  "Bottle",
  "Case",
  "Scooter",
];
const palettes = [
  "#0f172a",
  "#0f766e",
  "#1d4ed8",
  "#c2410c",
  "#7c3aed",
  "#be123c",
  "#166534",
  "#334155",
];
const tagSets = [
  ["best-seller", "new"],
  ["editor-choice", "work-from-home"],
  ["student-favorite", "lightweight"],
  ["premium", "limited"],
  ["eco", "popular"],
  ["giftable", "trending"],
];

const formatPrice = (value: number) => Number(value.toFixed(2));

const buildDescription = (
  productName: string,
  brand: string,
  category: string,
  color: string,
) =>
  `${productName} của ${brand} là một sản phẩm ${category.toLowerCase()} màu ${color.toLowerCase()}, được thiết kế cho các nhóm làm việc nhanh, những chuyến đi bận rộn và không gian làm việc gọn gàng.`;

export const products: Product[] = Array.from({ length: 120 }, (_, index) => {
  const id = index + 1;
  const category = categories[index % categories.length];
  const brand = brands[(index + 2) % brands.length];
  const color = colors[(index * 2) % colors.length];
  const material = materials[index % materials.length];
  const adjective = adjectives[index % adjectives.length];
  const noun = nouns[(index + 3) % nouns.length];
  const price = formatPrice(
    34 + (index % 9) * 18 + (index % 4) * 3.75 + (id % 5) * 4.25,
  );
  const rating = Number((3.4 + (index % 13) * 0.12).toFixed(1));
  const stock = (index * 11) % 87;
  const discount = (index % 6) * 5;
  const releaseYear = 2021 + (index % 5);
  const featured = id % 7 === 0 || id % 17 === 0;
  const freeShipping = id % 3 === 0 || price > 85;
  const tags = tagSets[index % tagSets.length].concat([
    category.toLowerCase(),
    brand.toLowerCase(),
    material.toLowerCase().split(" ")[0],
  ]);
  const name = `${adjective} ${color} ${noun}`;

  return {
    id,
    sku: `PS-${String(id).padStart(4, "0")}`,
    name,
    brand,
    category,
    color,
    material,
    price,
    rating: Math.min(5, rating),
    stock,
    featured,
    freeShipping,
    discount,
    releaseYear,
    accent: palettes[index % palettes.length],
    description: buildDescription(name, brand, category, color),
    tags,
  };
});
