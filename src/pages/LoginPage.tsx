import { FormEvent, useState } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  type Location,
} from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { ErrorState } from "@/components/ui/ErrorState";

export const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state as { from?: Location })?.from?.pathname ?? "/products";
  const [email, setEmail] = useState("demo@showcase.app");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Đăng nhập thất bại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-hero-radial px-4 py-10">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-white/70 bg-slate-950 p-8 text-white shadow-glow sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-300">
            Sản phẩm
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Danh mục sản phẩm
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Xem danh mục và chi tiết sản phẩm.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["120+", "sản phẩm"],
              ["6", "nhóm hàng"],
              ["Mới", "nổi bật"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-2xl font-semibold">{value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-400">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Card className="self-center p-8 sm:p-10">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-slate-950">Đăng nhập</h2>
            <p className="text-sm text-slate-600">Dùng tài khoản mẫu.</p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <Input
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
            {error ? (
              <ErrorState title="Đăng nhập thất bại" message={error} />
            ) : null}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
            </Button>
          </form>

          <p className="mt-6 text-xs leading-6 text-slate-500">
            Tài khoản demo:{" "}
            <span className="font-semibold text-slate-700">
              demo@showcase.app
            </span>{" "}
            / <span className="font-semibold text-slate-700">password123</span>
          </p>
        </Card>
      </div>
    </div>
  );
};
