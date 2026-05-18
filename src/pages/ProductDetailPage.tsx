import { Navigate, useParams } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { LinkButton } from "@/components/ui/LinkButton";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { PageHeader } from "@/components/layout/PageHeader";
import { useProduct } from "@/hooks/useProducts";
import { createProductArtwork } from "@/utils/productArtwork";
import { formatCurrency, formatRating } from "@/utils/format";

export const ProductDetailPage = () => {
  const params = useParams();
  const productId = Number(params.productId);
  const { data, isLoading, isError, error, refetch } = useProduct(productId);

  if (!params.productId || Number.isNaN(productId)) {
    return <Navigate to="/products" replace />;
  }

  if (isLoading) {
    return <LoadingState label="Đang tải chi tiết sản phẩm" />;
  }

  if (isError) {
    return (
      <ErrorState
        message={
          error instanceof Error ? error.message : "Không thể tải sản phẩm."
        }
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return <Navigate to="/products" replace />;
  }

  const stockLabel =
    data.stock === 0
      ? "Hết hàng"
      : data.stock < 20
        ? "Sắp hết hàng"
        : "Còn hàng";

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Chi tiết"
        title={data.name}
        description="Thông tin chính và thao tác."
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden p-0">
          <div className="aspect-[4/3] bg-slate-900">
            <img
              src={createProductArtwork(data)}
              alt={data.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5 p-6">
            <div className="flex flex-wrap gap-2">
              {data.featured ? <Badge tone="amber">Nổi bật</Badge> : null}
              {data.freeShipping ? (
                <Badge tone="emerald">Miễn phí vận chuyển</Badge>
              ) : null}
              <Badge tone="sky">{stockLabel}</Badge>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              {data.description}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Giá", formatCurrency(data.price)],
                ["Đánh giá", `${formatRating(data.rating)} / 5`],
                ["Tồn kho", String(data.stock)],
                ["Năm ra mắt", String(data.releaseYear)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                    {label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Thông tin danh mục</p>
              <h2 className="text-2xl font-semibold text-slate-950">
                {data.brand}
              </h2>
            </div>
            <div className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <p>
                <span className="font-semibold text-slate-900">Danh mục:</span>{" "}
                {data.category}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Màu sắc:</span>{" "}
                {data.color}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Chất liệu:</span>{" "}
                {data.material}
              </p>
              <p>
                <span className="font-semibold text-slate-900">SKU:</span>{" "}
                {data.sku}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-950">Hành động</h3>
            <p className="text-sm text-slate-600">
              Quay lại danh sách hoặc lọc tiếp.
            </p>
            <div className="flex flex-wrap gap-3">
              <LinkButton to="/products">Về danh sách</LinkButton>
              <AddToCartButton product={data} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const AddToCartButton = ({
  product,
}: {
  product: typeof import("@/types/product").Product;
}) => {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    if (product.stock === 0) return;
    setAdding(true);
    addToCart(product, 1);
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={handleAdd}
      disabled={product.stock === 0 || adding}
    >
      {adding ? "Đã thêm" : "Thêm vào giỏ hàng"}
    </Button>
  );
};
