'use client';



import React, { useState, useEffect } from 'react';
import { PlacedComponent } from '@/types/switchgear';



interface BomSummaryBadgeProps {
  components: PlacedComponent[];
}


export function BomSummaryBadge({ components }: BomSummaryBadgeProps) {
  const [secondsOpen, setSecondsOpen] = useState(0);

  // 1. Live session timer
  useEffect(() => {
    const id = setInterval(() => {
      setSecondsOpen((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // 2. Sort components by price (most expensive first)
  const sorted = [...components].sort(
    (a: PlacedComponent, b: PlacedComponent) => b.component.price - a.component.price
  );

  const handleExport = () => {
    alert(`Exported ${sorted.length} components!`);
  };

  return (
    <div className="p-3 bg-white border border-slate-200 rounded text-xs">
      <div className="font-bold mb-2">Session active: {secondsOpen}s</div>

      <ul className="space-y-1 mb-2">
        {sorted.map((item: PlacedComponent) => (
          <li key={item.instanceId}>
            {item.component.model} — €{item.component.price}
          </li>
        ))}
      </ul>

      <button
        onClick={handleExport}
        className="px-2 py-1 bg-red-600 text-white rounded"
      >
        Export JSON
      </button>
    </div>
  );
}
