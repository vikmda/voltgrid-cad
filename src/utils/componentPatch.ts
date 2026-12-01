import { ElectricalComponent } from "@/types/switchgear";


export type ComponentUpdatePatch = Partial<Omit<ElectricalComponent, 'id' | 'brand'>>;
export type ComponentPreview = Pick<ElectricalComponent, 'id' | 'model' | 'ratedCurrent'>


export function updateComponent(original: ElectricalComponent, patch: ComponentUpdatePatch): ElectricalComponent {
    return { ...original, ...patch }
}
