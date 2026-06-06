import jcpenneyLogo from '../../assets/jcpenney-logo.svg?url';

interface JCPenneyLogoProps {
  className?: string;
}

export function JCPenneyLogo({ className = '' }: JCPenneyLogoProps) {
  return (
    <img
      alt="JCPenney"
      src={jcpenneyLogo}
      className={className}
    />
  );
}
