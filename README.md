# Sofia Now / Sofia AI

A modern, citizen-first mobile app concept inspired by DubaiNow, tailored for Sofia. Sofia AI brings together municipal services, information, and an AI assistant into one unified React Native (Expo) application.

## Vision

Sofia Now ("Sofia AI") is a digital citizen portal for Sofia.
- Provide one place to discover, search, and act on city services
- Offer clear guidance for documents, fees, and contacts
- Enable convenient self-service and proactive notifications
- Use AI to answer questions and help residents navigate procedures in Bulgarian

## What works today (MVP)

- Home: curated categories, quick actions, emergency contacts
- Services directory: browsable categories, searchable services, detail pages with requirements, fees, contacts, and quick actions
- Dashboard: personal hub with mock applications, notifications, weather and transport updates
- Happiness: community events, achievements, and surveys (mock data)
- Profile: settings (dark mode, notifications), about, and support
- Sofia AI chat: local assistant that answers questions in Bulgarian using structured municipal mock data
- Navigation: bottom tabs and stack navigation with themed headers
- Styling: NativeWind (Tailwind) for consistent design
- State: persistent chat history via Zustand + AsyncStorage with safe Date serialization

Note: Most data is currently mocked for UX prototyping; backend integrations are planned (see Roadmap).

## Coming next (roadmap)

- Backend data connections:
  - Municipal services APIs (e.g., data.egov.bg and official Sofia endpoints)
  - Live public transport, waste schedules, weather
  - Payments for fees and taxes
- AI extensions:
  - Provider switching between OpenAI, Anthropic, Grok via existing adapters
  - Tool use for retrieval over official datasets
- Media capabilities:
  - Audio transcription via OpenAI `gpt-4o-transcribe` (already scaffolded)
  - Image generation for visual assets via Vibecode endpoint (already scaffolded)
- Authentication and user profile sync
- Push notifications for status updates

## Tech stack

- React Native 0.79 (Expo 53)
- TypeScript
- React Navigation (tabs + native stack)
- NativeWind (Tailwind CSS-in-RN)
- Zustand (state) with AsyncStorage persistence
- OpenAI / Anthropic / Grok API adapters

## Project structure

```
/ (repo root)
  App.tsx                   # Providers and NavigationContainer
  index.ts                  # Entry, global.css, LogBox, registerRootComponent
  global.css                # Tailwind base
  app.json                  # Expo config
  babel.config.js           # Expo + NativeWind
  tailwind.config.js        # Tailwind/NativeWind config
  src/
    api/
      chat-service.ts       # Unified adapters for OpenAI/Anthropic/Grok
      openai.ts             # OpenAI client (reads EXPO_PUBLIC_VIBECODE_OPENAI_API_KEY)
      anthropic.ts          # Anthropic client (reads EXPO_PUBLIC_VIBECODE_ANTHROPIC_API_KEY)
      grok.ts               # Grok client (reads EXPO_PUBLIC_VIBECODE_GROK_API_KEY)
      sofia-ai-service.ts   # Domain prompt + municipal data context → AI answer
      municipal-data.ts     # Mock municipal dataset + helpers
      transcribe-audio.ts   # gpt-4o-transcribe POST (scaffold)
      image-generation.ts   # Vibecode image generation endpoint (scaffold)
    components/             # UI atoms/molecules (cards, rows)
    data/                   # Service categories and services catalog (mock)
    navigation/             # Bottom tabs + stack navigator
    screens/                # Home, Dashboard, Chat, Happiness, Profile, etc.
    state/                  # Zustand stores (chat, app)
    types/                  # Shared type definitions
    utils/                  # Helpers (date, classnames, category)
```

## Environment variables

This project uses Expo public env variables at runtime. Do NOT import from `@env`; access directly via `process.env`:

- `EXPO_PUBLIC_VIBECODE_PROJECT_ID`          # Used by `image-generation.ts` (Vibecode)
- `EXPO_PUBLIC_VIBECODE_OPENAI_API_KEY`      # Used by `openai.ts` and `transcribe-audio.ts`
- `EXPO_PUBLIC_VIBECODE_ANTHROPIC_API_KEY`   # Used by `anthropic.ts`
- `EXPO_PUBLIC_VIBECODE_GROK_API_KEY`        # Used by `grok.ts`

Example `.env` (do not commit secrets):

```
EXPO_PUBLIC_VIBECODE_PROJECT_ID=your-project-id
EXPO_PUBLIC_VIBECODE_OPENAI_API_KEY=sk-...
EXPO_PUBLIC_VIBECODE_ANTHROPIC_API_KEY=...
EXPO_PUBLIC_VIBECODE_GROK_API_KEY=...
```

Notes:
- Keys are read at runtime using `process.env`. No `expo-constants` or `@env`.
- Expo public vars are prefixed with `EXPO_PUBLIC_`.

## Prerequisites

- Node.js 20+
- Bun (lockfile present) or npm/yarn/pnpm
- Expo CLI (`npm i -g expo`)
- Xcode (iOS) and/or Android Studio (Android) for simulators

## Install and run

Using bun:

```bash
bun install
bunx expo start
```

Using npm:

```bash
npm install
npm run start
```

Platform shortcuts:

```bash
npm run ios     # expo start --ios
npm run android # expo start --android
npm run web     # expo start --web
```

## Build notes

- This repo uses Expo new architecture and React 19.
- Tailwind/NativeWind is configured via `babel.config.js` and `tailwind.config.js`.
- Safe areas are provided at the root; avoid nested `SafeAreaView` in screens.
- Camera: use `CameraView` from `expo-camera` with inline `style` instead of `className` for the camera view.

## Design and UX

- Language: Bulgarian-first content and responses
- Accessible color contrast and large tap targets
- Consistent iconography via `@expo/vector-icons/Ionicons`

## Disclaimers

- This is a prototype. Municipal data is mocked. Do not rely on it for official processes.
- Future releases will connect to official endpoints and payment providers as available.

## License

MIT
