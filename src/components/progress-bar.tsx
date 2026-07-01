import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showPercent?: boolean;
  className?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  max,
  label,
  showPercent = true,
  className,
  barClassName,
}: ProgressBarProps) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className={cn("space-y-2", className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-sm">
          {label && <span className="font-medium">{label}</span>}
          {showPercent && (
            <span className="text-muted-foreground">
              {value.toLocaleString()} / {max.toLocaleString()} ({percent}%)
            </span>
          )}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full bg-indigo-600 transition-all duration-500",
            barClassName
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
