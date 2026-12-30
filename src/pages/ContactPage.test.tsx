import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactPage } from './ContactPage';

describe('ContactPage', () => {
  const writeText = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
  });

  afterEach(() => {
    writeText.mockClear();
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('reveals email and shows temporary copied toast after copy', async () => {
    render(<ContactPage />);

    fireEvent.click(screen.getByRole('button', { name: /email/i }));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /brennancarson3@gmail.com/i }));
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith('brennancarson3@gmail.com');
    expect(screen.getByRole('status')).toHaveTextContent('Copied email');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1500);
    });

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
