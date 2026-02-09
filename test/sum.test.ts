import { describe, it, expect } from 'vitest';
import { sum } from '../src/sum';

describe('sum', () => {
  it('should return 3 when 1 and 2 are passed', () => {
    // Given or Arrange
    const a = 1;
    const b = 2;
    // When or Act
    const result = sum(a, b)

    // Then or Assert
    expect(result).toBe(3);
  });
});

// FIRST `´

// Fast
// Independent
// Repeatable
// Self-Validating
// Timely

// TDD - Test Driven Development

// RED - GREEN - REFACTOR