interface MetricBadgeProps {
  value: string;
  label: string;
}

export function MetricBadge({ value, label }: MetricBadgeProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-['Lato',sans-serif] font-normal text-[32px] leading-none text-[#21f4ff]">
        {value}
      </span>
      <span className="font-['Lato',sans-serif] font-normal text-[14px] leading-[1.3] text-[#d1e5ec]">
        {label}
      </span>
    </div>
  );
}
