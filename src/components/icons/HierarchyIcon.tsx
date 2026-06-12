interface HierarchyIconProps {
  className?: string;
  strokeWidth?: number;
}

export function HierarchyIcon({ className = '', strokeWidth = 1 }: HierarchyIconProps) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M26.3761 20.1476C24.9089 20.99 21.0621 22.7101 23.4051 24.8626C24.5496 25.914 25.8243 26.666 27.4269 26.666H36.5718C38.1744 26.666 39.4491 25.914 40.5936 24.8626C42.9366 22.7101 39.0898 20.99 37.6226 20.1476C34.1821 18.1722 29.8166 18.1722 26.3761 20.1476Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 9.33398C36 11.5431 34.2091 13.334 32 13.334C29.7909 13.334 28 11.5431 28 9.33398C28 7.12485 29.7909 5.33398 32 5.33398C34.2091 5.33398 36 7.12485 36 9.33398Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M43.7101 52.1476C42.2429 52.99 38.3961 54.7101 40.7391 56.8626C41.8836 57.914 43.1583 58.666 44.7609 58.666H53.9058C55.5084 58.666 56.7831 57.914 57.9276 56.8626C60.2706 54.7101 56.4238 52.99 54.9566 52.1476C51.5161 50.1722 47.1506 50.1722 43.7101 52.1476Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M53.334 41.334C53.334 43.5431 51.5431 45.334 49.334 45.334C47.1248 45.334 45.334 43.5431 45.334 41.334C45.334 39.1248 47.1248 37.334 49.334 37.334C51.5431 37.334 53.334 39.1248 53.334 41.334Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M9.04406 52.1476C7.57689 52.99 3.73007 54.7101 6.07304 56.8626C7.21756 57.914 8.49227 58.666 10.0949 58.666H19.2398C20.8424 58.666 22.1171 57.914 23.2616 56.8626C25.6046 54.7101 21.7577 52.99 20.2906 52.1476C16.8501 50.1722 12.4845 50.1722 9.04406 52.1476Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.666 41.334C18.666 43.5431 16.8752 45.334 14.666 45.334C12.4569 45.334 10.666 43.5431 10.666 41.334C10.666 39.1248 12.4569 37.334 14.666 37.334C16.8752 37.334 18.666 39.1248 18.666 41.334Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M32.0007 34.666V41.3327M32.0007 41.3327L38.6673 45.3327M32.0007 41.3327L25.334 45.3327"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
