import { Link } from "react-router-dom";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/layout/PageHeader";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/format";

export const CartPage = () => {
  const { items, removeFromCart, clearCart } = useCart();

  const total = items.reduce((s, it) => s + it.product.price * it.quantity, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Giỏ hàng"
        title="Giỏ hàng của bạn"
        description="Xem và quản lý các mục đã thêm."
      />

      <section className="space-y-4">
        {items.length === 0 ? (
          <Card className="p-6 text-center">
            <p className="mb-3">Giỏ hàng trống.</p>
            <Link to="/products">
              <Button>Tiếp tục mua sắm</Button>
            </Link>
          </Card>
        ) : (
          <>
            <div className="grid gap-4">
              {items.map((it) => (
                <Card
                  key={it.product.id}
                  className="flex items-center justify-between p-4"
                >
                  <div>
                    <div className="font-semibold">{it.product.name}</div>
                    <div className="text-sm text-slate-600">
                      Số lượng: {it.quantity}
                    </div>
                    <div className="text-sm text-slate-700">
                      {formatCurrency(it.product.price)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => removeFromCart(it.product.id)}
                    >
                      Xóa
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold">Tổng</div>
                <div className="text-lg font-semibold">
                  {formatCurrency(total)}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button onClick={() => clearCart()} variant="secondary">
                  Xóa giỏ
                </Button>
                <Button
                  onClick={() => alert("Mô phỏng thanh toán — chưa triển khai")}
                >
                  Thanh toán
                </Button>
              </div>
            </Card>
          </>
        )}
      </section>
    </div>
  );
};

export default CartPage;
