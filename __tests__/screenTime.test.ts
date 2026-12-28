import { formatScreenTime } from '../src/services/screenTime';

describe('screen-time formatting', () => {
  it('formats durations under an hour', () => {
    expect(formatScreenTime(0)).toBe('<1 min');
    expect(formatScreenTime(60000)).toBe('1m');
    expect(formatScreenTime(25 * 60000)).toBe('25m');
  });

  it('formats durations with hours', () => {
    expect(formatScreenTime(60 * 60000)).toBe('1h 0m');
    expect(formatScreenTime(90 * 60000)).toBe('1h 30m');
  });
});
