export function add(numberStr: string): number {
  if (!numberStr.length) {
    return 0;
  }

  const defaultDelimiter = ',';
  let delimiters = [defaultDelimiter, '\n'];

  if(numberStr.startsWith('//')) {
    const delimiterEndIndex = numberStr.indexOf('\n');
    const delimiterSection = numberStr.substring(2, delimiterEndIndex);

    if(delimiterSection.startsWith('[') && delimiterSection.endsWith(']')) {
      const customDelimiters = delimiterSection.match(/\[([^\]]+)\]/g);
      if(customDelimiters) {
        delimiters = customDelimiters.map(d => d.slice(1, -1));
      }
    } else {
      delimiters = [delimiterSection];
    }

    numberStr = numberStr.substring(delimiterEndIndex + 1);
  }

  const escapedDelimiters = delimiters.map(d => d.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  const regex = new RegExp(escapedDelimiters.join('|'), 'g');
  const numbers = numberStr.split(regex).map(num => parseInt(num, 10));

  const { sum, negativeNumbers } = numbers.reduce<{ sum: number; negativeNumbers: number[]}>((acc, num) => {
    if(num < 0) {
      acc.negativeNumbers.push(num);
      return acc;
    }

    if(num > 1000) {
      return acc;
    }

    acc.sum += num;
    return acc;
  }, {sum: 0, negativeNumbers: []});

  if(negativeNumbers.length) {
    throw new Error(`negatives not allowed: ${negativeNumbers.join(', ')}`);
  }

  return sum;
}