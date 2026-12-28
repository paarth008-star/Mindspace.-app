import { fireEvent, render, waitFor } from '@testing-library/react-native';

import App from '../App';
import {
  restoreSession,
  signIn,
  signOut,
  signUp,
} from '../src/auth/authService';
import type { AuthUser } from '../src/auth/authService';
import { loadAppState, saveAppState } from '../src/database/appState';
import { loadProgression, saveProgression } from '../src/database/progression';

jest.mock('../src/auth/authService', () => ({
  restoreSession: jest.fn(),
  signIn: jest.fn(),
  signOut: jest.fn(),
  signUp: jest.fn(),
}));

jest.mock('../src/database/appState', () => ({
  loadAppState: jest.fn(),
  saveAppState: jest.fn(),
}));

jest.mock('../src/database/progression', () => ({
  loadProgression: jest.fn(),
  saveProgression: jest.fn(),
}));

const mockRestoreSession = restoreSession as jest.MockedFunction<typeof restoreSession>;
const mockSignIn = signIn as jest.MockedFunction<typeof signIn>;
const mockSignOut = signOut as jest.MockedFunction<typeof signOut>;
const mockSignUp = signUp as jest.MockedFunction<typeof signUp>;
const mockLoadAppState = loadAppState as jest.MockedFunction<typeof loadAppState>;
const mockSaveAppState = saveAppState as jest.MockedFunction<typeof saveAppState>;
const mockLoadProgression = loadProgression as jest.MockedFunction<typeof loadProgression>;
const mockSaveProgression = saveProgression as jest.MockedFunction<typeof saveProgression>;

const testUser: AuthUser = {
  id: 'user-1',
  email: 'explorer@example.com',
  displayName: 'Explorer',
};

async function renderAuthenticatedApp() {
  const screen = render(<App />);
  await waitFor(() => expect(screen.getByTestId('home-screen')).toBeTruthy());
  return screen;
}

