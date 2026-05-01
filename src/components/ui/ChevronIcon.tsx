interface ChevronIconProps {
  className?: string;
  strokeColor?: string;
}

export function ChevronIcon({ className = '', strokeColor = '#000d25' }: ChevronIconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 5L12 19M12 19L6 13M12 19L18 13"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
