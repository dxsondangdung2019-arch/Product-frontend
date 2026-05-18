import { NavLink, Outlet } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";

const CartIndicator = () => {
  const { totalItems } = useCart();
  return (
    <Link to="/cart" className="relative">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm">
        🛒
      </span>
      {totalItems > 0 ? (
        <span className="absolute -right-1 -top-1">
          <Badge tone="amber">{totalItems}</Badge>
        </span>
      ) : null}
    </Link>
  );
};

export const AppShell = () => {
  const { session, logout } = useAuth();

  return (
    <div className="min-h-screen bg-hero-radial text-slate-900">
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
              Giới thiệu
            </p>
            <h1 className="text-lg font-semibold text-slate-950 sm:text-xl">
              Trưng bày sản phẩm
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-2 sm:flex">
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white"
                    : "rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                }
              >
                Sản phẩm
              </NavLink>
            </nav>
            <div className="hidden flex-col text-right sm:flex">
              <span className="text-xs text-slate-500">Đăng nhập với</span>
              <span className="text-sm font-semibold text-slate-900">
                {session?.user.name}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CartIndicator />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={logout}
              >
                Đăng xuất
              </Button>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Outlet />
      </main>
    </div>
  );
};
