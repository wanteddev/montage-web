export const clamp = (value: number, [min, max]: [number, number]) =>
  Math.min(max, Math.max(min, value));

const getDecimalCount = (value: number) => {
  const [mantissa = '', exponent = '0'] = value.toString().split('e');
  const decimalLength = mantissa.split('.')[1]?.length ?? 0;

  return Math.max(0, decimalLength - Number(exponent));
};

/**
 * Rounds to as many decimals as the given units carry, so a value moved by a
 * fractional `step` keeps its fraction without the floating point noise
 * (`0.1 + 0.2` → `0.3`).
 */
export const roundToUnits = (value: number, units: Array<number>) => {
  const power = Math.pow(10, Math.max(...units.map(getDecimalCount)));

  return Math.round(value * power) / power;
};

export const convertValueToPercentage = (
  value: number,
  min: number,
  max: number,
) => {
  const maxSteps = max - min;
  const percentPerStep = 100 / maxSteps;
  const percentage = percentPerStep * (value - min);
  return clamp(percentage, [0, 100]);
};

export const linearScale = (
  input: readonly [number, number],
  output: readonly [number, number],
) => {
  return (value: number) => {
    if (input[0] === input[1] || output[0] === output[1]) return output[0];
    const ratio = (output[1] - output[0]) / (input[1] - input[0]);
    return output[0] + ratio * (value - input[0]);
  };
};

export const getClosestThumbIndex = (
  values: Array<number>,
  nextValue: number,
) => {
  if (values.length === 1) return 0;
  const distances = values.map((value) => Math.abs(value - nextValue));
  const closestDistance = Math.min(...distances);

  const firstIndex = distances.indexOf(closestDistance);
  const lastIndex = distances.lastIndexOf(closestDistance);

  /**
   * When thumbs sit on the exact same value, `indexOf` always resolves to the
   * leftmost one. Pick the thumb on the side being dragged instead, otherwise
   * stacked thumbs can no longer be pulled apart.
   */
  if (firstIndex !== lastIndex && values[firstIndex] === values[lastIndex]) {
    return nextValue > values[firstIndex]! ? lastIndex : firstIndex;
  }

  return firstIndex;
};
