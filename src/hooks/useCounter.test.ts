import { describe, it, expect } from 'vitest';
import { useCounter } from '../hooks/useCounter';
import { renderHook, act } from '@testing-library/react';

describe('useCounter', () => {
  it('returns initial count of 0', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('returns custom initial value', () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  it('increments count by 1', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(1);
  });

  it('decrements count by 1', () => {
    const { result } = renderHook(() => useCounter(5));
    act(() => {
      result.current.decrement();
    });
    expect(result.current.count).toBe(4);
  });

  it('resets count to 0', () => {
    const { result } = renderHook(() => useCounter(42));
    act(() => {
      result.current.reset();
    });
    expect(result.current.count).toBe(0);
  });

  it('allows counter to go negative', () => {
    const { result } = renderHook(() => useCounter(0));
    act(() => {
      result.current.decrement();
      result.current.decrement();
    });
    expect(result.current.count).toBe(-2);
  });
});
