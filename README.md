# Loto Voice

Loto Voice is a professional React Native + Expo mobile app for lotto/bingo draws.
It randomly draws numbers from **1 to 90**, announces each number with voice, and provides manual or automatic game modes.

## How The App Works

1. A game starts with an empty draw history.
2. Each draw picks one random number from the remaining pool (no duplicates).
3. The drawn number is shown in a central animated ball.
4. The app can speak the number aloud (Text-to-Speech).
5. The 1-90 grid updates in real time:
   - not drawn numbers: idle color
   - drawn numbers: highlighted
   - latest drawn number: special highlight
6. When all 90 numbers are drawn, the game is finished.

## Main Features

- Random draw from 1 to 90 with no duplicates
- Manual mode (`Next`)
- Auto mode (`Start` / `Pause`) with configurable interval (3s, 5s, 10s)
- Reset game (`New Game`)
- Draw progress badge (`x/90`)
- Voice announcement with `expo-speech`
- Vibration feedback with `expo-haptics`
- Responsive number grid
- Share button for app distribution link
- Modern UI with animations and dark mode support

## Settings

The Settings screen includes:

- Language: French (`Fr`) or English (`Eng`)
- Default mode: Manual or Auto
- Auto interval: 3s / 5s / 10s
- Voice on/off
- Vibration on/off
- Sound effect toggle
- Dark mode on/off
- Theme selection
- About section:
  - Developer profile
  - Portfolio link
  - Email card

Settings are persisted locally using AsyncStorage.

## Project Structure

- `app/` navigation entry files
- `screens/` full screens (Home, Settings)
- `components/` reusable UI components
- `hooks/` business logic hooks (game + settings)
- `storage/` local persistence helpers
- `types/` app type definitions
- `utils/` theme and i18n utilities

## Tech Stack

- React Native
- Expo
- Expo Router
- `expo-speech`
- `expo-haptics`
- `@react-native-async-storage/async-storage`
- `react-native-reanimated`

## Run Locally

```bash
npm install
npm start
```

## Android APK Build (EAS)

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build -p android --profile preview
```

The `preview` profile is configured to generate an APK.
