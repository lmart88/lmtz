import coxAutomotiveLogo from '../../assets/cox-automotive-logo.svg?url';

interface CoxAutomotiveLogoProps {
  className?: string;
}

export function CoxAutomotiveLogo({ className = '' }: CoxAutomotiveLogoProps) {
  return (
    <img
      alt="Cox Automotive"
      src={coxAutomotiveLogo}
      className={className}
    />
  );
}
