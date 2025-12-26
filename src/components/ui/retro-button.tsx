import React from 'react';
import { cn } from '@/lib/utils';
interface RetroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary';
}
export function RetroButton({ children, className, variant = 'default', ...props }: RetroButtonProps) {
  return (
    <button
      className={cn(
        "px-4 py-1 text-sm font-medium transition-all",
        "bg-[#C0C0C0] text-black border-t-2 border-l-2 border-white border-b-2 border-b-black border-r-2 border-r-black",
        "active:border-t-black active:border-l-black active:border-b-white active:border-r-white active:translate-y-[1px]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variant === 'primary' && "font-bold border-black outline-dotted outline-1 outline-offset-[-4px]",
        className
      )}
      {...props}
    >
      <span className="flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}