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
    expect(add('1000,2000,3000')).toBe(1000);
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

test('multiple negative numbers throw an exception', () => {
    expect(() => add('-1,-2,-3')).toThrow('negatives not allowed: -1, -2, -3');
});

test('Numbers bigger than 1000 should be ignored', () => {
    expect(add('2,1001')).toBe(2);
});

test('Delimiters can be of any length', () => {
    expect(add('//[***]\n1***2***3')).toBe(6);
});

test('Allow multiple delimiters', () => {
    expect(add('//[*][%]\n1*2%3')).toBe(6);
});

test('Allow multiple delimiters with length longer than one char', () => {
    expect(add('//[***][%%]\n1***2%%3')).toBe(6);
});

test('complex delimiter scenario', () => {
    expect(add('//[**][%%][@@]\n1**2%%3@@4')).toBe(10);
});

test('complex delimiter with special regex characters', () => {
    expect(add('//[.*][%$][+]\n1.*2%$3+4')).toBe(10);
});