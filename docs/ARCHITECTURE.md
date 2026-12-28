# MINDSPACE architecture

## Technology stack

- React Native with Expo SDK 53 and TypeScript for an Android-first app that can run on iOS from the same codebase.
- React Navigation for the five primary sections.
- React Native SVG and Expo Linear Gradient for original vector artwork and animation.
- A local-first state model for the interactive Stage 1 prototype.
- A future cloud backend should use managed authentication and Postgres-compatible storage, with short-lived tokens kept in Expo SecureStore. Offline caching can use SQLite.

## Application structure

- `src/navigation`: bottom-tab navigation and typed routes.
- `src/screens`: Home, Insights, Missions, Social, and Profile.
- `src/components`: companion, universe artwork, and shared UI.
- `src/state`: shared prototype state for missions, rewards, and companion interactions.
- `src/theme`: color, spacing, shape, and elevation tokens.

## Operating-system permissions and limits

- Android screen-time tracking requires a native usage-stats module and the special `PACKAGE_USAGE_STATS` app-op access grant. Expo Go cannot provide this capability; a development build and native module are required.
- Android cannot freely interrupt other apps merely because the user opened them. The proposed scroll-interruption feature needs a separate, carefully reviewed native accessibility or usage-access design and must remain optional.
- iOS Screen Time reporting requires Apple's Screen Time APIs, a compliant app extension, and the appropriate entitlement. Arbitrary monitoring or interruption of other apps is not permitted.
- Local notifications require user authorization. On Android 13 and later this includes `POST_NOTIFICATIONS`.
- Stage 1 does not request usage access or collect screen-time data. Manual mission check-ins are the working alternative until native tracking is implemented.

## MVP scope

Stage 1 delivers the visual identity, companion artwork, five-section navigation, and working local interactions. Later stages add accounts and persistence, progression, focus sessions, native screen-time tracking, insights, social features, and subscriptions.

## Privacy

Collect only data required by features the user enables. Usage data should remain on the device by default. Any cloud sync, AI analysis, or social sharing must be explicit, transparent, and revocable.

## Roadmap

1. Visual design and navigation.
2. Authentication and persistent data.
3. Companion and universe progression.
4. Missions, focus timers, and rewards.
5. Supported screen-time tracking.
6. Insights and personalization.
7. Optional social functionality.
8. Premium subscriptions and final polish.
