import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { ProductFilters as ProductFiltersType } from "@/types/product";

type FilterOptions = {
  categories: string[];
  brands: string[];
  colors: string[];
  materials: string[];
};

type ProductFiltersProps = {
  search: string;
  filters: ProductFiltersType;
  options: FilterOptions;
  onSearchChange: (value: string) => void;
  onFilterChange: (field: keyof ProductFiltersType, value: string) => void;
  onApply: () => void;
  onReset: () => void;
};

export const ProductFilters = ({
  search,
  filters,
  options,
  onSearchChange,
  onFilterChange,
  onApply,
  onReset,
}: ProductFiltersProps) => (
  <aside className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg backdrop-blur-xl">
    <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-slate-950">Bộ lọc</h3>
        <p className="text-sm text-slate-600">Tìm, lọc và sắp xếp.</p>
      </div>

      <div className="flex w-full gap-3 lg:w-auto">
        <Button
          type="button"
          variant="secondary"
          className="w-full lg:w-auto"
          onClick={onReset}
        >
          Xóa
        </Button>
        <Button type="button" className="w-full lg:w-auto" onClick={onApply}>
          Bắt đầu lọc
        </Button>
      </div>
    </div>

    <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_repeat(5,minmax(0,1fr))] lg:grid-cols-3">
      <Input
        label="Tìm theo tên sản phẩm"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Tìm tai nghe, ghế, dock..."
      />
      <Select
        label="Danh mục"
        value={filters.category}
        onChange={(event) => onFilterChange("category", event.target.value)}
      >
        <option value="all">Tất cả danh mục</option>
        {options.categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </Select>
      <Select
        label="Thương hiệu"
        value={filters.brand}
        onChange={(event) => onFilterChange("brand", event.target.value)}
      >
        <option value="all">Tất cả thương hiệu</option>
        {options.brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </Select>
      <Select
        label="Sắp xếp"
        value={filters.sortBy}
        onChange={(event) => onFilterChange("sortBy", event.target.value)}
      >
        <option value="featured">Nổi bật trước</option>
        <option value="newest">Mới nhất</option>
        <option value="price-asc">Giá: thấp đến cao</option>
        <option value="price-desc">Giá: cao đến thấp</option>
        <option value="rating-desc">Đánh giá: cao đến thấp</option>
      </Select>
      <Input
        label="Giá tối thiểu"
        value={filters.minPrice}
        onChange={(event) => onFilterChange("minPrice", event.target.value)}
        placeholder="0"
      />
      <Input
        label="Giá tối đa"
        value={filters.maxPrice}
        onChange={(event) => onFilterChange("maxPrice", event.target.value)}
        placeholder="999"
      />
    </div>
  </aside>
);
