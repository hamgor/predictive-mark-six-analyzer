import React from 'react';
import { Card } from '@/components/ui/card';
import { RetroWindow } from '@/components/ui/retro-window';
interface PredictionsDisplayProps {
  predictions: {
    hotPick: number[];
    balancedMix: number[];
    longShot: number[];
  };
}
export function PredictionsDisplay({ predictions }: PredictionsDisplayProps) {
  const { hotPick, balancedMix, longShot } = predictions;
  if (!hotPick.length) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <SetCard title="HOT PICK" numbers={hotPick} subtitle="Highest Probability" color="bg-red-500" />
      <SetCard title="BALANCED" numbers={balancedMix} subtitle="Weighted Mix" color="bg-blue-500" />
      <SetCard title="LONG SHOT" numbers={longShot} subtitle="High Variance" color="bg-green-600" />
    </div>
  );
}
function SetCard({ title, numbers, subtitle, color }: { title: string; numbers: number[]; subtitle: string; color: string }) {
  return (
    <div className="bg-white border-2 border-gray-400 p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
      <div className="border-b border-dashed border-gray-300 pb-2 mb-3">
        <h3 className="text-sm font-bold tracking-tighter text-gray-800">{title}</h3>
        <p className="text-[10px] text-muted-foreground uppercase">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        {numbers.map((num) => (
          <div
            key={num}
            className={`w-10 h-10 rounded-full ${color} text-white flex items-center justify-center font-bold text-lg border-2 border-black/20 shadow-inner`}
          >
            {num}
          </div>
        ))}
      </div>
      <div className="mt-4 pt-2 border-t border-dashed border-gray-300 text-center">
        <span className="text-[9px] font-mono text-gray-400">RETROLOTTO-98 SECURE TICKET</span>
      </div>
    </div>
  );
}