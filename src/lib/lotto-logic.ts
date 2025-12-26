export interface RankedNumber {
  number: number;
  score: number;
}
export interface PredictionSets {
  hotPick: number[];
  balancedMix: number[];
  longShot: number[];
}
export function parseData(raw: string): number[][] {
  return raw
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      // Handles commas, spaces, or tabs
      return line.split(/[\s,]+/).map(n => parseInt(n, 10)).filter(n => !isNaN(n));
    })
    .filter(arr => arr.length > 0);
}
export function analyze(history: number[][]): RankedNumber[] {
  if (history.length === 0) return [];
  // Logic: "Top is newest". We need to process from oldest to newest to apply incremental weights.
  // We'll reverse the array so the oldest draws are at the start.
  const chronological = [...history].reverse();
  const batchSize = 5;
  const frequencies: Record<number, number> = {};
  // Initialize all possible Mark Six numbers (1-49)
  for (let i = 1; i <= 49; i++) {
    frequencies[i] = 0;
  }
  // Group into batches of 5 and apply weight: (1 + (batchIndex * 0.1))
  for (let i = 0; i < chronological.length; i += batchSize) {
    const batchIndex = Math.floor(i / batchSize);
    const weight = 1 + (batchIndex * 0.1);
    const batch = chronological.slice(i, i + batchSize);
    batch.forEach(draw => {
      draw.forEach(num => {
        if (frequencies[num] !== undefined) {
          frequencies[num] += weight;
        }
      });
    });
  }
  return Object.entries(frequencies)
    .map(([num, score]) => ({
      number: parseInt(num, 10),
      score: parseFloat(score.toFixed(2)),
    }))
    .sort((a, b) => b.score - a.score);
}
export function generatePredictions(ranked: RankedNumber[]): PredictionSets {
  if (ranked.length < 49) return { hotPick: [], balancedMix: [], longShot: [] };
  const topScorers = ranked.slice(0, 15);
  const midScorers = ranked.slice(15, 35);
  const lowScorers = ranked.slice(35);
  const getRandom = (arr: RankedNumber[], count: number) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(n => n.number).sort((a, b) => a - b);
  };
  // 1. The Hot Pick: Top 6 overall scorers
  const hotPick = ranked.slice(0, 6).map(n => n.number).sort((a, b) => a - b);
  // 2. The Balanced Mix: 3 from top, 3 from mid
  const balancedMix = [
    ...getRandom(topScorers, 3),
    ...getRandom(midScorers, 3)
  ].sort((a, b) => a - b);
  // 3. The Long Shot: 2 top, 2 mid, 2 low (statistical variance)
  const longShot = [
    ...getRandom(topScorers, 2),
    ...getRandom(midScorers, 2),
    ...getRandom(lowScorers, 2)
  ].sort((a, b) => a - b);
  return { hotPick, balancedMix, longShot };
}