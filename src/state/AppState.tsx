import { ReactNode, createContext, useContext, useMemo, useReducer } from 'react';

import { MissionId, missions } from '../data/missions';

const companionMessages = [
  'Pip is ready to grow with you.',
  'Pip loved that little moment.',
  'A shiny new spark appeared!',
  'Your universe feels brighter.',
  'Pip is proud of your intention.',
] as const;

type State = {
  sparks: number;
  completedMissions: MissionId[];
  messageIndex: number;
  reducedMotion: boolean;
};

type Action =
  | { type: 'toggleMission'; id: MissionId }
  | { type: 'interactCompanion' }
  | { type: 'setReducedMotion'; value: boolean };

const initialState: State = {
  sparks: 120,
  completedMissions: [],
  messageIndex: 0,
  reducedMotion: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'toggleMission': {
      const mission = missions.find((item) => item.id === action.id);
      if (!mission) {
        return state;
      }
      const isCompleted = state.completedMissions.includes(action.id);
      return {
        ...state,
        sparks: state.sparks + (isCompleted ? -mission.reward : mission.reward),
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
  }
}

type AppStateValue = State & {
  displayName: string;
  companionMessage: string;
  toggleMission: (id: MissionId) => void;
  interactWithCompanion: () => void;
  setReducedMotion: (value: boolean) => void;
};

const AppContext = createContext<AppStateValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo<AppStateValue>(
    () => ({
      ...state,
      displayName: 'Explorer',
      companionMessage: companionMessages[state.messageIndex % companionMessages.length],
      toggleMission: (id) => dispatch({ type: 'toggleMission', id }),
      interactWithCompanion: () => dispatch({ type: 'interactCompanion' }),
      setReducedMotion: (reducedMotion) =>
        dispatch({ type: 'setReducedMotion', value: reducedMotion }),
    }),
    [state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used inside AppProvider');
  }
  return context;
}
