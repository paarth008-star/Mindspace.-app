# MINDSPACE architecture

## Technology stack

- React Native with Expo SDK 53 and TypeScript for an Android-first app that can run on iOS from the same codebase.
- React Navigation for authentication and the five primary sections.
- React Native SVG and Expo Linear Gradient for original vector artwork and animation.
- Expo SQLite for users, sessions, and per-user app state.
- Expo SecureStore for raw session tokens and Expo Crypto for password hashing, salts, and token hashes.

## Application structure

- `modules/usage-stats`: local Android UsageStats Expo module and platform-safe TypeScript API.
- `src/auth`: authentication context, local account service, password hashing, and session handling.
- `src/database`: SQLite schema and user, session, app-state, and progression queries.
- `src/data`: mission definitions, companion/universe progression rules, and focus timer state.
- `src/navigation`: typed routes and authentication-aware navigation.
- `src/screens`: authentication, Home, Insights, Missions, Social, and Profile.
- `src/components`: companion, universe artwork, focus timer, customization, loading state, and shared UI.
- `src/state`: pure app reducer and shared state for missions, rewards, focus sessions, and persistence.
- `src/theme`: color, spacing, shape, and elevation tokens.

## Stage 2 local accounts

Stage 2 uses a device-local authentication model because no cloud backend is configured. Email addresses are unique case-insensitively. Passwords are salted and hashed with iterated SHA-256 rather than stored as plaintext. Session tokens are random, stored raw only in SecureStore, and stored in SQLite only as SHA-256 hashes. Sessions expire after 30 days.

The SQLite database contains `users`, `sessions`, and `app_state` tables. Missions, rewards, companion message state, and reduced-motion settings persist per user. Signing out deletes the current session and SecureStore token without deleting the account or progress.

This model does not provide multi-device accounts, password recovery, cloud sync, or server-side authorization. Those require a managed backend in a later stage.

## Stage 3 progression

Missions award sparks, experience, and blooms. Every 100 experience points increases Pip’s level. The `progression` table persists experience, blooms, and the selected accessory and decoration per user. Accessories and decorations unlock at defined levels and can be changed from the Home screen. Missing or invalid saved customization values fall back to safe defaults.

## Stage 4 focus timer

The focus timer supports 5, 25, and 45-minute sessions with start, pause, resume, end, and completion states. A pure reducer handles countdown and reward logic. Completing a session of at least 25 minutes automatically completes the First focus mission once; shorter sessions do not award that mission. Completed mission rewards persist through the existing app-state and progression tables. Active timer state is currently in memory and resets when the app restarts.

## Stage 5 UsageStats foundation

The local `usage-stats` Expo module checks Android usage access, opens the system usage-access settings, aggregates daily usage by package, and counts foreground events. The Insights screen can request access, refresh data, and display per-app duration and launch counts. Data remains on the device.

This foundation requires a native development build; Expo Go cannot load the module. A native compile still needs to be run in an environment with Java, Gradle, and the Android SDK. iOS Screen Time reporting remains unimplemented and requires Apple’s entitlement and a compliant extension. Manual mission check-ins remain the fallback.

## Operating-system permissions and limits

- Android screen-time tracking requires a native usage-stats module and the special `PACKAGE_USAGE_STATS` app-op access grant. Expo Go cannot provide this capability; a development build and native module are required.
- Android cannot freely interrupt other apps merely because the user opened them. The proposed scroll-interruption feature needs a separate, carefully reviewed native accessibility or usage-access design and must remain optional.
- iOS Screen Time reporting requires Apple's Screen Time APIs, a compliant app extension, and the appropriate entitlement. Arbitrary monitoring or interruption of other apps is not permitted.
- Local notifications require user authorization. On Android 13 and later this includes `POST_NOTIFICATIONS`.
- Stages 1–4 do not request usage access or collect screen-time data. The Stage 5 foundation requests usage access only after the user taps the grant button. Manual mission check-ins and the focus timer remain available as alternatives.

## MVP scope

Stage 1 delivers the visual identity, companion artwork, five-section navigation, and working local interactions. Stage 2 adds device-local authentication and persistent per-user data. Stage 3 adds companion evolution and unlockable universe customization. Stage 4 adds focus timers and automatic focus-mission rewards. Stage 5 is in progress with the Android UsageStats module and Insights foundation. Later stages add advanced insights, social features, and subscriptions.

## Privacy

Collect only data required by features the user enables. Usage data should remain on the device by default. Any cloud sync, AI analysis, or social sharing must be explicit, transparent, and revocable.

## Roadmap

1. Visual design and navigation — complete.
2. Authentication and persistent data — complete as a device-local MVP.
3. Companion and universe progression — complete.
4. Missions, focus timers, and rewards — complete.
5. Supported screen-time tracking — Android UsageStats foundation in progress.
6. Insights and personalization.
7. Optional social functionality.
8. Premium subscriptions and final polish.
