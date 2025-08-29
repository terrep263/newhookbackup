export interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showValue?: boolean;
}

export default function ProgressBar({ value, label, showValue }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full" role="region" aria-label={label ?? "progress"}>
      <div
        className="h-2 rounded-full bg-[var(--panel-2)]"
        role="progressbar"
        aria-valuenow={v}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="h-2 rounded-full bg-[var(--brand)]" style={{ width: `${v}%` }} />
      </div>
      {showValue ? <div className="sr-only">{v}%</div> : null}
    </div>
  );
}


