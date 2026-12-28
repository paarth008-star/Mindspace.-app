import { ReactNode, createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

import { useAuth } from '../auth/AuthContext';
import { PersistedAppState, loadAppState, saveAppState } from '../database/appState';
import { loadProgression, saveProgression } from '../database/progression';
import { MissionId, missions } from '../data/missions';
import {
  AccessoryId,
  DecorationId,
  ProgressionState,
  getCompanionLevel,
  getExperienceProgress,
  initialProgression,
} from '../data/progression';

const companionMessages = [
  'Pip is ready to grow with you.',
  'Pip loved that little moment.',
  'A shiny new spark appeared!',
  'Your universe feels brighter.',
  'Pip is proud of your intention.',
] as const;

type State = PersistedAppState & ProgressionState;

type Action =
  | { type: 'toggleMission'; id: MissionId }
  | { type: 'interactCompanion' }
  | { type: 'setReducedMotion'; value: boolean }
  | { type: 'setSelectedAccessory'; value: AccessoryId }
  | { type: 'setSelectedDecoration'; value: DecorationId }
  | { type: 'hydrate'; state: State }
  | { type: 'reset' };

const initialState: State = {
  sparks: 120,
  completedMissions: [],
  messageIndex: 0,
  reducedMotion: false,
  ...initialProgression,
};

function reducer(state: State, action: Action): State {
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
    case 'hydrate':
      return action.state;
    case 'reset':
      return initialState;
  }
}

type AppStateValue = State & {
  displayName: string;
  companionMessage: string;
  companionLevel: number;
  experienceProgress: number;
  isStateLoaded: boolean;
  persistenceError: boolean;
  toggleMission: (id: MissionId) => void;
  interactWithCompanion: () => void;
  setReducedMotion: (value: boolean) => void;
  setSelectedAccessory: (value: AccessoryId) => void;
  setSelectedDecoration: (value: DecorationId) => void;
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
    Promise.all([loadAppState(userId), loadProgression(userId)])
      .then(([storedState, storedProgression]) => {
        if (active) {
          dispatch({
            type: 'hydrate',
            state: {
              ...(storedState ?? initialState),
              ...(storedProgression ?? initialProgression),
            },
          });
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
    Promise.all([saveAppState(userId, state), saveProgression(userId, state)]).catch(() => {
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
      companionLevel: getCompanionLevel(state.experience),
      experienceProgress: getExperienceProgress(state.experience),
      isStateLoaded,
      persistenceError,
      toggleMission: (id) => dispatch({ type: 'toggleMission', id }),
      interactWithCompanion: () => dispatch({ type: 'interactCompanion' }),
      setReducedMotion: (reducedMotion) =>
        dispatch({ type: 'setReducedMotion', value: reducedMotion }),
      setSelectedAccessory: (selectedAccessory) =>
        dispatch({ type: 'setSelectedAccessory', value: selectedAccessory }),
      setSelectedDecoration: (selectedDecoration) =>
        dispatch({ type: 'setSelectedDecoration', value: selectedDecoration }),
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
