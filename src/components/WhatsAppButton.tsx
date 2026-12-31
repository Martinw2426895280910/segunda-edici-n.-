import type { ReactNode } from 'react';

interface WhatsAppButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'green' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  showBlinkDot?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.55 2 2.09 6.46 2.09 11.95c0 1.75.46 3.46 1.33 4.97L2 22l5.21-1.37a9.9 9.9 0 0 0 4.82 1.23h.01c5.49 0 9.95-4.46 9.95-9.95C21.99 6.46 17.53 2 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.08 0-1.46.77-2.18 1.04-2.48.27-.29.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.29.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.34.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

export function WhatsAppButton({
  href,
  children,
  variant = 'green',
  size = 'md',
  showBlinkDot = true,
  fullWidth = false,
  className = '',
}: WhatsAppButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs sm:text-sm gap-2 whitespace-nowrap',
    md: 'px-6 py-3.5 text-sm sm:text-base gap-2.5',
    lg: 'px-7 py-4 text-base sm:text-lg gap-3',
  }[size];

  const variantClasses =
    variant === 'gold'
      ? 'btn-pulse-gold bg-gradient-to-r from-[#f5c451] via-[#f7d276] to-[#e4ab2e] text-[#050914] font-bold hover:from-[#ffd670] hover:to-[#f5c451]'
      : 'btn-pulse-wa bg-gradient-to-b from-[#15803d] via-[#166534] to-[#14532d] text-white font-bold hover:from-[#16a34a] hover:via-[#15803d] hover:to-[#166534]';

  const dotColor = variant === 'gold' ? 'bg-[#050914]' : 'bg-white';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        'inline-flex items-center justify-center rounded-xl transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c451] cursor-pointer text-center leading-tight',
        sizeClasses,
        variantClasses,
        fullWidth ? 'w-full sm:w-auto' : '',
        className,
      ].join(' ')}
    >
      {showBlinkDot && (
        <span
          aria-hidden="true"
          className={`relative z-10 blink-dot h-2 w-2 shrink-0 rounded-full ${dotColor}`}
        />
      )}
      <WhatsAppIcon
        className={`relative z-10 ${size === 'sm' ? 'h-4 w-4 shrink-0' : 'h-5 w-5 shrink-0'}`}
      />
      <span className="relative z-10">{children}</span>
    </a>
  );
}
