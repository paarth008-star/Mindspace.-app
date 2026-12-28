export type FocusStatus = 'idle' | 'running' | 'paused' | 'completed';

export type FocusState = {
  durationSeconds: number;
  remainingSeconds: number;
  endsAt: number | null;
  status: FocusStatus;
  rewarded: boolean;
};

export const initialFocusState: FocusState = {
  durationSeconds: 0,
  remainingSeconds: 0,
  endsAt: null,
  status: 'idle',
  rewarded: false,
};

export function formatFocusTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
