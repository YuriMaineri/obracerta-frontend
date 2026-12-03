import { STACKED_LAYOUT_QUERY, isStackedLayout, revealOnPhone } from './reveal';

describe('revealOnPhone', () => {
  const screen = (matches: boolean) => ({
    matchMedia: vi.fn(() => ({ matches }) as MediaQueryList),
    requestAnimationFrame: vi.fn((callback: FrameRequestCallback) => {
      callback(0);
      return 1;
    }),
  });

  it('scrolls to the detail panel on the next frame when it sits below the list', () => {
    const panel = { scrollIntoView: vi.fn() } as unknown as HTMLElement;
    const narrow = screen(true);

    revealOnPhone(panel, narrow);

    expect(narrow.matchMedia).toHaveBeenCalledWith(STACKED_LAYOUT_QUERY);
    expect(narrow.requestAnimationFrame).toHaveBeenCalledTimes(1);
    expect(panel.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('does nothing on a wide screen or without the panel', () => {
    const panel = { scrollIntoView: vi.fn() } as unknown as HTMLElement;

    revealOnPhone(panel, screen(false));
    revealOnPhone(undefined, screen(true));

    expect(panel.scrollIntoView).not.toHaveBeenCalled();
  });

  it('tells when the list and the panel are stacked', () => {
    expect(isStackedLayout(screen(true))).toBe(true);
    expect(isStackedLayout(screen(false))).toBe(false);
  });
});
