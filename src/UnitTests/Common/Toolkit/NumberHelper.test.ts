import { NumberHelper } from '../../../Common/Toolkit/NumberHelper';

describe('NumberHelper.coerce', () => {
  test('returns the value when it is within the limits', () => {
    expect(NumberHelper.coerce(10, 20, 15)).toBe(15);
  });

  test('coerces values below the minimum', () => {
    expect(NumberHelper.coerce(10, 20, 5)).toBe(10);
  });

  test('coerces values above the maximum', () => {
    expect(NumberHelper.coerce(10, 20, 25)).toBe(20);
  });
});

describe('NumberHelper.getNumberFromString', () => {
  test('parses comma as decimal separator', () => {
    expect(NumberHelper.getNumberFromString('123,45', ',')).toBe(123.45);
  });

  test('parses dot as decimal separator', () => {
    expect(NumberHelper.getNumberFromString('123.45', '.')).toBe(123.45);
  });

  test('removes thousands separators for comma decimal separator', () => {
    expect(NumberHelper.getNumberFromString('123.000,45', ',')).toBe(123000.45);
  });

  test('uses comma as decimal separator by default', () => {
    expect(NumberHelper.getNumberFromString('123,45')).toBe(123.45);
  });

  test('returns zero for an empty string', () => {
    expect(NumberHelper.getNumberFromString('')).toBe(0);
  });
});

describe('NumberHelper.getNumberFromNode', () => {
  test('reads a number from a text node element', () => {
    const node = document.createElement('span');
    node.innerHTML = '123,45';

    expect(NumberHelper.getNumberFromNode(node)).toBe(123.45);
  });

  test('reads a number from a nested element', () => {
    const node = document.createElement('div');
    node.innerHTML = '<span>123.000,45</span>';

    expect(NumberHelper.getNumberFromNode(node)).toBe(123000.45);
  });

  test('reads a number through multiple nested elements', () => {
    const node = document.createElement('div');
    node.innerHTML = '<section><article><strong>987.654,32</strong></article></section>';

    expect(NumberHelper.getNumberFromNode(node)).toBe(987654.32);
  });
});

describe('NumberHelper.getAWP', () => {
  test('calculates AWP from experience and training points', () => {
    expect(NumberHelper.getAWP(123, 456)).toBe(194);
  });

  test('returns NaN when both values are zero', () => {
    expect(NumberHelper.getAWP(0, 0)).toBeNaN();
  });
});
