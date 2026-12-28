import { ReactNode, createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

import { useAuth } from '../auth/AuthContext';
import { PersistedAppState, loadAppState, saveAppState } from '../database/appState';
import { MissionId, missions } from '../data/missions';

const companionMessages = [
  'Pip is ready to grow with you.',
  'Pip loved that little moment.',
  'A shiny new spark appeared!',
  'Your universe feels brighter.',
  'Pip is proud of your intention.',
] as const;

type State = PersistedAppState;

type Action =
  | { type: 'toggleMission'; id: MissionId }
  | { type: 'interactCompanion' }
  | { type: 'setReducedMotion'; value: boolean }
  | { type: 'hydrate'; state: State }
  | { type: 'reset' };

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
    case 'hydrate':
      return action.state;
    case 'reset':
      return initialState;
  }
}

type AppStateValue = State & {
  displayName: string;
  companionMessage: string;
  isStateLoaded: boolean;
  persistenceError: boolean;
  toggleMission: (id: MissionId) => void;
  interactWithCompanion: () => void;
  setReducedMotion: (value: boolean) => void;
};

const AppContext = createContext<AppStateValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isStateLoaded, setIsStateLoaded] = useState(false);
  const [persistenceError, setPersistenceError] = useState(false);

  useEffect(() => {
    let active = true;
    setPersistenceError(false);

    if (!userId) {
      dispatch({ type: 'reset' });
      setIsStateLoaded(false);
      return () => {
        active = false;
      };
    }

    setIsStateLoaded(false);
    loadAppState(userId)
      .then((storedState) => {
        if (active) {
          dispatch({ type: 'hydrate', state: storedState ?? initialState });
          setIsStateLoaded(true);
        }
      })
      .catch(() => {
        if (active) {
          dispatch({ type: 'hydrate', state: initialState });
          setPersistenceError(true);
          setIsStateLoaded(true);
        }
      });

    return () => {
      active = false;
    };
  }, [userId]);

  useEffect(() => {
    if (!userId || !isStateLoaded) {
      return;
    }

    let active = true;
    saveAppState(userId, state).catch(() => {
      if (active) {
        setPersistenceError(true);
      }
    });
    return () => {
      active = false;
    };
  }, [userId, isStateLoaded, state]);

  const value = useMemo<AppStateValue>(
    () => ({
      ...state,
      displayName: user?.displayName ?? 'Explorer',
      companionMessage: companionMessages[state.messageIndex % companionMessages.length],
      isStateLoaded,
      persistenceError,
      toggleMission: (id) => dispatch({ type: 'toggleMission', id }),
      interactWithCompanion: () => dispatch({ type: 'interactCompanion' }),
      setReducedMotion: (reducedMotion) =>
        dispatch({ type: 'setReducedMotion', value: reducedMotion }),
    }),
    [state, user, isStateLoaded, persistenceError],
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
