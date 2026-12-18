// Compare one uniformly random AES-256 key at the same success probability.
// See the derivation in /papers/mathematics sections 10–12.
export const universeYears = 13.8e9;
const secondsPerYear = 365.25 * 24 * 60 * 60;

export function searchYears(machines: number, stepsPerSecond: number) {
  const partition = 2 ** 256 / machines;
  const stepsPerYear = stepsPerSecond * secondsPerYear;
  return {
    classical: partition / 2 / stepsPerYear,
    grover: ((Math.PI / 8) * Math.sqrt(partition)) / stepsPerYear,
  };
}

// These are deliberately fictional search rates. We borrow the numeric peak
// floating-point operation counts solely to give the sliders familiar scales.
const h200Peak = 67e12;
const gpusPerServer = 8;
const serverKW = 10.2;
const wattsPerGPU = (serverKW * 1000) / gpusPerServer;
const usCents = 12.94;
const hoursIn2024 = 366 * 24;

function region(
  label: string,
  salesMWh: number,
  cents: number,
  source: string,
) {
  const servers = Math.floor((salesMWh * 1000) / (hoursIn2024 * serverKW));
  return {
    label,
    salesMWh,
    cents,
    watts: wattsPerGPU,
    source,
    servers,
    machines: servers * gpusPerServer,
    stepsPerSecond: h200Peak,
  };
}

export const regions = [
  region(
    "Los Angeles",
    21_347_075,
    22.61,
    "https://www.eia.gov/electricity/sales_revenue_price/pdf/table_10.pdf#page=4",
  ),
  region(
    "California",
    245_717_145,
    27.04,
    "https://www.eia.gov/electricity/state/california/",
  ),
  region(
    "United States",
    3_975_381_832,
    usCents,
    "https://www.eia.gov/electricity/state/unitedstates/",
  ),
];

export const searchPresets = [
  {
    label: "1 trillion",
    machines: 1,
    stepsPerSecond: 1e12,
    watts: 200,
    cents: usCents,
  },
  {
    label: "1 PS5",
    machines: 1,
    stepsPerSecond: 10.3e12,
    watts: 200,
    cents: usCents,
  },
  {
    label: "8 × H200",
    machines: gpusPerServer,
    stepsPerSecond: h200Peak,
    watts: wattsPerGPU,
    cents: usCents,
  },
  ...regions,
];

// USD assuming continuous operation and a constant tariff. Keep the same
// Julian year as searchYears, independent of the 2024 electricity data.
export function electricityCost(
  machines: number,
  years: number,
  watts: number,
  centsPerKWh: number,
) {
  const hourly = machines * (watts / 1000) * (centsPerKWh / 100);
  const annually = hourly * (secondsPerYear / 3600);
  return { hourly, annually, total: annually * years };
}
