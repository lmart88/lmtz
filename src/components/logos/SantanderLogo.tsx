import santanderLogo from '../../assets/santander-logo.svg?url';

interface SantanderLogoProps {
  className?: string;
}

export function SantanderLogo({ className = '' }: SantanderLogoProps) {
  return (
    <img
      alt="Santander"
      src={santanderLogo}
      className={className}
    />
  );
}
