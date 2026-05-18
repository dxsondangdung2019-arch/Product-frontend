# Decision Log

## [08:30] - promt ra sườn

### Prompt đã dùng

You are a senior frontend engineer.

Build a complete Product Showcase Application for a frontend technical assessment using:

- React
- Vite
- TypeScript
- TailwindCSS
- React Router
- Axios
- React Query
- Docker
- Mockoon

Requirements:

- Login page
- Product list page
- Product detail page
- Logout feature
- Protected routes
- Responsive desktop/mobile UI
- 100+ products
- Search by product name
- Filter by all product fields
- Loading states
- Error handling
- Reusable components
- Clean architecture
- Dockerfile
- docker-compose.yml
- README.md
- DECISION_LOG.md
- mockoon-data.json

Please generate:

1. folder structure
2. installation commands
3. complete source code
4. reusable components
5. API integration
6. mock data
7. Docker setup
8. responsive design
9. best practices explanation

Code should be:

- beginner-friendly
- clean
- scalable
- suitable for internship submission
- production-like

### Kết quả AI trả về

Trang web còn lỗi cần sửa lạ, thiếu nhiều chức năng.

## [09:10] - Phát hiện lỗi API trả về 500

### Tình huống

Khi mở ứng dụng dev, console trình duyệt báo lỗi `GET http://localhost:5173/api/products 500`.

### Các phương án đã cân nhắc

- Phương án A: Kiểm tra cấu hình proxy / Mockoon, sửa cấu hình mạng.
- Phương án B: Thêm cơ chế fallback ở frontend để dùng dữ liệu cục bộ trong môi trường phát triển.

### Prompt đã dùng

`GET http://localhost:5173/api/products 500`

### Kết quả

Đã kiểm tra các file cấu hình và cập nhật `src/lib/services.ts` để trả về `products` tĩnh khi đang chạy `import.meta.env.DEV` và không có `VITE_API_URL`.

## [09:25] - Sửa lỗi bộ lọc giá trị rỗng

### Tình huống

Bộ lọc số (min/max) khi nhập rỗng bị parse thành 0, dẫn đến lọc sai và không trả về sản phẩm.

### Các phương án đã cân nhắc

- Phương án A: Thay đổi UI để gửi undefined khi ô rỗng.
- Phương án B: Chỉnh hàm `parseNumber` để trả `undefined` khi chuỗi rỗng.

### Kết quả

Chọn Phương án B: sửa `parseNumber` trong `src/utils/productFilters.ts` để trả `undefined` với chuỗi rỗng.

## [09:40] - Thiết kế lại UI bộ lọc + Thêm tính năng Apply

### Tình huống

Bộ lọc hiện tại áp dụng ngay khiến UX khó điều chỉnh nhiều tham số. Muốn cho người dùng có thể chỉnh rồi nhấn "Bắt đầu lọc".

### Các phương án đã cân nhắc

- Phương án A: Giữ nguyên — áp dụng tức thì.
- Phương án B: Thêm trạng thái draft và nút Apply để người dùng xác nhận.

### Kết quả

Chọn Phương án B: tách `filters` thành `draft` và `applied`, thêm nút `Bắt đầu lọc` trong `ProductFilters` và logic apply trong `ProductsPage`.

## [10:00] - Pagination client-side

### Tình huống

Danh sách sản phẩm quá dài, cần phân trang phía client để giảm scrolling.

### Các phương án đã cân nhắc

- Phương án A: Thêm pagination server-side (phức tạp nếu dùng Mockoon).
- Phương án B: Cắt mảng kết quả và hiển thị page client-side.

### Kết quả

Chọn Phương án B: thêm `page`, `pageSize`, prev/next controls và quick-jump input trong `ProductsPage.tsx`.

## [10:20] - Thêm chức năng Giỏ hàng (Cart)

### Tình huống

Muốn người dùng có thể thêm sản phẩm vào giỏ ở cả card và trang chi tiết.

### Các phương án đã cân nhắc

- Phương án A: Dùng Redux/zustand cho cart (tăng dependency và cấu hình).
- Phương án B: Tạo `CartContext` nhẹ, dùng `localStorage` để persist.

### Kết quả

Chọn Phương án B: thêm `src/context/CartContext.tsx`, `useCart` hook, nút "Thêm vào giỏ" trong `ProductCard` và `ProductDetailPage`, và trang `/cart` (`src/pages/CartPage.tsx`). `localStorage` key: `app_cart_v1`.

### Quyết định

Sử dụng `CartContext` vì đủ cho demo, dễ tích hợp và không cần thêm dependency.

## [11:00] - Tinh chỉnh header và icon giỏ hàng

### Tình huống

Header đang hiển thị cả link chữ "Giỏ hàng" và icon — muốn chỉ giữ một icon duy nhất.

### Các phương án đã cân nhắc

- Phương án A: Giữ cả hai (text + icon).
- Phương án B: Giữ mỗi icon để tiết kiệm không gian.

### Kết quả

- Đã giữ `CartIndicator` (icon) và xóa NavLink chữ "Giỏ hàng" trong `src/components/layout/AppShell.tsx`.
