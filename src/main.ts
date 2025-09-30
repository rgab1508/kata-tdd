export function add(numberStr: string): number {
  if (!numberStr.length) {
    return 0;
  }

  const defaultDelimiter = ',';
  let delimiters = [defaultDelimiter, '\n'];

  const regex = new RegExp(`[${delimiters.join('')}]`);
  const numbers = numberStr.split(regex).map(num => parseInt(num, 10));

  return numbers.reduce((sum, num) => sum + num, 0);
}