import { Badge } from "@/components/ui/Badge";

export const PageHeader = ({
  title,
  description,
  badge,
}: {
  title: string;
  description: string;
  badge?: string;
}) => (
  <div className="mb-6 flex flex-col gap-3">
    {badge ? (
      <Badge tone="sky" className="w-fit">
        {badge}
      </Badge>
    ) : null}
    <div className="max-w-3xl space-y-3">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="text-sm leading-6 text-slate-600 sm:text-base">
        {description}
      </p>
    </div>
  </div>
);
