import { ReactNode, createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

import { useAuth } from '../auth/AuthContext';
import { loadAppState, saveAppState } from '../database/appState';
import { loadProgression, saveProgression } from '../database/progression';
import { MissionId } from '../data/missions';
import { AccessoryId, DecorationId, getCompanionLevel, getExperienceProgress, initialProgression } from '../data/progression';
import { initialFocusState } from '../data/focus';
import { State, initialState, reducer } from './appReducer';

const companionMessages = [
  'Pip is ready to grow with you.',
  'Pip loved that little moment.',
  'A shiny new spark appeared!',
  'Your universe feels brighter.',
  'Pip is proud of your intention.',
] as const;

type AppStateValue = State & {
  displayName: string;
  companionMessage: string;
  companionLevel: number;
  experienceProgress: number;
  isStateLoaded: boolean;
  persistenceError: boolean;
  isFocusOpen: boolean;
  toggleMission: (id: MissionId) => void;
  interactWithCompanion: () => void;
  setReducedMotion: (value: boolean) => void;
  setSelectedAccessory: (value: AccessoryId) => void;
  setSelectedDecoration: (value: DecorationId) => void;
  startFocus: (durationMinutes: number) => void;
  pauseFocus: () => void;
  resumeFocus: () => void;
  resetFocus: () => void;
  openFocus: () => void;
  closeFocus: () => void;
};

const AppContext = createContext<AppStateValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isStateLoaded, setIsStateLoaded] = useState(false);
  const [persistenceError, setPersistenceError] = useState(false);
  const [isFocusOpen, setIsFocusOpen] = useState(false);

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
              focus: initialFocusState,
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
    if (state.focus.status !== 'running') {
      return;
    }

    const tick = () => dispatch({ type: 'tickFocus', now: Date.now() });
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [state.focus.status, state.focus.endsAt]);

  useEffect(() => {
    if (state.focus.status === 'completed' && !state.focus.rewarded) {
      dispatch({ type: 'awardFocusMission' });
    }
  }, [state.focus.status, state.focus.rewarded]);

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
      isFocusOpen,
      toggleMission: (id) => dispatch({ type: 'toggleMission', id }),
      interactWithCompanion: () => dispatch({ type: 'interactCompanion' }),
      setReducedMotion: (reducedMotion) =>
        dispatch({ type: 'setReducedMotion', value: reducedMotion }),
      setSelectedAccessory: (selectedAccessory) =>
        dispatch({ type: 'setSelectedAccessory', value: selectedAccessory }),
      setSelectedDecoration: (selectedDecoration) =>
        dispatch({ type: 'setSelectedDecoration', value: selectedDecoration }),
      startFocus: (durationMinutes) =>
        dispatch({ type: 'startFocus', durationMinutes, now: Date.now() }),
      pauseFocus: () => dispatch({ type: 'pauseFocus', now: Date.now() }),
      resumeFocus: () => dispatch({ type: 'resumeFocus', now: Date.now() }),
      resetFocus: () => dispatch({ type: 'resetFocus' }),
      openFocus: () => setIsFocusOpen(true),
      closeFocus: () => setIsFocusOpen(false),
    }),
    [state, user, isStateLoaded, persistenceError, isFocusOpen],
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
