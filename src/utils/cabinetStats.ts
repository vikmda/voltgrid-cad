export interface CabinetStats {
  totalPrice: number;
  phaseACount: number;
  mostExpensiveModel: string | null;
}

import { PlacedComponent } from '@/types/switchgear';

export function getCabinetStats(items: PlacedComponent[]): CabinetStats {
  // 1. Total price of all mounted components
  const totalPrice = items.reduce((sum, item) => sum + item.component.price, 0);

  // 2. Count how many components are on Phase A
  const phaseACount = items.filter((item) => (item.phase === 'A')).length;

  // 3. Find the most expensive component
  const sorted = [...items].sort((a, b) => b.component.price - a.component.price);
  const mostExpensive = sorted[0]
  return {
    totalPrice,
    phaseACount,
    mostExpensiveModel: mostExpensive?.component.model ?? null,
  };
}
