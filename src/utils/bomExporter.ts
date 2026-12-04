import { Cabinet } from "@/types/switchgear";



export interface BomLineItem {
    id: string;
    model: string;
    name: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export function generateBomLines(cabinet: Cabinet): BomLineItem[] {
    const map = new Map<string, BomLineItem>();



    const allItems = cabinet.rails.flatMap((rail) => rail.components);
    for (const item of allItems) {
        const comp = item.component;
        const existing = map.get(comp.id)
        if (existing) {
            existing.quantity += 1;
            existing.totalPrice = existing.quantity * existing.unitPrice
        } else {
            map.set(comp.id, { id: comp.id, model: comp.model, name: comp.name, quantity: 1, unitPrice: comp.price, totalPrice: comp.price })
        }
    }
    return Array.from(map.values());
}


export function downloadBomCsv(cabinet: Cabinet): void {
    const lines = generateBomLines(cabinet);
    const header = 'Part ID,Model,Name,Quantity,Unit Price (EUR),Total Price (EUR)';
    const rows = lines.map(l => {
        return `${l.id},${l.model},"${l.name}",${l.quantity},${l.unitPrice},${l.totalPrice}`
    })
    const csv = [header, ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'voltgrid-bom.csv'
    a.click();а во
    URL.revokeObjectURL(url);
}