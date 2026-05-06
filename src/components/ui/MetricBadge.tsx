interface MetricBadgeProps {
  value: string;
  label: string;
}

export function MetricBadge({ value, label }: MetricBadgeProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-['Lato',sans-serif] font-normal text-[32px] leading-none text-[var(--color-accent)]">
        {value}
      </span>
      <span className="font-['Lato',sans-serif] font-normal text-[14px] leading-[1.3] text-[var(--color-secondary)]">
        {label}
      </span>
    </div>
  );
}
