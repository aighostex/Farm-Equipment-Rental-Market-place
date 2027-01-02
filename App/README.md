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

## Preview the tabs

In Expo Go, open **Sign in** or **Create account** and tap **Continue to tabs** beside the back arrow. This development preview requires no connection settings. Open **Settings → Exit preview** to go back to the welcome screen.

## Preview equipment

Open **Equipment** and search by equipment name, town, or state. The category and **Available only** filters can be combined with either search. Open a listing to see its daily rate and use **Request rental** to review a sample request. The equipment catalogue and prices are sample data. The review stays in the app until the shared API supports submitting requests.

The illustrative listing photos were resized and compressed for mobile. Their licences apply to the copies in `assets/equipment/`.

- `tractor.jpg` by Mick. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Red_Massey_Ferguson_tractor_at_the_Lamport_Country_Show.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- `tiller.jpg` by Frameofashik. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Power_tiller_for_making_arable_land.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `pump.jpg` by Anniwinner. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Water_pumping_machine.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `sheller.jpg` by Jozef020. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Motorized_Mobile_Sheller.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Test sign-up and sign-in

Copy `.env.example` to `.env` in `App/`, then fill in the values for your team's test environment.

| Variable | Value |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | The URL of the Supabase project used by the shared backend. |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The public `sb_publishable_…` key from that project. Keep server keys out of the mobile app. |
| `EXPO_PUBLIC_API_URL` | The base URL of the shared Express API, before `/api/v1`. For a local API, use your computer’s LAN address and the port used by the backend, for example `http://192.168.1.10:3000`. A physical phone resolves `localhost` to itself. Use HTTPS for hosted environments. |

Restart Expo after changing `.env`, then open the app in Expo Go.

1. From the welcome page, select **Create account**, then tap **Check API connection** to call the public health route from your phone.
2. Create a test account with a name, a phone number you control, and a password. Email is optional. For this first pass, sign-up uses the phone number. An optional email stays in Supabase signup details until the team decides how to verify it and enable it for sign-in.
3. When Supabase returns a session, the app opens **Home**, checks the token at `GET /api/v1/auth/me`, and saves the new profile at `POST /api/v1/auth/profile`. Open **Settings** to see the outcome or retry the connection.
4. Sign out and sign back in using the test account’s phone number and password. To test email sign-in, use a test account with an email already enabled for sign-in in the same Supabase project. Close and reopen the app to check that the session is restored.

If Supabase requires phone verification, sign-up stops at **Phone verification needed**. While the team decides on the verification flow, use an existing verified test account to check the connection through sign-in.
