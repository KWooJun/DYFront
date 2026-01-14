export const commaNumber = (value: number) => {
  if (Object.is(value, -0)) {
    return "0";
  }
  return Number(value || 0).toLocaleString();
};

export const parseNumber = (value: string | number): number => {
  if (typeof value === "number") return value;
  return Number(value.replace(/,/g, ""));
};
