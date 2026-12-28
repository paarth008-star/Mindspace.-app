import { MissionId, missions } from '../data/missions';
import {
  AccessoryId,
  DecorationId,
  ProgressionState,
  initialProgression,
} from '../data/progression';
import { FocusState, initialFocusState } from '../data/focus';

export type State = {
  sparks: number;
  completedMissions: MissionId[];
  messageIndex: number;
  reducedMotion: boolean;
  focus: FocusState;
} & ProgressionState;

export type Action =
  | { type: 'toggleMission'; id: MissionId }
  | { type: 'interactCompanion' }
  | { type: 'setReducedMotion'; value: boolean }
  | { type: 'setSelectedAccessory'; value: AccessoryId }
  | { type: 'setSelectedDecoration'; value: DecorationId }
  | { type: 'startFocus'; durationMinutes: number; now: number }
  | { type: 'pauseFocus'; now: number }
  | { type: 'resumeFocus'; now: number }
  | { type: 'tickFocus'; now: number }
  | { type: 'resetFocus' }
  | { type: 'awardFocusMission' }
  | { type: 'hydrate'; state: State }
  | { type: 'reset' };

export const initialState: State = {
  sparks: 120,
  completedMissions: [],
  messageIndex: 0,
  reducedMotion: false,
  focus: initialFocusState,
  ...initialProgression,
};

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'toggleMission': {
      const mission = missions.find((item) => item.id === action.id);
      if (!mission) {
        return state;
      }
      const isCompleted = state.completedMissions.includes(action.id);
      const direction = isCompleted ? -1 : 1;
      return {
        ...state,
        sparks: state.sparks + direction * mission.reward,
        experience: Math.max(0, state.experience + direction * mission.experience),
        blooms: Math.max(0, state.blooms + direction * mission.blooms),
        completedMissions: isCompleted
          ? state.completedMissions.filter((id) => id !== action.id)
          : [...state.completedMissions, action.id],
        messageIndex: isCompleted ? state.messageIndex : state.messageIndex + 1,
      };
    }
    case 'interactCompanion':
      return { ...state, messageIndex: state.messageIndex + 1 };
    case 'setReducedMotion':
      return { ...state, reducedMotion: action.value };
    case 'setSelectedAccessory':
      return { ...state, selectedAccessory: action.value };
    case 'setSelectedDecoration':
      return { ...state, selectedDecoration: action.value };
    case 'startFocus': {
      const durationSeconds = Math.max(1, Math.round(action.durationMinutes * 60));
      return {
        ...state,
        focus: {
          durationSeconds,
          remainingSeconds: durationSeconds,
          endsAt: action.now + durationSeconds * 1000,
          status: 'running',
          rewarded: false,
        },
      };
    }
    case 'pauseFocus': {
      if (state.focus.status !== 'running' || state.focus.endsAt === null) {
        return state;
      }
      const remainingSeconds = Math.max(0, Math.ceil((state.focus.endsAt - action.now) / 1000));
      return {
        ...state,
        focus: {
          ...state.focus,
          remainingSeconds,
          endsAt: null,
          status: remainingSeconds === 0 ? 'completed' : 'paused',
        },
      };
    }
    case 'resumeFocus': {
      if (state.focus.status !== 'paused' || state.focus.remainingSeconds <= 0) {
        return state;
      }
      return {
        ...state,
        focus: {
          ...state.focus,
          endsAt: action.now + state.focus.remainingSeconds * 1000,
          status: 'running',
        },
      };
    }
    case 'tickFocus': {
      if (state.focus.status !== 'running' || state.focus.endsAt === null) {
        return state;
      }
      const remainingSeconds = Math.max(0, Math.ceil((state.focus.endsAt - action.now) / 1000));
      return {
        ...state,
        focus: {
          ...state.focus,
          remainingSeconds,
          status: remainingSeconds === 0 ? 'completed' : 'running',
        },
      };
    }
    case 'resetFocus':
      return { ...state, focus: initialFocusState };
    case 'awardFocusMission': {
      if (state.focus.status !== 'completed' || state.focus.rewarded) {
        return state;
      }
      const mission = missions.find((item) => item.id === 'first-focus');
      if (!mission) {
        return state;
      }
      const qualifies = state.focus.durationSeconds >= 25 * 60;
      const alreadyCompleted = state.completedMissions.includes('first-focus');
      const shouldAward = qualifies && !alreadyCompleted;
      return {
        ...state,
        sparks: state.sparks + (shouldAward ? mission.reward : 0),
        experience: state.experience + (shouldAward ? mission.experience : 0),
        blooms: state.blooms + (shouldAward ? mission.blooms : 0),
        completedMissions: shouldAward
          ? [...state.completedMissions, 'first-focus']
          : state.completedMissions,
        messageIndex: shouldAward ? state.messageIndex + 1 : state.messageIndex,
        focus: { ...state.focus, rewarded: true },
      };
    }
    case 'hydrate':
      return action.state;
    case 'reset':
      return initialState;
  }
}
