import { useEffect, useId, type ReactNode } from 'react';
import { ShoppingBag } from 'lucide-react';
import { attachHotmartButton, HOTMART_OFFER_ID } from '../lib/hotmart';

interface HotmartButtonProps {
  children: ReactNode;
  id?: string;
  size?: 'sm' | 'md' | 'lg';
  showBlinkDot?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function HotmartButton({
  children,
  id,
  size = 'md',
  showBlinkDot = true,
  fullWidth = false,
  className = '',
}: HotmartButtonProps) {
  const reactId = useId();
  const safeId = id ?? `hotmart_payment_${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useEffect(() => {
    let active = true;
    const attach = async () => {
      if (!active) return;
      await attachHotmartButton(`#${safeId}`, HOTMART_OFFER_ID);
    };
    attach();
    return () => {
      active = false;
    };
  }, [safeId]);

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs sm:text-sm gap-2 whitespace-nowrap',
    md: 'px-6 py-3.5 text-sm sm:text-base gap-2.5',
    lg: 'px-7 py-4 text-base sm:text-lg gap-3',
  }[size];

  return (
    <button
      id={safeId}
      type="button"
      data-hotmart-off={HOTMART_OFFER_ID}
      className={[
        'btn-pulse-wa inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-[#32d74b] via-[#22c55e] to-[#15803d] text-[#04140a] font-bold transition-colors duration-200 hover:from-[#4ade80] hover:to-[#16a34a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c451] cursor-pointer text-center leading-tight',
        sizeClasses,
        fullWidth ? 'w-full sm:w-auto' : '',
        className,
      ].join(' ')}
    >
      {showBlinkDot && (
        <span
          aria-hidden="true"
          className="blink-dot h-2 w-2 shrink-0 rounded-full bg-[#04140a]"
        />
      )}
      <ShoppingBag className={size === 'sm' ? 'h-4 w-4 shrink-0' : 'h-5 w-5 shrink-0'} />
      <span>{children}</span>
    </button>
  );
}
