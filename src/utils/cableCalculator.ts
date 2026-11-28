


export interface cableCalculator {
  current: number;
  section: number;
  voltageDropPercent: number;
  isSafe: boolean;
  warning?: string;

}


export function calculateCable(load: number, distance: number, voltage: number): cableCalculator {


  // 1. Считаем ток
  let current = voltage === 230 ? load / 230 : load / (voltage * 1.732);


  // 2. Подбираем сечение кабеля (мм2)
  let section = 16;
  if (current < 16) {
    section = 2.5;
  } else if (current < 25) {
    section = 4;
  } else if (current < 32) {
    section = 6;
  } else if (current < 50) {
    section = 10;
  } else {
    section = 16;
  }

  // 3. Считаем потерю напряжения (%)
  // Формула: dU = (2 * L * I) / (gamma * S * V) * 100
  const gamma = 56; // проводимость меди
  const rawDrop = (2 * distance * current) / (gamma * section * voltage) * 100;

  const voltageDropPercent = Number(rawDrop.toFixed(2));

  const isSafe = voltageDropPercent <= 4;


  return {
    current,
    section,
    voltageDropPercent,
    isSafe,
    warning: !isSafe ? 'WARNING: Voltage drop exceeds 4% standard IEC 60364!' : undefined
  }
}