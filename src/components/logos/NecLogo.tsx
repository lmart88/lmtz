import necLogo from '../../assets/nec-logo.svg?url';

interface NecLogoProps {
  className?: string;
}

export function NecLogo({ className = '' }: NecLogoProps) {
  return (
    <img
      alt="NEC"
      src={necLogo}
      className={className}
    />
  );
}
