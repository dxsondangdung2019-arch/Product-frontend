import fs from "node:fs";
import path from "node:path";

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

const corsHeaders = [
  { key: "Access-Control-Allow-Origin", value: "*" },
  { key: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" },
  { key: "Access-Control-Allow-Headers", value: "Content-Type,Authorization" },
  { key: "Access-Control-Expose-Headers", value: "Content-Type" },
];

const applyCorsHeaders = (headers = []) => [...headers, ...corsHeaders];

const formatPrice = (value) => Number(value.toFixed(2));

const products = Array.from({ length: 120 }, (_, index) => {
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
    description: `${name} by ${brand} is a ${color.toLowerCase()} ${category.toLowerCase()} designed for fast-moving teams, busy commutes, and polished desktop setups.`,
    tags,
  };
});

const environment = {
  uuid: "11111111-1111-4111-8111-111111111111",
  lastMigration: 35,
  name: "Product Showcase API",
  endpointPrefix: "",
  latency: 0,
  port: 3001,
  hostname: "0.0.0.0",
  routes: [
    {
      uuid: "22222222-2222-4222-8222-222222222222",
      type: "http",
      documentation: "Authenticate a demo user and return a session token.",
      method: "post",
      endpoint: "/auth/login",
      enabled: true,
      responses: [
        {
          uuid: "33333333-3333-4333-8333-333333333333",
          body: JSON.stringify(
            {
              token: "demo-token-2026",
              user: {
                id: 1,
                name: "Demo User",
                email: "demo@showcase.app",
                role: "assessment",
              },
            },
            null,
            2,
          ),
          latency: 0,
          statusCode: 200,
          headers: applyCorsHeaders([
            { key: "Content-Type", value: "application/json" },
            { key: "Cache-Control", value: "no-store" },
          ]),
          templating: false,
          bodyType: "json",
        },
      ],
    },
    {
      uuid: "66666666-6666-4666-8666-666666666666",
      type: "http",
      documentation: "Handle CORS preflight for the login endpoint.",
      method: "options",
      endpoint: "/auth/login",
      enabled: true,
      responses: [
        {
          uuid: "77777777-7777-4777-8777-777777777777",
          body: "",
          latency: 0,
          statusCode: 204,
          headers: applyCorsHeaders([]),
          templating: false,
          bodyType: "text",
        },
      ],
    },
    {
      uuid: "44444444-4444-4444-8444-444444444444",
      type: "http",
      documentation: "Return the full product catalog.",
      method: "get",
      endpoint: "/products",
      enabled: true,
      responses: [
        {
          uuid: "55555555-5555-4555-8555-555555555555",
          body: JSON.stringify(products, null, 2),
          latency: 0,
          statusCode: 200,
          headers: applyCorsHeaders([
            { key: "Content-Type", value: "application/json" },
            { key: "Cache-Control", value: "no-store" },
          ]),
          templating: false,
          bodyType: "json",
        },
      ],
    },
    {
      uuid: "88888888-8888-4888-8888-888888888888",
      type: "http",
      documentation: "Handle CORS preflight for the catalog endpoint.",
      method: "options",
      endpoint: "/products",
      enabled: true,
      responses: [
        {
          uuid: "99999999-9999-4999-8999-999999999999",
          body: "",
          latency: 0,
          statusCode: 204,
          headers: applyCorsHeaders([]),
          templating: false,
          bodyType: "text",
        },
      ],
    },
  ],
};

const outputPath = path.resolve("mockoon-data.json");
fs.writeFileSync(outputPath, `${JSON.stringify(environment, null, 2)}\n`);
console.log(`Wrote ${outputPath}`);
