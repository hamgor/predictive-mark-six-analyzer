import React from 'react';
import { cn } from '@/lib/utils';
import { X, Minus, Square } from 'lucide-react';
interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}
export function RetroWindow({ title, children, className, contentClassName }: RetroWindowProps) {
  return (
    <div className={cn(
      "bg-[#C0C0C0] border-t-2 border-l-2 border-white border-b-2 border-b-black border-r-2 border-r-black p-[2px] shadow-sm select-none",
      className
    )}>
      {/* Title Bar */}
      <div className="bg-[#000080] h-6 flex items-center justify-between px-1 mb-1">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-4 h-4 bg-gray-400 border border-white" />
          <span className="text-white text-xs font-bold truncate tracking-tight">{title}</span>
        </div>
        <div className="flex gap-[2px]">
          <WindowButton icon={<Minus size={10} />} />
          <WindowButton icon={<Square size={10} />} />
          <WindowButton icon={<X size={10} />} className="ml-1" />
        </div>
      </div>
      {/* Menu Bar Placeholder */}
      <div className="flex gap-4 px-2 py-0.5 text-[11px] border-b border-gray-400 mb-1">
        <span className="cursor-default hover:bg-[#000080] hover:text-white px-1">File</span>
        <span className="cursor-default hover:bg-[#000080] hover:text-white px-1">Edit</span>
        <span className="cursor-default hover:bg-[#000080] hover:text-white px-1">Search</span>
        <span className="cursor-default hover:bg-[#000080] hover:text-white px-1">Help</span>
      </div>
      {/* Content Area */}
      <div className={cn(
        "bg-white border-t-2 border-l-2 border-gray-600 border-b-2 border-b-white border-r-2 border-r-white overflow-auto",
        contentClassName
      )}>
        {children}
      </div>
    </div>
  );
}
function WindowButton({ icon, className }: { icon: React.ReactNode; className?: string }) {
  return (
    <button className={cn(
      "w-4 h-4 bg-[#C0C0C0] border-t-white border-l-white border-b-black border-r-black border flex items-center justify-center active:border-t-black active:border-l-black active:border-b-white active:border-r-white",
      className
    )}>
      {icon}
    </button>
  );
}