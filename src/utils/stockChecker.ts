interface StockInfo {
    id: string;
    inStock: boolean;
    leadTimeDays: number;
}

interface StockCheckSummary {
    available: StockInfo[];
    failedIds: string[];
}


function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
};

async function fetchComponentStock(componentId: string): Promise<StockInfo> {
    await delay(300)
    if (Math.random() < 0.2) {
        throw new Error(`Warehouse timeout for ${componentId}`)
    } else {
        return { id: componentId, inStock: true, leadTimeDays: 3 };
    }

}
export async function checkCabinetStock(componentIds: string[]): Promise<StockCheckSummary> {
    const results = await Promise.allSettled(
        componentIds.map((id) => fetchComponentStock(id))
    );

    const available: StockInfo[] = [];
    const failedIds: string[] = [];
    results.forEach((res, index) => {
        if (res.status === 'fulfilled') {
            available.push(res.value)
        } else {
            failedIds.push(componentIds[index]);
        }
    });
    return { available, failedIds }

}
