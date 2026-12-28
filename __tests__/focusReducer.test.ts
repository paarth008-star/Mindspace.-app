import { initialState, reducer } from '../src/state/appReducer';

describe('focus timer and missions', () => {
  it('awards First focus after a completed 25-minute session', () => {
    let state = reducer(initialState, { type: 'startFocus', durationMinutes: 25, now: 1000 });
    state = reducer(state, { type: 'tickFocus', now: 1000 + 25 * 60 * 1000 });

    expect(state.focus.status).toBe('completed');

    state = reducer(state, { type: 'awardFocusMission' });

    expect(state.completedMissions).toContain('first-focus');
    expect(state.sparks).toBe(140);
    expect(state.experience).toBe(40);
    expect(state.blooms).toBe(2);
    expect(state.focus.rewarded).toBe(true);
  });

  it('does not award First focus for a short session', () => {
    let state = reducer(initialState, { type: 'startFocus', durationMinutes: 5, now: 1000 });
    state = reducer(state, { type: 'tickFocus', now: 1000 + 5 * 60 * 1000 });
    state = reducer(state, { type: 'awardFocusMission' });

    expect(state.completedMissions).toHaveLength(0);
    expect(state.sparks).toBe(120);
    expect(state.focus.rewarded).toBe(true);
  });

  it('pauses and resumes without losing remaining time', () => {
    let state = reducer(initialState, { type: 'startFocus', durationMinutes: 25, now: 0 });
    state = reducer(state, { type: 'pauseFocus', now: 60 * 1000 });

    expect(state.focus.status).toBe('paused');
    expect(state.focus.remainingSeconds).toBe(24 * 60);

    state = reducer(state, { type: 'resumeFocus', now: 120 * 1000 });

    expect(state.focus.status).toBe('running');
    expect(state.focus.endsAt).toBe(120 * 1000 + 24 * 60 * 1000);
  });
});
