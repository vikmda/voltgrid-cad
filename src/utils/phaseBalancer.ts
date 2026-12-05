interface LoadItem {
    id: string;
    ratedCurrent: number;
}
interface BalancedResult {
    A: string[];
    B: string[];
    C: string[];
    loads: { A: number; B: number; C: number }
}

export function balancedPhases(items: LoadItem[]): BalancedResult {
    const sorted = [...items].sort((a, b) => b.ratedCurrent - a.ratedCurrent);
    const result: BalancedResult = { A: [], B: [], C: [], loads: { A: 0, B: 0, C: 0 } }
    for (const item of sorted) {
        let minPhase: 'A' | 'B' | 'C' = 'A';
        if (result.loads.B < result.loads[minPhase]) minPhase = 'B';
        if (result.loads.C < result.loads[minPhase]) minPhase = 'C';
        result[minPhase].push(item.id)
        result.loads[minPhase] += item.ratedCurrent;
    }
    return result;
}
