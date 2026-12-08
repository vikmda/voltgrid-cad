export function deepClone<T>(value: T): T {
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) {
        return value.map((item) => deepClone(item)) as unknown as T
    }
    const copy: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
        copy[key] = deepClone((value as Record<string, unknown>)[key]);
    }

    return copy as T;
}