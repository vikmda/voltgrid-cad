export type ThermalLevel = 'OK' | 'WARNING' | 'CRITICAL';

export interface ThermalReport {
    level: ThermalLevel;
    recommendation: string;
    fansRequired: number;
}

export function evaluateThermalStatus(totalHeatsWatts: number): ThermalReport {
    if (totalHeatsWatts <= 80) {
        return { level: 'OK', fansRequired: 0, recommendation: 'Natural convection cooling sufficient' }
    }
    if (totalHeatsWatts <= 150) {
        return { level: 'WARNING', fansRequired: 1, recommendation: 'Install 1x ABB Filter Fan(120m³/ h)' }
    }
    else {
        return { level: 'CRITICAL', fansRequired: 2, recommendation: 'Active Cabinet Cooling Unit Required!' }
    }
}