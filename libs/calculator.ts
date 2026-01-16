const roundToEpsilon = (value: number): number => {
  return Math.abs(value) < Number.EPSILON ? 0 : value;
};

export const add = (...numbers: number[]): number => {
  return roundToEpsilon(numbers.reduce((sum, num) => sum + num, 0));
};

export const subtract = (a: number, b: number): number => {
  return roundToEpsilon(a - b);
};

export const multiply = (a: number, b: number): number => {
  return roundToEpsilon(a * b);
};

export const divide = (a: number, b: number): number => {
  if (Math.abs(b) < Number.EPSILON) {
    throw new Error("0으로 나눌 수 없습니다");
  }
  return roundToEpsilon(a / b);
};

export const percentage = (value: number, percent: number): number => {
  return roundToEpsilon((value * percent) / 100);
};

export const compareDates = (date1: string, date2: string) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  if (d1 > d2) return false;
  if (d1 < d2) return true;
  return true;
};
