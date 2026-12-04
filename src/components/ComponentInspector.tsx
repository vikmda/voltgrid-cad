'use client';

import React from "react";
import { Trash2 } from 'lucide-react';
import { PlacedComponent } from "@/types/switchgear";

export interface ComponentInspectorProps {
    selectedComponent: PlacedComponent | undefined;
    onUnmount: (instance: string) => void;
}

export const ComponentInspector = React.memo(function ComponentInspector({
    selectedComponent,
    onUnmount,
}: ComponentInspectorProps) {
    return selectedComponent ? (
        /* Active 3D Component Inspector */


        <div className="p-3.5 rounded-lg border-2 border-blue-500 bg-blue-50/50 flex flex-col gap-2.5 transition-all shadow-xs" >
            <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 font-mono">
                    Selected Component
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">
                    Phase {selectedComponent.phase}
                </span>

            </div>

            <div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">
                    {selectedComponent.component.name}
                </h4>
                <p className="text-xs font-mono text-slate-500 mt-0.5">
                    ABB {selectedComponent.component.model} ({selectedComponent.component.id})
                </p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-blue-100 text-[11px] font-mono">
                <div>
                    <span className="text-slate-400 block text-[9px]">RATED</span>
                    <span className="font-bold text-slate-800">{selectedComponent.component.ratedCurrent}A</span>
                </div>
                <div>
                    <span className="text-slate-400 block text-[9px]">HEAT</span>
                    <span className="font-bold text-amber-700">{selectedComponent.component.heatWatts}W</span>
                </div>
                <div>
                    <span className="text-slate-400 block text-[9px]">PRICE</span>
                    <span className="font-bold text-slate-800">€{selectedComponent.component.price}</span>
                </div>
            </div>
            <button
                onClick={() => onUnmount(selectedComponent.instanceId)}
                className="mt-1 w-full flex items-center justify-center gap-1.5 py-1.5 rounded bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-xs font-semibold transition-colors cursor-pointer"
            >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Unmount from Rail</span>
            </button>
        </div >

    ) : (
        <div className="p-3 rounded-lg border border-dashed border-slate-300 text-slate-400 text-center text-xs font-mono">
            Click any breaker in 3D to inspect properties

        </div>







    )

});