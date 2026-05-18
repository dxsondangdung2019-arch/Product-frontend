import { Button } from "@/components/ui/Button";

export const ErrorState = ({
  title = "Không thể tải dữ liệu",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) => (
  <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-900 shadow-sm">
    <div className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-rose-800">{message}</p>
      </div>
      {onRetry ? (
        <Button type="button" variant="danger" onClick={onRetry}>
          Thử lại
        </Button>
      ) : null}
    </div>
  </div>
);
