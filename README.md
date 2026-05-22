# expo-image native image not working repro

Minimal Expo SDK 56 app reproducing an iOS-only issue where `expo-image` fails to load an embedded asset catalog image by resource name.

## Versions

- Expo SDK 56
- expo-image 56.0.8
- expo-asset 56.0.13
- React Native 0.85.3

## Asset

This app embeds exactly one image with the `expo-asset` config plugin:

- `./assets/timecapsule_general_148.png`

The image is rendered three ways:

1. `source="timecapsule_general_148"`
2. `source={{ uri: 'timecapsule_general_148' }}`
3. `source={require('./assets/timecapsule_general_148.png')}`

## Expected

All three should render on iOS and Android.

## Actual

Android:

- all three render

iOS:

- `source as string` fails
- `source as { uri }` fails
- `source as require` works

Observed iOS logs:

```text
[NativeAssetCase] source as string error The requested URL was not found on this server.
[NativeAssetCase] source as { uri } error The requested URL was not found on this server.
[NativeAssetCase] source as require loaded
```

## Run

```bash
pnpm install
pnpm prebuild:ios
pnpm ios
```
