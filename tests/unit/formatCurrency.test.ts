import { describe, it, expect } from 'vitest';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

describe('formatCurrency', () => {
  it('formats a number to USD currency string', () => {
    expect(formatCurrency(1249.99)).toBe('$1,249.99');
  });

  it('handles zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });
});
