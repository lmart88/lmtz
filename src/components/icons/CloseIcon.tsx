interface CloseIconProps {
  className?: string;
}

export function CloseIcon({ className = '' }: CloseIconProps) {
  return (
    <svg className={className} width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.75 8.75L33.25 33.25M33.25 8.75L8.75 33.25" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  );
}
