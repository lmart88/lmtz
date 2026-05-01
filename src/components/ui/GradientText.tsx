import type { ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  className?: string;
}

export function GradientText({ children, className = '' }: GradientTextProps) {
  return (
    <span className={`${className} bg-gradient-to-r from-[#35e1bc] to-[#29d0ef] bg-clip-text text-transparent`}>
      {children}
    </span>
  );
}
