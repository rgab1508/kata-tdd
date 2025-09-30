import { add } from './main';

test('empty string returns 0', () => {
    expect(add('')).toBe(0);
});