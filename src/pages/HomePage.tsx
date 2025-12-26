import React, { useState, useMemo } from 'react';
import { RetroWindow } from '@/components/ui/retro-window';
import { RetroButton } from '@/components/ui/retro-button';
import { PredictionsDisplay } from '@/components/predictions-display';
import { parseData, analyze, generatePredictions, RankedNumber } from '@/lib/lotto-logic';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Terminal, Database, TrendingUp, Sparkles, RefreshCw } from 'lucide-react';
const INITIAL_DATA = `1, 10, 22, 29, 33, 41
4, 12, 18, 25, 30, 48
7, 14, 21, 31, 35, 42
2, 11, 23, 34, 44, 49
5, 13, 19, 26, 36, 47
8, 15, 24, 32, 37, 43
3, 16, 27, 38, 45, 46
6, 17, 20, 28, 39, 40
9, 22, 33, 41, 44, 48
1, 2, 3, 4, 5, 6
10, 11, 12, 13, 14, 15
20, 21, 22, 23, 24, 25
30, 31, 32, 33, 34, 35
40, 41, 42, 43, 44, 45
46, 47, 48, 49, 1, 2
3, 7, 11, 15, 19, 23
27, 31, 35, 39, 43, 47
2, 6, 10, 14, 18, 22
26, 30, 34, 38, 42, 46
5, 9, 13, 17, 21, 25`;
export function HomePage() {
  const [rawInput, setRawInput] = useState(INITIAL_DATA);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<{
    ranked: RankedNumber[];
    predictions: ReturnType<typeof generatePredictions>;
  } | null>(null);
  const handleAnalyze = () => {
    setIsProcessing(true);
    // Simulate legacy system processing delay
    setTimeout(() => {
      const history = parseData(rawInput);
      const ranked = analyze(history);
      const predictions = generatePredictions(ranked);
      setResults({ ranked, predictions });
      setIsProcessing(false);
    }, 800);
  };
  const chartData = useMemo(() => {
    if (!results) return [];
    return results.ranked.slice(0, 12).map(r => ({
      name: `#${r.number}`,
      score: r.score
    }));
  }, [results]);
  return (
    <div className="min-h-screen bg-[#008080] font-mono p-4 md:p-8">
      {/* Scanline Effect Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Bar */}
        <header className="flex items-center justify-between bg-[#C0C0C0] border-t-2 border-l-2 border-white border-b-2 border-b-black border-r-2 border-r-black px-4 py-2 mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-[#000080] p-1">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter">RETROLOTTO 98</h1>
          </div>
          <div className="text-xs bg-white border-inset p-1 px-3 border-2 border-gray-500 font-bold">
            SYSTEM STATUS: {isProcessing ? 'PROCESSING...' : 'READY'}
          </div>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Data Input Window */}
          <div className="lg:col-span-4 h-full">
            <RetroWindow title="NOTEPAD - DRAW_HISTORY.TXT" contentClassName="h-[500px] flex flex-col">
              <textarea
                className="w-full h-full p-4 resize-none focus:outline-none text-sm font-mono leading-relaxed selection:bg-[#000080] selection:text-white"
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                spellCheck={false}
              />
            </RetroWindow>
          </div>
          {/* Analysis & Visualization */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex justify-center mb-4">
              <RetroButton 
                variant="primary" 
                className="text-lg px-12 py-3" 
                onClick={handleAnalyze}
                disabled={isProcessing}
              >
                {isProcessing ? <RefreshCw className="animate-spin" /> : <TrendingUp />}
                ANALYZE & PREDICT
              </RetroButton>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <RetroWindow title="STATISTICAL_ENGINE.EXE - FREQUENCY CHART" contentClassName="h-[300px] p-4 bg-black">
                {results ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#00FF00" fontSize={10} />
                      <YAxis stroke="#00FF00" fontSize={10} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#C0C0C0', border: '2px solid black', color: 'black' }}
                        itemStyle={{ color: '#000080' }}
                      />
                      <Bar dataKey="score" fill="#00FF00" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-[#00FF00] font-mono text-sm opacity-50">
                    <Terminal size={48} className="mb-4" />
                    <p>AWAITING CALCULATION...</p>
                  </div>
                )}
              </RetroWindow>
              <RetroWindow title="PREDICTOR_V1.0.MSI - GENERATED SETS" contentClassName="p-6 bg-[#808080]">
                {results ? (
                  <PredictionsDisplay predictions={results.predictions} />
                ) : (
                  <div className="text-center py-12 text-white/70 italic text-sm">
                    No data analyzed. Please click the primary action button above.
                  </div>
                )}
              </RetroWindow>
            </div>
          </div>
        </div>
        {/* Taskbar */}
        <footer className="fixed bottom-0 left-0 right-0 h-10 bg-[#C0C0C0] border-t-2 border-white flex items-center px-1 z-40">
          <button className="flex items-center gap-1 bg-[#C0C0C0] border-t-2 border-l-2 border-white border-b-2 border-b-black border-r-2 border-r-black px-2 py-0.5 font-bold text-sm h-8 hover:bg-gray-300">
            <div className="w-4 h-4 bg-[#000080] flex items-center justify-center"><Sparkles size={10} className="text-white"/></div>
            Start
          </button>
          <div className="mx-2 h-6 w-[2px] bg-gray-400 border-r border-white" />
          <div className="flex-1 flex gap-1 overflow-hidden">
            <div className="bg-[#e0e0e0] border-inset border-2 border-gray-500 px-3 py-0.5 text-xs font-bold flex items-center gap-2 max-w-[150px] truncate">
              <Database size={12}/> Analysis.exe
            </div>
          </div>
          <div className="bg-[#C0C0C0] border-inset border-2 border-gray-500 px-3 h-8 flex items-center text-xs font-bold">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </footer>
      </div>
    </div>
  );
}