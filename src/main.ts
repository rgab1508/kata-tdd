export function add(numberStr: string): number {
  if (!numberStr.length) {
    return 0;
  }

  const defaultDelimiter = ',';
  let delimiters = [defaultDelimiter, '\n'];

  if(numberStr.startsWith('//')) {
    const delimiterEndIndex = numberStr.indexOf('\n');
    const delimiterSection = numberStr.substring(2, delimiterEndIndex);
    delimiters = [delimiterSection];
    numberStr = numberStr.substring(delimiterEndIndex + 1);
  }

  console.log('delimiters', delimiters)

  const regex = new RegExp(`[${delimiters.join('')}]`);
  const numbers = numberStr.split(regex).map(num => parseInt(num, 10));

  return numbers.reduce((sum, num) => sum + num, 0);
}