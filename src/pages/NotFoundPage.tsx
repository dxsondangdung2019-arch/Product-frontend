import { Link } from "react-router-dom";

import { LinkButton } from "@/components/ui/LinkButton";

export const NotFoundPage = () => (
  <div className="grid min-h-screen place-items-center bg-hero-radial px-4 py-10 text-slate-900">
    <div className="max-w-lg rounded-[2rem] border border-white/70 bg-white/80 p-10 text-center shadow-glow backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold">Không tìm thấy trang</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Trang bạn yêu cầu không tồn tại trong ứng dụng này.
      </p>
      <LinkButton to="/products" variant="secondary" className="mt-6">
        Về danh sách sản phẩm
      </LinkButton>
    </div>
  </div>
);
