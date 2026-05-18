export const LoadingState = ({
  label = "Đang tải dữ liệu",
}: {
  label?: string;
}) => (
  <div className="flex min-h-[40vh] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center text-slate-600">
    <div className="space-y-3">
      <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-sky-500" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  </div>
);
