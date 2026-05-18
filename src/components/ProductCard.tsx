import { Link } from "react-router-dom";
import { useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { createProductArtwork } from "@/utils/productArtwork";
import { formatCurrency, formatRating } from "@/utils/format";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

export const ProductCard = ({ product }: { product: Product }) => {
  const stockLabel =
    product.stock === 0
      ? "Hết hàng"
      : product.stock < 20
        ? "Sắp hết hàng"
        : "Còn hàng";

  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    addToCart(product, 1);
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <Card className="group overflow-hidden p-0 transition-transform duration-300 hover:-translate-y-1">
      <div>
        <Link to={`/products/${product.id}`} className="block">
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
            <img
              src={createProductArtwork(product)}
              alt={product.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {product.featured ? <Badge tone="amber">Nổi bật</Badge> : null}
              {product.freeShipping ? (
                <Badge tone="emerald">Miễn phí vận chuyển</Badge>
              ) : null}
            </div>
          </div>
        </Link>

        <div className="space-y-4 p-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">
              {product.brand} · {product.category}
            </p>
            <h3 className="text-lg font-semibold text-slate-950">
              <Link to={`/products/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="line-clamp-2 text-sm leading-6 text-slate-600">
              {product.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.tags.slice(0, 3).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-2xl font-semibold text-slate-950">
                {formatCurrency(product.price)}
              </p>
              <p className="text-xs text-slate-500">SKU {product.sku}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right text-sm text-slate-600">
                <p>{formatRating(product.rating)} / 5</p>
                <p>{stockLabel}</p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={handleAdd}
                disabled={product.stock === 0 || adding}
              >
                {adding ? "Đã thêm" : "Thêm vào giỏ"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
