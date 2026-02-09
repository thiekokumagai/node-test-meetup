import { describe, it, expect } from 'vitest';
import { divide } from '../src/divide';

describe('Divide', () => {
  it('should return 2 when 4 and 2 are passed', () => {
    // Given
    const a = 4;
    const b = 2;

    // When
    const result = divide(a, b)

    // Then
    expect(result).toBe(2);
  })

  it('should return an error when dividing by 0', () => {
    // Given
    const a = 4;
    const b = 0;

    // Then
    expect(() => divide(a, b)).toThrow('Division by zero');
  })
})