# StampMate

Digital stamp cards for small local businesses. Built with Expo, React Native and TypeScript.

**Status: Phase 1 (screens and navigation).** There is no backend yet: no accounts, no saved data.

## What works now
- Welcome screen; customer and owner log-in/registration forms with validation
- "Preview" entry to the separate customer and owner tab layouts
- Camera QR scanner that recognises StampMate shop codes
- Stamp card with any threshold from 1 to 30; loyalty offer preview for owners
- Light and dark theme (follows the phone), empty states, camera permission handling

## Requirements
Node.js 22.18 or newer, Git, and an Android phone.

## Install and run
```bash
npm ci
npm start
```
Scan the terminal QR code with Expo Go (same Wi-Fi). Expo Go must support the project's SDK (58).
If it does not, build the test APK below instead.

## Test
```bash
npm run typecheck
npm test
```
On a phone:
1. Submit an empty registration form: field errors appear.
2. Tap "Preview the screens without an account" as a customer, then as an owner (leave via Profile).
3. My cards > See an example card > add four stamps.
4. Scan tab: allow the camera and scan `docs/test-shop-qr.png` shown on another screen. Then scan any other QR code: it is rejected.
5. Loyalty (owner): change the purchase count to 8, then 0.
6. Switch the phone to dark mode.

## Test APK (free)
**GitHub Actions:** push to GitHub, open Actions > Test APK > Run workflow, download the artifact and unzip it.

**On your own computer** (needs Android Studio and JDK 17):
```bash
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease      # Windows: gradlew.bat assembleRelease
```
Output: `android/app/build/outputs/apk/release/app-release.apk`

**Expo cloud (optional):** `npx eas-cli@latest build -p android --profile preview`

The first two are signed with a **public debug key**. Use them for testing only, never for a GitHub Release.

## Signed release APK (before first public release, Phase 6)
1. Create your own key once, outside the project folder:
   `keytool -genkeypair -v -keystore stampmate-release.keystore -alias stampmate -keyalg RSA -keysize 2048 -validity 10000`
2. Back it up in two places with its password. Losing it means users cannot update the app.
3. Run `npx expo prebuild --platform android`, then `./gradlew assembleRelease` in `android/`.
4. Re-sign with `apksigner` (Android SDK build-tools):
   `apksigner sign --ks /path/to/stampmate-release.keystore --ks-key-alias stampmate --out stampmate.apk app-release.apk`
5. Check it: `apksigner verify --print-certs stampmate.apk`

See also the Android developer verification note in `docs/ARCHITECTURE.md`.

## Folders
```
src/app/         screens (Expo Router)
src/components/  shared UI and stamp card
src/lib/         loyalty rules, validation, QR parsing, theme, preview state
tests/           unit tests
docs/            architecture, test QR code
```

## Environment variables
None in Phase 1. From Phase 2, `.env` (never committed):

| Name | Purpose |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Public key, safe in the app only with Row Level Security on |

The `service_role` key must never appear in the app or the repository.

The package ID is `com.stampmate.app` (in `app.json`). Change it now if you want another; it is fixed after release.
