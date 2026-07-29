import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../../src/components/ui/Button';

describe('Button Component', () => {
  it('renders correctly', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText('Click Me')).toBeDefined();
  });

  it('calls onClick when clicked', () => {
    let clicked = false;
    render(<Button onClick={() => clicked = true}>Click Me</Button>);
    fireEvent.click(screen.getByText('Click Me'));
    expect(clicked).toBe(true);
  });
});
