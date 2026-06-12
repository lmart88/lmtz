interface SupportIconProps {
  className?: string;
  strokeWidth?: number;
}

export function SupportIcon({ className = '', strokeWidth = 1 }: SupportIconProps) {
  return (
    <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.33398 29.334C11.5519 22.8215 20.3826 22.5149 26.6673 29.334M22.6542 12.0007C22.6542 15.6825 19.6652 18.6673 15.9781 18.6673C12.2909 18.6673 9.3019 15.6825 9.3019 12.0007C9.3019 8.31875 12.2909 5.33398 15.9781 5.33398C19.6652 5.33398 22.6542 8.31875 22.6542 12.0007Z" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round"/>
    <path d="M37.334 58.666C43.5519 52.1536 52.3826 51.8469 58.6673 58.666M54.6542 41.3327C54.6542 45.0146 51.6652 47.9993 47.9781 47.9993C44.2909 47.9993 41.3019 45.0146 41.3019 41.3327C41.3019 37.6508 44.2909 34.666 47.9781 34.666C51.6652 34.666 54.6542 37.6508 54.6542 41.3327Z" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round"/>
    <path d="M8 37.3333C8 47.6533 16.3467 56 26.6667 56L24 50.6667" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M40 8H56M40 16H56M40 24H49.3333" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  );
}
