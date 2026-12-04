export function shallowEqual<T extends Record<string, unknown>>(objA: T, objB: T): boolean {
    if (objA === objB) return true;
    const objectA = Object.keys(objA)
    const objectB = Object.keys(objB)
    if (objectA.length !== objectB.length) return false;
    for (const key of objectA) {
        if (objA[key] !== objB[key]) return false;
    }
    return true;
}

