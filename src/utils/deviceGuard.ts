export interface CircuitBreaker {
    type: 'breaker';
    id: string;
    ratedCurrent: number;
    poles: number;
}
export interface VoltageRelay {
    type: 'relay';
    id: string;
    ratedCurrent: number;
    voltageRange: [number, number];
}

export type ElectricalDevice = CircuitBreaker | VoltageRelay;


export function getDeviceDescription(device: ElectricalDevice): string {
    if (device.type === 'breaker') return `Circuit Breaker ${device.id}: ${device.poles} poles, ${device.ratedCurrent}`
    if (device.type === 'relay') return `Voltage Relay ${device.id}: range ${device.voltageRange[0]} - ${device.voltageRange[1]}V, ${device.ratedCurrent}A`
    throw new Error('Unknown device type');
}


export function isCircuitBreaker(device: ElectricalDevice): device is CircuitBreaker {
    return device.type === 'breaker';
}