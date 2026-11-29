import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function Card({ children, onClick, className = '' }: CardProps) {
  const interactive = typeof onClick === 'function';
  return (
    <div
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick?.();
            }
          : undefined
      }
      className={`bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl ${
        interactive ? 'active:scale-[0.98] cursor-pointer transition-transform' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
