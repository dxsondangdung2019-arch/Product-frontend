import { useState } from "react";

import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/ProductFilters";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/layout/PageHeader";
import { useProducts } from "@/hooks/useProducts";
import {
  defaultProductFilters,
  filterProducts,
  getFilterCounts,
  sortProducts,
} from "@/utils/productFilters";

export const ProductsPage = () => {
  const { data, isLoading, isError, error, refetch } = useProducts();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultProductFilters);
  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState(defaultProductFilters);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const products = data ?? [];
  const options = getFilterCounts(products);
  const filteredProducts = filterProducts(
    products,
    appliedSearch,
    appliedFilters,
  );
  const visibleProducts = sortProducts(filteredProducts, appliedFilters.sortBy);
  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = visibleProducts.slice(
    startIndex,
    startIndex + pageSize,
  );

  const updateFilter = (field: keyof typeof filters, value: string) => {
    setFilters((current) => ({ ...current, [field]: value }));
  };

  const applyFilters = () => {
    setAppliedSearch(search);
    setAppliedFilters(filters);
    setPage(1);
  };

  const resetFilters = () => {
    setSearch("");
    setFilters(defaultProductFilters);
    setAppliedSearch("");
    setAppliedFilters(defaultProductFilters);
    setPage(1);
  };

  const goToPreviousPage = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const goToNextPage = () => {
    setPage((current) => Math.min(totalPages, current + 1));
  };

  const [jumpPage, setJumpPage] = useState<string>("");

  const handleJump = () => {
    const n = Number(jumpPage);
    if (!Number.isFinite(n)) return;
    const target = Math.min(Math.max(1, Math.floor(n)), totalPages);
    setPage(target);
    setJumpPage("");
  };

  if (isLoading) {
    return <LoadingState label="Đang tải danh sách" />;
  }

  if (isError) {
    return (
      <ErrorState
        message={
          error instanceof Error ? error.message : "Không thể tải danh sách."
        }
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Danh mục"
        title="Danh sách sản phẩm"
        description="Lọc, sắp xếp, xem nhanh."
      />

      <ProductFilters
        search={search}
        filters={filters}
        options={options}
        onSearchChange={setSearch}
        onFilterChange={updateFilter}
        onApply={applyFilters}
        onReset={resetFilters}
      />

      <section className="space-y-5">
        <Card className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-slate-600">Kết quả</p>
            <h3 className="text-2xl font-semibold text-slate-950">
              {visibleProducts.length} sản phẩm
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Trang {currentPage} / {totalPages}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-slate-600">
            <Badge tone="sky">100+ mẫu</Badge>
            <Badge tone="emerald">Tìm</Badge>
            <Badge tone="amber">Lọc</Badge>
          </div>
        </Card>

        {visibleProducts.length === 0 ? (
          <EmptyState
            title="Không có kết quả"
            message="Thử bỏ bớt bộ lọc."
            actionLabel="Xóa bộ lọc"
            onAction={resetFilters}
          />
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 ? (
              <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-600">
                  Hiện {startIndex + 1} -{" "}
                  {Math.min(startIndex + pageSize, visibleProducts.length)} /{" "}
                  {visibleProducts.length}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                  >
                    Trang trước
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                  >
                    Trang sau
                  </Button>
                  <div className="flex items-center gap-2">
                    <input
                      aria-label="Số trang"
                      type="number"
                      min={1}
                      max={totalPages}
                      value={jumpPage}
                      onChange={(e) => setJumpPage(e.target.value)}
                      className="w-20 rounded-md border px-2 py-1 text-sm"
                      placeholder="Số"
                    />
                    <Button type="button" size="sm" onClick={handleJump}>
                      Nhảy
                    </Button>
                  </div>
                </div>
              </Card>
            ) : null}
          </>
        )}
      </section>
    </div>
  );
};