describe('MINDSPACE', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockRestoreSession.mockResolvedValue(testUser);
    mockSignIn.mockResolvedValue(testUser);
    mockSignOut.mockResolvedValue(undefined);
    mockSignUp.mockResolvedValue(testUser);
    mockLoadAppState.mockResolvedValue(null);
    mockSaveAppState.mockResolvedValue(undefined);
    mockLoadProgression.mockResolvedValue(null);
    mockSaveProgression.mockResolvedValue(undefined);
  });

  it('navigates to missions and checks off a mission', async () => {
    const screen = await renderAuthenticatedApp();

    fireEvent.press(screen.getByTestId('tab-missions'));

    await waitFor(() => expect(screen.getByTestId('missions-screen')).toBeTruthy());
    expect(screen.getByText('0 of 4 missions complete')).toBeTruthy();

    fireEvent.press(screen.getByLabelText('Mark First focus complete'));

    expect(screen.getByText('1 of 4 missions complete')).toBeTruthy();
    expect(screen.getByLabelText('Mark First focus incomplete')).toBeTruthy();
  });

  it('responds when Pip is tapped', async () => {
    const screen = await renderAuthenticatedApp();

    fireEvent.press(screen.getByLabelText('Interact with Pip'));

    await waitFor(() =>
      expect(screen.getByText('Pip loved that little moment.')).toBeTruthy(),
    );
  });

  it('navigates through every section and toggles reduced motion', async () => {
    const screen = await renderAuthenticatedApp();
    const destinations = [
      ['tab-insights', 'insights-screen'],
      ['tab-missions', 'missions-screen'],
      ['tab-social', 'social-screen'],
      ['tab-profile', 'profile-screen'],
      ['tab-home', 'home-screen'],
    ] as const;

    for (const [tabTestID, screenTestID] of destinations) {
      fireEvent.press(screen.getByTestId(tabTestID));
      await waitFor(() => expect(screen.getByTestId(screenTestID)).toBeTruthy());
    }

    fireEvent.press(screen.getByTestId('tab-profile'));
    await waitFor(() => expect(screen.getByTestId('profile-screen')).toBeTruthy());

    const reducedMotionSwitch = screen.getByTestId('reduced-motion-switch');
    fireEvent(reducedMotionSwitch, 'onValueChange', true);

    expect(screen.getByTestId('reduced-motion-switch').props.value).toBe(true);
  });

  it('creates an account and persists mission progress', async () => {
    mockRestoreSession.mockResolvedValue(null);
    mockSignUp.mockImplementation(async (input) => ({
      id: 'user-1',
      email: input.email,
      displayName: input.displayName,
    }));
    const screen = render(<App />);

    await waitFor(() => expect(screen.getByTestId('auth-screen')).toBeTruthy());
    fireEvent.press(screen.getByTestId('auth-mode-sign-up'));
    fireEvent.changeText(screen.getByTestId('display-name-input'), 'Alex');
    fireEvent.changeText(screen.getByTestId('email-input'), 'alex@example.com');
    fireEvent.changeText(screen.getByTestId('password-input'), 'password123');
    fireEvent.press(screen.getByTestId('auth-submit'));

    await waitFor(() => expect(screen.getByTestId('home-screen')).toBeTruthy());
    expect(mockSignUp).toHaveBeenCalledWith({
      email: 'alex@example.com',
      password: 'password123',
      displayName: 'Alex',
    });

    fireEvent.press(screen.getByTestId('tab-missions'));
    await waitFor(() => expect(screen.getByTestId('missions-screen')).toBeTruthy());
    fireEvent.press(screen.getByLabelText('Mark First focus complete'));

    await waitFor(() =>
      expect(mockSaveAppState).toHaveBeenCalledWith(
        'user-1',
        expect.objectContaining({
          sparks: 140,
          completedMissions: ['first-focus'],
        }),
      ),
    );
    await waitFor(() =>
      expect(mockSaveProgression).toHaveBeenCalledWith(
        'user-1',
        expect.objectContaining({ experience: 40, blooms: 2 }),
      ),
    );
  });

  it('selects unlocked companion accessories', async () => {
    mockLoadProgression.mockResolvedValue({
      experience: 100,
      blooms: 4,
      selectedAccessory: 'none',
      selectedDecoration: 'flowers',
    });
    const screen = await renderAuthenticatedApp();

    expect(screen.getByText('Pip · Level 2')).toBeTruthy();
    fireEvent.press(screen.getByTestId('customize-accessory'));
    await waitFor(() => expect(screen.getByTestId('customization-star')).toBeTruthy());
    fireEvent.press(screen.getByTestId('customization-star'));

    await waitFor(() =>
      expect(mockSaveProgression).toHaveBeenCalledWith(
        'user-1',
        expect.objectContaining({ selectedAccessory: 'star' }),
      ),
    );
  });

  it('starts, pauses, and resumes a focus session', async () => {
    const screen = await renderAuthenticatedApp();

    fireEvent.press(screen.getByTestId('open-focus-timer'));
    await waitFor(() => expect(screen.getByTestId('start-focus')).toBeTruthy());
    fireEvent.press(screen.getByTestId('start-focus'));

    await waitFor(() => expect(screen.getByTestId('pause-focus')).toBeTruthy());
    fireEvent.press(screen.getByTestId('pause-focus'));

    await waitFor(() => expect(screen.getByTestId('resume-focus')).toBeTruthy());
    fireEvent.press(screen.getByTestId('resume-focus'));

    await waitFor(() => expect(screen.getByTestId('pause-focus')).toBeTruthy());
    fireEvent.press(screen.getByTestId('close-focus'));
  });

  it('signs out and returns to authentication', async () => {
    const screen = await renderAuthenticatedApp();

    fireEvent.press(screen.getByTestId('tab-profile'));
    await waitFor(() => expect(screen.getByTestId('profile-screen')).toBeTruthy());
    fireEvent.press(screen.getByTestId('sign-out-button'));

    await waitFor(() => expect(screen.getByTestId('auth-screen')).toBeTruthy());
    expect(mockSignOut).toHaveBeenCalled();
  });
});
