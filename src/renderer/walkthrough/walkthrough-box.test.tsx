import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WalkthroughBox, place, type WalkthroughStop } from './WalkthroughBox';

afterEach(cleanup);

const view = { width: 1100, height: 700 };
const box = { width: 360, height: 200 };

describe('where the box goes (spec 140m)', () => {
  it('beside a narrow element on the left, such as the sidebar', () => {
    const p = place({ top: 0, left: 0, width: 232, height: 700 }, view, box);
    expect(p.side).toBe('right');
    expect(p.box.left).toBe(232 + 8 + 16);
    expect(p.hole).toEqual({ top: -8, left: -8, width: 248, height: 716 });
  });

  it('to the left of an element on the right', () => {
    expect(place({ top: 100, left: 800, width: 200, height: 40 }, view, box).side).toBe('left');
  });

  it('below a wide element near the top, and above one near the bottom', () => {
    expect(place({ top: 80, left: 260, width: 800, height: 100 }, view, box).side).toBe('below');
    expect(place({ top: 500, left: 260, width: 800, height: 120 }, view, box).side).toBe('above');
  });

  it('always inside the window', () => {
    const p = place({ top: 680, left: 0, width: 232, height: 20 }, view, box);
    expect(p.box.top + box.height).toBeLessThanOrEqual(view.height - 16);
    expect(p.box.top).toBeGreaterThanOrEqual(16);
  });
});

const STOP: WalkthroughStop = {
  anchor: 'sidebar',
  title: 'Every page is here',
  text: ['Click a page to open it.'],
  doLine: 'Use Command-1 to 9.',
  dontLine: 'Do not worry about breaking anything.',
};

function show(props: Partial<React.ComponentProps<typeof WalkthroughBox>> = {}) {
  const handlers = { onBack: vi.fn(), onNext: vi.fn(), onSkip: vi.fn() };
  render(<WalkthroughBox stop={STOP} index={1} total={11} {...handlers} {...props} />);
  return handlers;
}

describe('the walkthrough box (spec 140m)', () => {
  it('is a dialog named by its title, with the count, Do and Don’t', () => {
    show();
    const dialog = screen.getByRole('dialog', { name: 'Every page is here' });
    expect(dialog.textContent).toContain('2 of 11');
    expect(dialog.textContent).toContain('Do: Use Command-1 to 9.');
    expect(dialog.textContent).toContain('Watch out: Do not worry about breaking anything.');
    expect(dialog.getAttribute('aria-describedby')).not.toBeNull();
  });

  it('Next, Back and Skip call their handlers', async () => {
    const h = show();
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    await userEvent.click(screen.getByRole('button', { name: 'Skip walkthrough' }));
    expect(h.onNext).toHaveBeenCalledTimes(1);
    expect(h.onBack).toHaveBeenCalledTimes(1);
    expect(h.onSkip).toHaveBeenCalledTimes(1);
  });

  it('has no Back on the first stop, and Finish on the last', () => {
    show({ index: 0 });
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();
    cleanup();
    show({ index: 10 });
    expect(screen.getByRole('button', { name: 'Finish' })).toBeTruthy();
  });

  it('starts on Next, so Return goes on; arrows go back and on; Escape skips', async () => {
    const h = show();
    expect(document.activeElement?.textContent).toBe('Next');
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowLeft}');
    await userEvent.keyboard('{Escape}');
    expect(h.onNext).toHaveBeenCalledTimes(2);
    expect(h.onBack).toHaveBeenCalledTimes(1);
    expect(h.onSkip).toHaveBeenCalledTimes(1);
  });

  it('keeps Tab inside the box', async () => {
    show();
    const names = [] as string[];
    for (let i = 0; i < 4; i += 1) {
      await userEvent.tab();
      names.push(document.activeElement?.textContent ?? '');
    }
    expect(names).toEqual(['Skip walkthrough', 'Back', 'Next', 'Skip walkthrough']);
  });

  it('sits in the middle when what it points at is not on screen', () => {
    show();
    expect(document.querySelector('.walkthrough')?.getAttribute('data-centred')).toBe('true');
    expect(screen.getByRole('dialog').textContent).toContain('Every page is here');
  });
});
