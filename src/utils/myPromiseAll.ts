export function myPromiseAll<T>(promises: Promise<T>[]): Promise<T[]> {
    return new Promise((resolve, reject) => {
        if (promises.length === 0) return resolve([])
        const results: T[] = [];
        let completed = 0;
        promises.forEach((promise, index) => {
            Promise.resolve(promise).then((value) => {
                results[index] = value;
                completed += 1;
                if (completed === promises.length) {
                    resolve(results);
                }
            }).catch((err) => {
                reject(err)
            });
        });
    });
}