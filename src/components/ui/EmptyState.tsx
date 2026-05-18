import { Button } from "@/components/ui/Button";

export const EmptyState = ({
  title,
  message,
  actionLabel,
  onAction,
}: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) => (
  <div className="rounded-3xl border border-slate-200 bg-white/80 p-10 text-center shadow-sm">
    <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
    <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">{message}</p>
    {actionLabel && onAction ? (
      <Button type="button" className="mt-6" onClick={onAction}>
        {actionLabel}
      </Button>
    ) : null}
  </div>
);
