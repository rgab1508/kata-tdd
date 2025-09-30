import { add } from './main';

test('empty string returns 0', () => {
    expect(add('')).toBe(0);
});

test('single number returns the number itself', () => {
    expect(add('5')).toBe(5);
});

test('two numbers separated by a comma returns their sum', () => {
    expect(add('2,3')).toBe(5);
});

test('multiple numbers separated by commas returns their sum', () => {
    expect(add('1,2,3,4,5')).toBe(15);
});

test('handles large numbers correctly', () => {
    expect(add('1000,2000,3000')).toBe(6000);
});

test('should add even with new lines', () => {
    expect(add('1\n2,3')).toBe(6);
});

test('should handle multiple new lines', () => {
    expect(add('1\n2\n3,4')).toBe(10);
});

test('switched delimiters', () => {
    expect(add('//;\n1;2')).toBe(3);
});

test('switching delimiters with different character', () => {
    expect(add('//#\n2#3#5')).toBe(10);
});

test('negative numbers throw an exception', () => {
    expect(() => add('1,-2,3,-4')).toThrow('negatives not allowed: -2, -4');
});