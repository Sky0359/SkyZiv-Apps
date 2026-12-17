# SkyZiv clean setup (Windows / PowerShell)

## Before you start

- Install Node.js compatible with the project's Expo SDK (use the Node LTS release recommended by Expo; avoid using an experimental/current non-LTS release for a production toolchain).
- Open PowerShell or the VS Code terminal.
- Extract this ZIP to a short path, for example `E:\SkyZivora\Mobile\SkyZiv-Apps`.
- Open the terminal in the extracted project root (the folder containing the root `package.json`).

> This archive does not contain `node_modules`, local `.env` files, Android/iOS build output or machine-specific caches.

## Step 1 — Clear old installations and caches

```powershell
npm run clean:install
```

This removes root and workspace `node_modules` folders plus Expo caches. It does not delete source files, `package-lock.json`, or `.env` files.

If you prefer to do it manually:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force apps/player/node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force apps/business/node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force packages/shared/node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force apps/player/.expo -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force apps/business/.expo -ErrorAction SilentlyContinue
```

## Step 2 — Install the locked workspace dependencies

```powershell
npm ci
```

Run this from the project root. It installs the versions recorded in the root `package-lock.json`.

If `npm ci` reports that `package.json` and `package-lock.json` are out of sync, stop and share the complete error. Do not use `--force` or `--legacy-peer-deps` to hide dependency conflicts.

## Step 3 — Install the missing native SVG peer for Lucide icons

The supplied lockfile contains `lucide-react-native@1.61.0`, whose peer dependency range includes `react-native-svg`, but `react-native-svg` is not present in this archive's lockfile. Install the Expo-compatible version using Expo's installer:

```powershell
Push-Location apps/player
npx expo install react-native-svg
Pop-Location

Push-Location apps/business
npx expo install react-native-svg
Pop-Location

npm install
```

This step needs registry access. It updates app manifests and the root lockfile. Commit the updated `package.json` files and root `package-lock.json` together. Do not manually guess a `react-native-svg` version.

## Step 4 — Configure API URLs

Create local environment files from the examples:

```powershell
Copy-Item apps/player/.env.example apps/player/.env
Copy-Item apps/business/.env.example apps/business/.env
```

Edit both `.env` files and replace the placeholder with your actual ASP.NET API base URL:

```env
EXPO_PUBLIC_API_URL=https://your-real-api-host
```

Use the correct environment URL. Do not commit `.env` files or put secrets in `EXPO_PUBLIC_*` variables; Expo public variables are bundled into the client app.

If your project expects root-level environment variables instead, follow the app's actual Expo environment-loading setup and keep the same variable name.

## Step 5 — Validate TypeScript and lint

From the project root:

```powershell
npm run typecheck
npm run lint
```

Both commands must finish with exit code 0. Fix errors before proceeding. `typecheck` covers Shared, Player and Business. `lint` currently covers the Player and Business Expo lint scripts; shared-package lint is not configured in this project.

## Step 6 — Run Expo diagnostics

```powershell
npm run doctor:player
npm run doctor:business
```

Resolve SDK and dependency compatibility warnings before device testing.

## Step 7 — Start the Player app

Open terminal 1 at the project root:

```powershell
npm run start:player
```

Then press:
- `a` for Android emulator (Android Studio emulator must already be running).
- `w` for web (if web support is configured).
- Scan the QR code using a compatible Expo Go/development build.

## Step 8 — Start the Business app

Open terminal 2 at the project root:

```powershell
npm run start:business
```

Use a separate emulator/device or browser session as needed.

## Step 9 — Final manual verification

- Test login, OTP, profile completion and logout against the real backend.
- Test Player discovery and venue detail API responses.
- Test Business venue/resource/pricing flows.
- Check safe areas, keyboard behavior and navigation on physical iOS and Android devices.
- Test VoiceOver and TalkBack.
- Confirm no secrets or production credentials are in the repository.
- Do not enable real booking/payment until availability concurrency, server-side pricing, Razorpay signature verification and webhook idempotency have been tested.

## Troubleshooting

### `npm ci` fails
Share the full error and `node --version` / `npm --version`. Do not delete the lockfile or force peer resolution.

### `expo install` fails
Check registry connectivity and SDK compatibility. Run the command from the relevant app folder as shown above.

### API configuration error
Check the `EXPO_PUBLIC_API_URL` in the app's `.env` file. It must be a valid `http://` or `https://` base URL.

### TypeScript or lint fails
Share the complete terminal output. Do not suppress errors with `any`, `@ts-ignore` or broad ESLint disables.
