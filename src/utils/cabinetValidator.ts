import { Cabinet } from "@/types/switchgear";

export function isValidCabinet(data: unknown): data is Cabinet {
    if (data === null || typeof data !== 'object') return false;
    const obj = data as Record<string, unknown>;
    return (
        typeof obj.id === 'string' &&
        typeof obj.name === 'string' &&
        typeof obj.widthMm === 'number' &&
        typeof obj.heightMm === 'number' &&
        typeof obj.depthMm === 'number' &&
        Array.isArray(obj.rails)
    );


}

export function parseCabinetJson(rawJson: string): Cabinet | null {

    try {
        const parsed: unknown = JSON.parse(rawJson);
        if (!isValidCabinet(parsed)) return null;
        return parsed;
    } catch {
        return null;
    }

}