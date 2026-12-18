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
