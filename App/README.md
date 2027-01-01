# Farm Equipment Rental mobile app

The project uses Expo SDK 58 with React Native, TypeScript, and NativeWind. Use Node.js 22.13 or later in the Node 22 series and an Expo Go version that supports SDK 58.

From the repository root, install the locked dependencies and start Expo Go mode.

```sh
cd App
npm ci
npm start
```

Connect your computer and phone to the same Wi-Fi network. Scan the terminal QR code with Expo Go on Android or the Camera app on iOS. On a physical iPhone, sign in to Expo Go and `npx expo login` with the same Expo account.

Expo Router screens live in `app/`. The `@/` alias starts at the mobile project root, so `@/global.css` resolves to `App/global.css`. Mobile features use the shared backend over HTTP.

Run `npm run typecheck` from `App/` to check TypeScript.
