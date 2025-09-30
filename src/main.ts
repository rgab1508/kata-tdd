export function add(numberStr: string): number {
  if (!numberStr.length) {
    return 0;
  }

  const defaultDelimiter = ',';
  const numbers = numberStr.split(defaultDelimiter).map(Number);
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  return sum;
}