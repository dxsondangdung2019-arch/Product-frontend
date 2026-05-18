import type { Product } from "@/types/product";

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const createProductArtwork = (product: Product) => {
  const initials = product.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" role="img" aria-label="${escapeXml(product.name)}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${product.accent}" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="480" rx="40" fill="url(#bg)" />
      <rect x="52" y="52" width="536" height="376" rx="32" fill="url(#glow)" />
      <circle cx="508" cy="108" r="54" fill="#ffffff" fill-opacity="0.12" />
      <circle cx="128" cy="360" r="92" fill="#ffffff" fill-opacity="0.1" />
      <rect x="112" y="148" width="272" height="160" rx="24" fill="#f8fafc" fill-opacity="0.16" stroke="#ffffff" stroke-opacity="0.18" />
      <rect x="160" y="188" width="176" height="18" rx="9" fill="#f8fafc" fill-opacity="0.85" />
      <rect x="160" y="220" width="128" height="14" rx="7" fill="#e2e8f0" fill-opacity="0.72" />
      <rect x="160" y="244" width="152" height="14" rx="7" fill="#e2e8f0" fill-opacity="0.56" />
      <text x="416" y="226" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="78" font-weight="700" fill="#ffffff">${escapeXml(initials)}</text>
      <text x="416" y="276" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="18" fill="#e2e8f0">${escapeXml(product.brand)}</text>
      <text x="74" y="394" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="600" fill="#f8fafc">${escapeXml(product.category)}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};
