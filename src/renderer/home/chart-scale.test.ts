import { describe, expect, it } from 'vitest';
import { axisMoney, niceTicks, scaleY } from './chart-scale';

describe('niceTicks (spec 140v)', () => {
  it('steps by a clean amount from zero past the top', () => {
    expect(niceTicks(0, 4364235)).toEqual([0, 2000000, 4000000, 6000000]);
  });

  it('reaches below zero for a loss', () => {
    expect(niceTicks(-120000, 1415000)).toEqual([-500000, 0, 500000, 1000000, 1500000]);
  });

  it('has only zero when there is nothing', () => {
    expect(niceTicks(0, 0)).toEqual([0]);
  });
});

describe('axisMoney', () => {
  it('is in full under $10,000 and compact above', () => {
    expect(axisMoney(200000)).toBe('$2,000');
    expect(axisMoney(4000000)).toBe('$40K');
    expect(axisMoney(1250000)).toBe('$12.5K');
    expect(axisMoney(150000000)).toBe('$1.5M');
    expect(axisMoney(-500000)).toBe('-$5,000');
    expect(axisMoney(0)).toBe('$0');
  });
});

describe('scaleY', () => {
  it('puts the lowest tick at the bottom and the highest at the top', () => {
    const ticks = [0, 100, 200];
    expect(scaleY(0, ticks, 100)).toBe(100);
    expect(scaleY(200, ticks, 100)).toBe(0);
    expect(scaleY(100, ticks, 100)).toBe(50);
  });
});
