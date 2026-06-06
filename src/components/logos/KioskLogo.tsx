import kioskLogo from '../../assets/ziosk-logo.svg?url';

interface KioskLogoProps {
  className?: string;
}

export function KioskLogo({ className = '' }: KioskLogoProps) {
  return (
    <img
      alt="Kiosk"
      src={kioskLogo}
      className={className}
    />
  );
}
