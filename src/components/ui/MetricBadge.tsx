interface MetricBadgeProps {
  value: string;
  label: string;
}

export function MetricBadge({ value, label }: MetricBadgeProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-['Lato',sans-serif] font-bold text-3xl leading-none text-[var(--color-accent)] transition-colors duration-300 ease-in-out">
        {value}
      </span>
      <span className="font-['Lato',sans-serif] font-normal text-sm leading-[1.3] text-[var(--color-secondary)]">
        {label}
      </span>
    </div>
  );
}
