<p align="center">
  <img src="docs/icon.png" width="96" alt="Dishy app icon" />
</p>

<h1 align="center">Dishy</h1>

<p align="center"><b>Find it. Cook it. Share it.</b><br/>
A recipe discovery app built with React Native CLI and TypeScript.</p>

IN3210 Mobile Application Development · Assignment 2 · Index **234235L**

- **Domain:** Food & Recipes, using [TheMealDB](https://www.themealdb.com/api.php)
- **Twist:** Share & deep link. Any recipe can be shared as a `dishy://recipe/<id>` link or a QR code, and opening the link takes you straight to that recipe.
- **Try it:** a ready-to-install Android APK is attached to the [v1.0 release](https://github.com/dhanujaya738/dishy-app/releases). Sign in with the [test login](#test-login).

---

## Features

- **Sign in and sign up** with form validation and clear error messages. The login is real (DummyJSON) and sign-up is simulated.
  - The login token is kept in the **Keychain / Keystore**, so you stay signed in after a restart.
  - When the token expires it is refreshed on its own.
- **Home:**
  - A greeting with your name, plus a search bar.
  - A **Recipe of the day** card, hand-picked for its photo, that stays the same all day. In landscape it becomes a wide banner instead of filling the screen.
  - Round category tiles and a responsive recipe grid: 2 columns on phones, 3 on tablets and in landscape.
- **Recipe details:**
  - A big photo header and category / area tags.
  - An ingredient checklist with thumbnails you can tick off (ticked rows fade back), numbered steps, and a **Watch video** button that opens YouTube.
  - A **sticky Save + Share bar** at the bottom.
- **Favourites:**
  - Save with an **animated heart** (Reanimated + haptics), from the grid or from the details screen.
  - Favourites are stored on the phone (MMKV), so the tab works offline. Each account has its own list, so a second person signing in on the same phone never sees the first person's favourites.
  - A tab badge shows the count, and a snackbar with **Undo** appears when you remove one.
- **Share & deep link (the twist):**
  - A share sheet offers **Share link** (the phone's share menu) or **Show QR code**, which another phone can scan.
  - `dishy://recipe/<id>` opens the details screen whether the app is closed or in the background.
  - If you open a link while signed out, Dishy **remembers it**. It shows "Sign in to open the shared recipe" and takes you to the recipe right after you sign in.
- **Loading, error and empty states everywhere:**
  - Skeleton loaders while content loads.
  - "No connection" and timeout messages with **Try again**.
  - "No recipes found" with **Clear search**, and "We couldn't find that recipe" for bad links.
- **"Sunset" look with food colours:**
  - A deep plum night mode and a lavender-white day mode. The ember to raspberry to violet **sunset gradient** is the brand colour, kept for the main buttons, the logo and the Home tab.
  - Around it is a small **food palette** (herb green, saffron, ocean, berry, plum, ember), and each colour has one job everywhere. Each category has its own colour (beef is ember, seafood ocean, desserts berry, vegetarian herb), shown on its round tile, the tag on every recipe card and the recipe page. Each **recipe page takes one accent colour from its category** (a beef recipe is ember red throughout, a dessert berry), used for its label, stat icons, video button and step numbers, so the page stays calm. Main actions (Sign in, Share, Try again) always use the sunset gradient, so the brand colour means "this is the thing to tap".
  - Home has a magazine-style cover recipe, round photo tiles for categories and full-photo recipe cards, and the tab bar floats with each tab lighting up in its own colour. Fraunces is used for display titles and Inter for everything else.
- **Sharp photos everywhere:** I measured the sharpness of all 790+ TheMealDB photos. Where a photo was a blurry video still or a tiny original (for example the halloumi burgers and Ayam Percik), the app ships a sharp, freely licensed photo of the same dish from Wikimedia Commons instead. Authors are credited on the recipe page and in [docs/PHOTO_CREDITS.md](docs/PHOTO_CREDITS.md).
- **Sign in that sells the food:** always dark, like a film poster. A tilted wall of dish photos drifts slowly across the top and fades into the page, the app icon sits in a sunset-gradient ring where they meet, and a centred serif headline, "Good food starts here.", sits on solid colour above a short form, so every word is easy to read (the photos stop moving when the phone's "reduce motion" setting is on).
- **A cover-worthy recipe of the day:** instead of a random pick that could land on a dull photo, Home rotates through 14 hand-picked recipes with the sharpest, most colourful photos, one per day. The card takes the colour of that day's category (frame, badge and label), and "Tap to cook" is a white pill so the one action on the card stands out.
- **Survives a flaky connection:** if a request can't connect, or hangs on a connection the mobile network silently dropped, the app quietly tries once more on a fresh connection before showing "Can't reach the kitchen".
- **Opens instantly:** with a saved session the app opens straight to Home and checks the session in the background, so a slow mobile network never leaves you on the splash screen.
- **Light and dark mode** follow the system. You can also switch it with the dark mode toggle on the Profile tab, and the choice is remembered.
- **Accessibility:**
  - Labels, roles and states on every control, and touch targets of at least 48 dp.
  - Text follows the phone's font size, capped at 1.3× so layouts don't break.
  - Every text colour pair is checked for WCAG AA contrast in a unit test.

## Assignment checklist

Where each requirement of the brief is in the code.

| Requirement                                                       | Where                                                                                                                                      |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Login and registration with validation                            | `features/auth/screens/`, zod rules in `features/auth/validation/schemas.ts`, react-hook-form via `components/TextField/FormTextField.tsx` |
| User's name shown after login                                     | Home greeting ("Good evening, Emily") and the Profile screen                                                                               |
| Token stored securely, logout clears it                           | `services/secureStorage.ts` (react-native-keychain), `clearSession` in `features/auth/saga/authSaga.ts`                                    |
| DummyJSON auth, simulated sign-up                                 | `features/auth/api/` (`/auth/login`, `/auth/me`, `/auth/refresh`, `POST /users/add`, then back to Sign in)                                 |
| Separate auth flow, bottom tabs, Home → Details stack             | `navigation/RootNavigator.tsx`, `AuthStack.tsx`, `MainTabs.tsx`, `HomeStack.tsx`                                                           |
| Typed route params                                                | `navigation/types.ts` (`RecipeDetail: { recipeId: string }`)                                                                               |
| API items as cards with image, title and status                   | `features/recipes/components/RecipeCard.tsx` (photo, name, category tag)                                                                   |
| Loading, error with retry, empty states                           | Skeletons, "No connection" + **Try again**, "No recipes found" + **Clear search** in `HomeScreen.tsx`, the same on Details and Favourites  |
| Details gets only an id and loads its own data                    | `RecipeDetailScreen.tsx` uses `useGetRecipeQuery(recipeId)`                                                                                |
| Favourite toggle on Details                                       | The Save button in the bottom bar                                                                                                          |
| Redux Toolkit + RTK Query + Redux-Saga, explained                 | `redux/`, `api/`, each feature's `saga/`; see [State management choice](#state-management-choice)                                          |
| Add/remove favourites from the list and Details, a Favourites tab | Heart on every card, Save on Details, remove with Undo on the Favourites tab                                                               |
| Favourites survive a restart                                      | `features/favourites/saga/favouritesSaga.ts` saves to MMKV per account                                                                     |
| Theme tokens in one place                                         | `src/theme/` (colours, flavours, spacing, typography, radius, shadows)                                                                     |
| Feather icons for all icons                                       | `components/Icon/` (the only icon component); no other icon set is installed                                                               |
| Responsive, touch targets ≥ 48 dp                                 | 2 or 3 grid columns by width, forms capped at 480 dp on tablets, `layout.minTouchTarget = 48`                                              |
| TypeScript, feature folders, ESLint with no errors                | `tsconfig.json` (strict), `src/features/*`, `yarn lint` with `--max-warnings 0`                                                            |
| At least 3 meaningful tests                                       | 30 test files, 266 tests (Jest + React Native Testing Library), plus Maestro flows in `e2e/flows/`                                         |
| AI usage write-up                                                 | [AI_USAGE.md](AI_USAGE.md)                                                                                                                 |
| Key decisions in my own words                                     | [Key decisions](#key-decisions)                                                                                                            |
| Twist: share & deep link                                          | [How share & deep link works](#how-share--deep-link-works)                                                                                 |

### Bonus feature

**Chosen bonus: a dark mode toggle that is remembered after restart.** The switch is on the Profile tab; the choice (light, dark or follow the phone) is saved in MMKV by `theme/themeStorage.ts` and read back before the first screen draws, so the app never flashes the wrong theme.

The app also has the other two bonus ideas, but I'm only counting one: a Reanimated heart burst with haptics when you save a recipe, and React Native Testing Library component tests on top of the required ones.

## Screenshots

| Sign in                                                | Home                                                | Recipe details                                         |
| ------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------ |
| <img src="docs/screenshots/sign-in.png" width="220" /> | <img src="docs/screenshots/home.png" width="220" /> | <img src="docs/screenshots/details.png" width="220" /> |

| Favourites                                                | Share sheet                                          | QR code                                           |
| --------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| <img src="docs/screenshots/favourites.png" width="220" /> | <img src="docs/screenshots/share.png" width="220" /> | <img src="docs/screenshots/qr.png" width="220" /> |

## Tech stack

| Area                       | Choice                                                                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Framework                  | React Native **0.87** (CLI, New Architecture, Hermes), React 19                                                                         |
| Language                   | TypeScript (strict)                                                                                                                     |
| Navigation                 | React Navigation 7: native stack and bottom tabs, typed params, deep linking                                                            |
| Server data                | Redux Toolkit **RTK Query** (TheMealDB, DummyJSON)                                                                                      |
| App state and side effects | Redux Toolkit slices and **redux-saga**                                                                                                 |
| Storage                    | `react-native-keychain` (token), `react-native-mmkv` (user, favourites, theme)                                                          |
| Forms                      | react-hook-form and **zod** schemas                                                                                                     |
| Motion                     | Reanimated 4, haptic feedback                                                                                                           |
| UI                         | Own design tokens and components, Feather icons only (the filled heart is the Feather outline drawn with SVG), Fraunces and Inter fonts |
| Sharing                    | React Native `Share`, `react-native-qrcode-svg`                                                                                         |
| Quality                    | ESLint, Prettier, husky + lint-staged pre-commit, Jest + React Native Testing Library, Maestro flows                                    |

## Getting started

### Prerequisites

- Node 22.11 or newer, and Yarn (the repo uses Yarn 3 through Corepack: run `corepack enable` once)
- JDK 17 and Android Studio with an Android SDK, following the [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment)
- An Android phone with USB debugging, or an emulator
- For iOS: macOS with Xcode and CocoaPods. The iOS project is set up (including the `dishy://` link scheme), but I built and tested the app on Android only.

No `.env` file or API keys are needed. Both APIs are public, and TheMealDB's free test key `1` is part of its URL.

### Run it

```sh
yarn install
yarn start          # Metro, keep this running
yarn android        # in a second terminal
```

For iOS: `cd ios && bundle install && bundle exec pod install && cd ..`, then `yarn ios`.

### Test login

Dishy signs in against [DummyJSON](https://dummyjson.com/docs/auth). Use its public test user:

| Username | Password     |
| -------- | ------------ |
| `emilys` | `emilyspass` |

There is no "demo" button in the app on purpose: a real app doesn't ship a built-in login, so the test details live here for reviewers instead. Sign-up works too, but DummyJSON doesn't save new users, so sign-up is simulated and then asks you to sign in with an existing user.

### Try the deep link

With the app installed:

```sh
adb shell am start -a android.intent.action.VIEW -d "dishy://recipe/52772"
```

Or open a recipe, tap **Share › Show QR code**, and scan it with another phone that has Dishy.

### Useful scripts

| Command                        | What it does                                                                                  |
| ------------------------------ | --------------------------------------------------------------------------------------------- |
| `yarn validate`                | Typecheck, lint and all tests (the same checks as the pre-commit hook, plus tests)            |
| `yarn test`                    | Jest unit and component tests                                                                 |
| `yarn lint` / `yarn typecheck` | ESLint (0 warnings allowed) / `tsc --noEmit`                                                  |
| `maestro test e2e/flows`       | End-to-end flows on a running phone or emulator (needs [Maestro](https://maestro.mobile.dev)) |

### Release APK

```sh
cd android
./gradlew app:assembleRelease
# -> android/app/build/outputs/apk/release/app-release.apk
```

By default the release APK is signed with the debug key, so anyone can build one to try the app. To sign it with your own key, create a keystore (`keytool -genkeypair -v -keystore dishy-upload.jks -alias dishy -keyalg RSA -keysize 2048 -validity 10000`). Then add these four lines to `~/.gradle/gradle.properties`, **not** to the repo:

```properties
DISHY_UPLOAD_STORE_FILE=/full/path/to/dishy-upload.jks
DISHY_UPLOAD_STORE_PASSWORD=...
DISHY_UPLOAD_KEY_ALIAS=dishy
DISHY_UPLOAD_KEY_PASSWORD=...
```

## Architecture

### Folder structure (feature based)

```
src/
├── app/            App.tsx and providers (Redux, theme, safe area, snackbar)
├── api/            RTK Query base APIs, config, friendly error messages
├── components/     Shared UI: AppText, Button, BottomSheet, Snackbar, Skeleton...
├── features/
│   ├── auth/       screens, saga, slice, zod schemas, Keychain/MMKV storage
│   ├── recipes/    Home, Recipe details, cards, TheMealDB endpoints, mapMeal
│   ├── favourites/ Favourites screen, heart button, slice, saga, MMKV storage
│   ├── sharing/    share sheet, QR code, link builder/parser, pending-link slice
│   └── profile/    Profile screen, theme setting, logout
├── navigation/     navigators, typed param lists, deep-link config
├── redux/          store, root reducer, root saga, typed hooks
├── services/       Keychain and MMKV wrappers
├── theme/          colour, food-colour, spacing, typography, radius, shadow tokens; ThemeProvider
└── hooks/          shared hooks (reduce motion)
```

Each feature keeps its own `screens/`, `components/`, `redux/`, `saga/`, `utils/`, `constants.ts` (all the words it shows) and `__tests__/`. Imports use the `@/` alias instead of `../../..`.

### Navigation

```
RootStack (picked by auth state)
├── Auth (stack):  SignIn → SignUp
└── Main (tabs)
    ├── HomeTab (stack):        Home → RecipeDetail { recipeId }
    ├── FavouritesTab (stack):  Favourites → RecipeDetail { recipeId }
    └── ProfileTab
```

Recipe details only receive a `recipeId`. The screen loads its own data, which is what makes deep links work: a link carries nothing but the id.

### Data flow

```
Screen ──useQuery──► RTK Query ──fetch──► TheMealDB / DummyJSON
   │                     └── cache, loading/error flags, refetch
   └──dispatch(action)──► saga ──► Keychain / MMKV / API ──► slice ──► Screen
```

## State management choice

I used **RTK Query for server data** and **redux-saga for multi-step side effects**, both on top of Redux Toolkit.

- **RTK Query:** recipes, categories and search are server data. RTK Query gives caching, loading and error flags, de-duplication and refetching without hand-written reducers. Going back to a category you already opened is instant because it comes from the cache.
- **Sagas:** used where one action starts several steps that depend on each other:
  - **Login:** call the API, save the token in the Keychain, save the user in MMKV, then update the store.
  - **Restoring a session on start:** load the token and open the app at once, then check it with `/auth/me` in the background, refresh it if it expired, keep it if the phone is offline, and sign out with a short explanation only if the server rejects it.
  - **Favourites:** save to MMKV after every change.
- **Why not thunks:** thunks would work for these flows, but sagas keep each step as a plain effect (`call`, `put`, `select`). That makes the flows easy to test step by step without mocking timers or promises.
- **Plain slices** (favourites, auth, pending deep link) hold the app's own state.

## Key decisions

1. **Recipe details load from just an id.** I decided early that `RecipeDetail` takes only `{ recipeId }` and fetches the recipe itself, instead of passing the whole recipe object from the card.
   - It costs one extra request, but RTK Query caches it.
   - The same screen works from Home, from Favourites and from a deep link with no special cases.
2. **Favourites store the whole recipe summary, not only the id.** Each saved item keeps its name, photo and category in MMKV, so the Favourites tab draws instantly and also works with no internet. The trade-off is a little more storage, which is tiny for a few dozen recipes.
3. **A link opened while signed out is kept, not lost.**
   - The easy option was to ignore the link and drop the user on the sign-in screen.
   - Instead, `routeIncomingLink` saves the recipe id in a small `deepLink` slice and the sign-in screen shows why it is there.
   - After sign-in, `useOpenPendingRecipe` opens the recipe with Home underneath, so Back still makes sense.
4. **One mapper between the API and the app.** TheMealDB returns odd shapes like `strIngredient1…20` and empty strings for missing values. `mapMeal` turns this into a clean `Recipe` type in one place, so no screen ever touches the raw API format, and it is unit tested.
5. **zod schemas are the single source of validation.** The same schema drives react-hook-form errors and the TypeScript form types, so the rules and the types can't drift apart.
6. **Feature-based folders with an `@/` alias.** Everything for one feature (screens, state, sagas, tests, wording) lives together, which made each day's work touch one folder instead of five.

## Security

- **Tokens** live only in the Keychain / Android Keystore (`WHEN_UNLOCKED_THIS_DEVICE_ONLY`), never in MMKV or AsyncStorage. Logging out deletes them.
- **The login token only goes to DummyJSON.** TheMealDB has its own RTK Query slice without an auth header.
- **Links from the API are checked before use.** Photo links must be `https://`, and the video button only opens real `https://youtube.com` / `youtu.be` links, so a bad API value can't make the app open `intent://`, `javascript:` or another site.
- **Deep links** only accept a numeric recipe id; anything else is ignored.
- **Stored data is never trusted:** everything read from MMKV is shape-checked, and broken entries are dropped instead of crashing the app.
- **Per-account data:** favourites are saved per user and leave memory on logout.
- **Android:** `allowBackup="false"` (app data isn't copied into cloud backups), and plain `http` is blocked in release builds.
- **No secrets in the repo:** both APIs are public, release signing keys are read from `~/.gradle/gradle.properties`, and `*.keystore` / `*.jks` are gitignored.

## How share & deep link works

1. **Building the link.** `features/sharing/utils/recipeLink.ts` builds `dishy://recipe/<id>` and parses it back. Ids must be digits only, so a broken link can't open a random screen. It has 27 unit tests.
2. **Registering the scheme with the phone:**
   - Android: an `intent-filter` for `dishy://recipe` in `AndroidManifest.xml` (with `launchMode="singleTask"`, so a link reuses the open app).
   - iOS: `CFBundleURLTypes` in `Info.plist`, and `RCTLinkingManager` in `AppDelegate.swift`.
3. **Routing the link.** `navigation/linking.ts` gives React Navigation a custom `getInitialURL` (app was closed) and `subscribe` (app was open). Both go through `routeIncomingLink`:
   - **Signed in:** the URL is passed on and maps to `Main › HomeTab › RecipeDetail`.
   - **Signed out:** the id is saved as a pending recipe and opened after sign-in.
4. **Sharing.** The details screen's **Share** button opens a bottom sheet:
   - **Share link** opens the phone's share menu with a short message and the link.
   - **Show QR code** draws the link as a QR code for another phone to scan.
5. **Bad links.** A link to an id that doesn't exist shows "We couldn't find that recipe" with a **Back to Home** button.

## UX design

Five rules I followed on every screen:

1. **Never a dead end.** Every empty or error state has a button that does something (Try again, Clear search, Back to Home).
2. **Show progress, not spinners.** Skeletons have the same shape as the content that is loading.
3. **Undo instead of "Are you sure?".** Removing a favourite is instant and can be undone from the snackbar. Only logging out asks for confirmation.
4. **The main action is always in reach.** Save and Share stay pinned to the bottom of the details screen, where your thumb is.
5. **Friendly, short words.** For example, "Can't reach the kitchen. Check your internet connection and try again." All wording lives in each feature's `constants.ts`.

### Testing on a real phone

I used the app on my own phone (Redmi Note 12 Pro) after every feature. These are the problems I found that way, and what I did about them:

| What I noticed                                                                                      | What I changed                                                                                              |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Some recipe photos were blurry (TheMealDB's resized copies and old video stills)                    | Load the original photos, and ship sharp, credited Wikimedia Commons photos for the worst ones              |
| The random recipe of the day sometimes landed on a dull photo                                       | A hand-picked list of 14 cover recipes, one per day                                                         |
| Category tags on the grid sat at different heights when one title was one line and the next was two | The tag moved to a fixed spot, top-left, level with the heart                                               |
| Signing in right after logging out sometimes failed with "Can't reach the kitchen"                  | A request that can't connect or times out is tried once more on a fresh connection                          |
| The sign-in text was hard to read over the photos                                                   | Photos fade out above the headline, so all text sits on solid colour                                        |
| Everything was the same pink, so nothing stood out                                                  | The food colour palette, with one job per colour                                                            |
| The recipe page then used six colours at once and looked busy                                       | One accent colour per recipe, taken from its category                                                       |
| After the phone had been idle, the app sometimes sat on "Getting things ready…" for almost 20 s     | The saved session opens the app at once and is checked in the background                                    |
| Lists looked cut off under the status bar when scrolled                                             | A solid strip (and on recipes, a header with the name) fades in behind the status bar                       |
| The "Removed from Favourites" message covered the tab bar                                           | The tab bar reports its real height, so messages sit just above it                                          |
| Card borders were uneven in the corners, and 2 px of the cover photo showed past its right border   | Borders are one SVG stroke stretched to the card's exact size                                               |
| In landscape the recipe-of-the-day photo filled the whole screen                                    | A wide banner shape when the screen is wider than it is tall                                                |
| Google autofill painted the sign-up fields with a yellow box that looked broken on the dark design  | The autofill highlight is turned off in the Android theme (the filled-in text still shows)                  |
| With mobile data turned off, I wanted to be sure nothing breaks                                     | Checked: the app still opens signed in, favourites still show, and **Try again** recovers once data is back |

## Testing

```sh
yarn test        # all Jest tests
yarn validate    # typecheck + lint + tests
```

- **Unit tests:** link builder/parser, `mapMeal` (including rejecting unsafe links), step splitting, recipe of the day, greeting, zod schemas, error messages, colour contrast, storage wrappers.
- **Saga tests:** login, sign-up, session restore (including token refresh and offline), favourites load/save per account.
- **Component and flow tests** (React Native Testing Library with a mocked `fetch`):
  - Sign-in validation and signing in, Home search and errors ("Try again" reloads all of Home), recipe details, Favourites with Undo, Profile and the log-out sheet.
  - The share sheet.
  - Deep links: signed-in, signed-out, cold start and app already open.
- **End to end:** Maestro flows in `e2e/flows/` for login, favourites and deep links.

The pre-commit hook runs ESLint, Prettier and the typecheck on every commit.

## Credits

- Recipes and photos: [TheMealDB](https://www.themealdb.com) (free test API)
- Login and users: [DummyJSON](https://dummyjson.com)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter), SIL Open Font License (see `docs/licenses/`)
- Icons: [Feather](https://feathericons.com) via `@react-native-vector-icons/feather`
- App icon: drawn for Dishy with a small Python script (`scripts/make_icon.py`)
- AI use is described in [AI_USAGE.md](AI_USAGE.md).
