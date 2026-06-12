interface UsabilityIconProps {
  className?: string;
  strokeWidth?: number;
}

export function UsabilityIcon({ className = '', strokeWidth = 1 }: UsabilityIconProps) {
  return (
    <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M51.8457 52.4316L60.0108 60.5968" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56.3829 40.637C56.3829 31.618 49.0716 24.3066 40.0528 24.3066C31.0339 24.3066 23.7227 31.618 23.7227 40.637C23.7227 49.6559 31.0339 56.9673 40.0528 56.9673C49.0716 56.9673 56.3829 49.6559 56.3829 40.637Z" stroke="currentColor" stroke-width={strokeWidth} stroke-linejoin="round"/>
    <path d="M37.3163 34.2871C36.0162 34.3659 35.1889 34.5826 34.5928 35.1787C33.9967 35.7749 33.78 36.6022 33.7012 37.9023M42.7872 34.2871C44.0873 34.3659 44.9146 34.5826 45.5108 35.1787C46.1069 35.7749 46.3236 36.6022 46.4024 37.9023M46.3884 43.5798C46.2991 44.762 46.0747 45.5329 45.5108 46.0968C44.9146 46.693 44.0873 46.9097 42.7872 46.9885M37.3163 46.9885C36.0162 46.9097 35.1889 46.693 34.5928 46.0968C34.0289 45.5329 33.8045 44.762 33.7152 43.5798" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56.8892 27.1366C56.8892 15.9159 56.8892 10.3056 53.4034 6.8198C49.9176 3.33398 44.3074 3.33398 33.0869 3.33398H27.1363C15.9158 3.33398 10.3055 3.33398 6.81975 6.8198C3.33398 10.3056 3.33398 15.9159 3.33398 27.1366V33.0873C3.33398 44.3079 3.33398 49.9183 6.81975 53.4041C9.98276 56.5671 14.8951 56.86 24.161 56.8871H25.6487" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="18.2852" y1="11.0156" x2="23.3088" y2="11.0156" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round"/>
    <line x1="8.91992" y1="11.0156" x2="13.9436" y2="11.0156" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round"/>
    <path d="M3.33398 18.2129H56.8892" stroke="currentColor" stroke-width={strokeWidth} stroke-linejoin="round"/>
    </svg>
  );
}