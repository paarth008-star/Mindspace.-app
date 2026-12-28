import { fireEvent, render, waitFor } from '@testing-library/react-native';

import App from '../App';

describe('MINDSPACE Stage 1', () => {
  it('navigates to missions and checks off a mission', async () => {
    const screen = render(<App />);

    expect(screen.getByTestId('home-screen')).toBeTruthy();
    fireEvent.press(screen.getByTestId('tab-missions'));

    await waitFor(() => expect(screen.getByTestId('missions-screen')).toBeTruthy());
    expect(screen.getByText('0 of 4 missions complete')).toBeTruthy();

    fireEvent.press(screen.getByLabelText('Mark First focus complete'));

    expect(screen.getByText('1 of 4 missions complete')).toBeTruthy();
    expect(screen.getByLabelText('Mark First focus incomplete')).toBeTruthy();
  });

  it('responds when Pip is tapped', async () => {
    const screen = render(<App />);

    fireEvent.press(screen.getByLabelText('Interact with Pip'));

    await waitFor(() =>
      expect(screen.getByText('Pip loved that little moment.')).toBeTruthy(),
    );
  });

  it('navigates through every section and toggles reduced motion', async () => {
    const screen = render(<App />);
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
});
