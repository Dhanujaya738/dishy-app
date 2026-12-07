# DISHY — Recipe Discovery App · Master Plan

> IN3210 Assignment 2 · Index **234235L** · Deadline **Sun 13 Dec 2026, 11:59 PM**

---

## 0. Your topic (decoded from the index)

| Digit | Value | Means |
|---|---|---|
| Last digit | **5** | Domain → **Food & Recipes** (API: **TheMealDB**) |
| Second-last | **3** | Twist → **Share & deep link** (`dishy://recipe/<id>` opens the Details screen directly) |

### App name: **Dishy**

*"Umami" was dropped: many people don't know the word and misspell it (umammi, oomami).*

How the name was chosen — it had to pass every test:

| Test | Dishy |
|---|---|
| Spell it after hearing it once? | ✅ "dish" + "y", spelled the way it sounds |
| Short (≤ 6 letters, 2 syllables)? | ✅ 5 letters, DISH-ee |
| Says what the app is about? | ✅ a dish = food you cook |
| Friendly and easy to say aloud in the video? | ✅ |
| Works as a link scheme? | ✅ `dishy://recipe/52772` — lowercase, no symbols |
| Not the PDF's example ("Rasa") or a famous app (Tasty, Yummly)? | ✅ |

Other names that passed, if you prefer one: **Cookly**, **Platey**, **Spoonie**.
➜ Before Day 1, search the name on the Play Store once, just to make sure it isn't a big existing app.

**Tagline:** *Find it. Cook it. Share it.*
**Logo idea:** a simple bowl with a steam curl forming a "D" — one colour, reads well at icon size.
**Package id:** `com.dishy.app`

---

## 1. Marks map (what earns what, and where we cover it)

| Criteria | Marks | Covered on |
|---|---|---|
| Authentication & validation (+ Keychain token) | 15 | Day 2 |
| Navigation (auth flow, typed params) | 10 | Day 2–3 |
| API integration + loading / error / empty | 15 | Day 3 |
| State management & persistence | 15 | Day 2 + Day 4 |
| Twist: share & deep link | 10 | Day 5 |
| UI/UX & responsiveness | 10 | Every day, polish Day 6 |
| Code quality (TS, structure, lint, tests) | 15 | Day 1 tooling, tests Day 2–5 |
| Git history, README, Key decisions | 5 | Every day (commits) + Day 6 |
| Demo video | 5 | Day 7 (Sun) |
| **Bonus** (+5) | Reanimated animated favourite heart | Day 4 |

---

## 2. User experience — the heart of the app

> **North star:** someone who has never seen Dishy can sign in, find a recipe, save it and share it
> in **under 60 seconds, without asking anyone anything.**

### 2.1 Five UX rules (every screen is checked against these)

| # | Rule | What it means in Dishy |
|---|---|---|
| 1 | **Never guess** | Every icon in the tab bar has a text label. Buttons say what they do ("Save recipe", not "OK"). |
| 2 | **Never wait blind** | Every loading moment shows a skeleton shaped like the real content; buttons show a spinner and disable while working. |
| 3 | **Never a dead end** | Every empty or error screen has a next step button ("Browse recipes", "Try again", "Back to Home"). |
| 4 | **Never lose work** | Removing a favourite shows a "Removed · **Undo**" snackbar instead of a scary "Are you sure?" dialog. Form input stays when an error appears. |
| 5 | **Always confirm** | Every action gives feedback within 100 ms: heart animation + light haptic + "Saved to Favourites" snackbar. |

### 2.2 The user journey (and how each step is made easy)

```
Open app → Sign in → Home → Recipe → Save ❤ → Favourites → Share 🔗 → Friend opens link → same recipe
```

**1. Sign in / Sign up**
- One clear title: "Welcome back 👋" and a one-line subtitle.
- **"Use demo account" button** fills `emilys / emilyspass` — markers and first-time users never get stuck.
- Keyboard: email/username field is focused first; "Next" moves to the password; "Done" submits.
  Screen moves up so the keyboard never hides the button; tap outside closes the keyboard.
- Show/hide password eye icon.
- Errors appear **under the field, after the user leaves the field or presses Sign in** — never while
  they are still typing. Messages are human: "Password needs at least 6 characters", not "Invalid input".
- Wrong password → a calm message at the top of the form: "That username and password don't match. Try again."
- Sign up → success → back to Sign in with a green banner "Account created! Sign in to continue"
  and the username already filled in.

**2. Home** — order from top to bottom, matching what people want first:
1. Greeting: "Good evening, Emily" + avatar (tap → Profile).
2. **Search bar** "Search recipes…" with a clear (×) button. Searching runs on the keyboard's search key.
3. **Recipe of the day** hero card (big photo, name, "Tap to cook").
4. **Category chips** in a horizontal row — selected chip is filled, so it's obvious what's active.
5. **Recipe grid** — 2 columns on phones, 3 on tablets. Each card: photo, name (max 2 lines), category
   tag, heart button in the corner.
- Pull down to refresh (with the native spinner).
- Section titles tell the user where they are: "Popular in Seafood", "Results for 'chicken' (12)".

**3. Recipe details**
- Big photo at the top; back button floats over it in a round, high-contrast circle (always visible).
- Name → tags (category · area) → "8 ingredients · 6 steps" summary line (people like knowing the size of the job).
- **Ingredients**: thumbnail + name + amount; tap a row to tick it off (cooking checklist).
- **Steps**: split into numbered, short paragraphs instead of one wall of text.
- **Sticky bottom bar**: [❤ Save] [↗ Share] — always reachable with the thumb, never hidden at the bottom of a long page.
- "Watch video" button only appears when a YouTube link exists.

**4. Favourites**
- Badge on the tab shows the count.
- Empty: illustration + "No favourites yet" + "Tap the ❤ on any recipe to keep it here" + [Browse recipes].
- Remove with the heart → snackbar with **Undo**.

**5. Share (the twist)**
- Share button opens a small sheet with two clear choices: **"Share link"** (native share) and **"Show QR code"**.
- After sharing: snackbar "Link ready to share".
- Opening a link while signed out: sign-in screen shows a hint "Sign in to open the shared recipe",
  then lands on that recipe after login.

**6. Profile**
- Avatar, full name, email.
- Settings rows: Dark mode (switch), About Dishy.
- **Log out** is red, at the bottom, and asks once: "Log out of Dishy?" [Cancel] [Log out].

### 2.3 Readability & accessibility (counts for "UI/UX & responsiveness")
- Body text ≥ 15 pt, captions ≥ 13 pt; respects the phone's font size setting (capped at 1.3× so layouts don't break).
- Colour contrast meets WCAG AA (4.5:1) in **both** light and dark themes — tokens are checked once.
- Never use colour alone: selected chip is filled **and** bold; errors have an icon **and** text.
- Every touchable is ≥ 48 dp (`hitSlop` for small icons); `accessibilityRole`, `accessibilityLabel`
  and `accessibilityState` on every button, heart and chip (e.g. "Save Teriyaki Chicken, not saved").
- Images have placeholders while loading and a fallback if they fail — no empty grey holes.
- Android back button always does what people expect (closes sheet → goes back → leaves app).
- Safe areas respected (notch, home indicator); works in portrait on small (5") to large phones.

### 2.4 Microcopy (the words) — friendly, short, human
| Situation | Text |
|---|---|
| No internet | "Can't reach the kitchen 🍳 Check your connection and try again." [Try again] |
| Server slow | "This is taking longer than usual. Please try again." |
| Search, nothing found | "No recipes for 'xyz'. Try another word, like 'pasta'." [Clear search] |
| Recipe not found (bad link) | "We couldn't find that recipe. It may have been removed." [Back to Home] |
| Saved | "Saved to Favourites" |
| Removed | "Removed from Favourites · Undo" |

All strings live in one `constants` file per feature — one place to change the wording.

### 2.5 Hallway test (Day 6) — proof it's easy
Give the app to **2–3 friends**, say nothing, and ask them to: (1) sign in, (2) find a chicken recipe,
(3) save it, (4) find it again, (5) share it. Note where they hesitate, fix it, and mention it in the
README ("Usability testing" section) — few students do this, and it shows real UX thinking.

---

## 3. The "wow" factor (what makes it look premium, but stays simple)

1. **Editorial food look** — warm palette (paprika red, saffron, cream), a display serif for titles
   (*Fraunces*) + clean sans for body (*Inter*). Big photos, rounded 20 px cards, soft shadows.
2. **Home** — greeting with the user's name ("Good evening, Emily"), search bar, a full-width
   **"Recipe of the day" hero** (TheMealDB `random.php`), horizontal **category chips**,
   then a responsive grid of recipe cards (order explained in section 2.2).
3. **Skeleton shimmer loaders** instead of plain spinners (looks pro, still counts as "loading state").
4. **Details** — collapsing parallax image header, area + category tags, ingredient list with
   **ingredient thumbnails** (TheMealDB serves `/images/ingredients/<name>-small.png`), tap-to-tick
   ingredients, numbered steps, "Watch on YouTube" button.
5. **Animated heart** (Reanimated) — pop + burst when you favourite (this is also the bonus).
6. **Share sheet** — native share **plus a QR code** of the deep link (scan with another phone → opens
   the recipe). That's the twist with a wow on top.
7. **Dark mode** that follows the system, with a toggle on Profile, remembered across restarts.
8. Custom **app icon + splash colour**, proper app name.

Rule: every wow item must be something you can explain in the video in one sentence.

---

## 4. Tech stack (and *why* — you'll need these in "Key decisions")

| Concern | Library | Why |
|---|---|---|
| Framework | **React Native CLI** (same version as lectures) + **TypeScript** strict | Recommended in PDF; you own the native side (needed for deep links) |
| Package manager | **Yarn** (as in lectures) | Same commands as FIT Events |
| Navigation | `@react-navigation/native`, `native-stack`, `bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` | Native stack = transitions on UI thread; typed params |
| Server state | **RTK Query** (`@reduxjs/toolkit`) | Caching, loading/error flags, refetch, de-dupe for free |
| Side effects | **Redux-Saga** | Auth flow (login → save tokens → save user), restore session, favourites persistence, pending deep link — sequences that are easy to test |
| Forms | `react-hook-form` + `zod` + `@hookform/resolvers` | Schema = single source of validation rules; unit-testable |
| Secure storage | `react-native-keychain` | Tokens **must** be in Keychain/Keystore |
| App storage | `react-native-mmkv` | Fast, sync — favourites, user profile, theme preference |
| Icons | `@react-native-vector-icons/feather` | PDF requires Feather for **all** icons |
| Animation | `react-native-reanimated` (+ `react-native-worklets` if the RN version needs it) | Bonus: animated heart, collapsing header |
| Lists | `FlatList` (tuned) — optionally `@shopify/flash-list` | Session 5 performance content |
| Images | RN `Image` (thumbnails in list, full size on detail) + placeholder/fallback | Session 5: right size images; no grey holes |
| Haptics | `react-native-haptic-feedback` | Tiny "tap" when saving a favourite — feedback you can feel |
| Snackbar / sheet / dialogs | **Built ourselves** (`Snackbar`, `BottomSheet` on RN `Modal`) + native `Alert` for logout confirm | Fewer dependencies, full control of look, easy to explain |
| Keyboard | RN `KeyboardAvoidingView` + `returnKeyType` / `onSubmitEditing` | Keyboard never hides the button; "Next" moves fields |
| QR | `react-native-qrcode-svg` + `react-native-svg` | Twist wow |
| Env config | `react-native-config` (`.env`, `.env.example` committed) | Session 4: config is not a secret |
| Testing | Jest + `@testing-library/react-native` + **Maestro** | Unit, component, E2E pyramid |
| Quality | ESLint + Prettier + Husky + lint-staged | Lint on every commit (Session 2) |

### APIs
**Auth — DummyJSON**
- `POST https://dummyjson.com/auth/login` `{ username, password, expiresInMins }` → `accessToken`, `refreshToken`, user
- `GET /auth/me` (Bearer token) → current user (used on session restore)
- `POST /auth/refresh` (optional, stretch)
- `POST /users/add` → simulated registration → redirect to Sign in with a success banner
- Demo login: `emilys` / `emilyspass`

**Recipes — TheMealDB** (`https://www.themealdb.com/api/json/v1/1`, free test key `1`)
- `random.php` → recipe of the day (hero)
- `categories.php` → chips (name, thumbnail, description)
- `filter.php?c=Seafood` → list for a category (id, name, thumb)
- `search.php?s=chicken` → search by name (full meals)
- `lookup.php?i=52772` → **Details by id** (strIngredient1..20 / strMeasure1..20 → normalised by a util)

> ⚠️ TheMealDB returns `{ meals: null }` when nothing matches → that's our **empty state** trigger.

---

## 5. Folder structure (feature-based, industry-style)

```
dishy/
├── android/                       # native Android (intent-filter for dishy:// lives in AndroidManifest.xml)
├── ios/                           # native iOS (URL Types in Info.plist) – configured, tested on Android
├── e2e/
│   └── flows/
│       ├── login.yaml             # Maestro: sign in → Home shows name
│       ├── favourite.yaml         # Maestro: open recipe → favourite → Favourites tab
│       └── deeplink.yaml          # Maestro: openLink dishy://recipe/52772 → Details
├── docs/
│   ├── screenshots/               # login, home, details, favourites, share/QR, deep link
│   └── architecture.png           # diagram used in README
├── src/
│   ├── app/
│   │   ├── App.tsx                # root: providers + navigator
│   │   └── providers/
│   │       └── AppProviders.tsx   # Redux Provider, SafeArea, Theme, GestureHandler
│   ├── api/
│   │   ├── baseApi.ts             # createApi: TheMealDB base
│   │   ├── authBaseApi.ts         # (or one baseApi + full URLs for DummyJSON, as in lectures)
│   │   ├── config.ts              # reads react-native-config
│   │   ├── constants.ts           # API_ERRORS strings, timeouts
│   │   └── getErrorMessage.ts     # RTK error → friendly message
│   ├── components/                # SHARED atoms & molecules only (used by 2+ features)
│   │   ├── Button/                # Button.tsx (variants: primary, secondary, ghost) + index.ts
│   │   ├── TextField/             # label, error, password eye toggle (Feather)
│   │   ├── Screen/                # SafeArea + background + status bar
│   │   ├── AppText/               # typography variants from theme
│   │   ├── Chip/
│   │   ├── Tag/
│   │   ├── Skeleton/              # shimmer block
│   │   ├── EmptyState/
│   │   ├── ErrorState/            # message + Retry
│   │   ├── IconButton/            # 48dp hit area enforced
│   │   ├── SearchBar/             # search icon, clear (×) button
│   │   ├── Snackbar/              # Snackbar.tsx + SnackbarProvider + useSnackbar() (with Undo action)
│   │   ├── BottomSheet/           # simple sheet on RN Modal (share options, QR)
│   │   ├── Banner/                # success / info message (e.g. "Account created!")
│   │   ├── SmartImage/            # image with placeholder + fallback
│   │   └── Avatar/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── api/auth.api.ts            # login, me, addUser endpoints
│   │   │   ├── redux/authSlice.ts         # token, user, loading, error, restoring
│   │   │   ├── redux/authSelectors.ts
│   │   │   ├── saga/authSaga.ts           # login, register, restore, logout
│   │   │   ├── validation/schemas.ts      # zod: signIn, signUp
│   │   │   ├── hooks/useAuth.ts
│   │   │   ├── screens/SignInScreen.tsx
│   │   │   ├── screens/SignUpScreen.tsx
│   │   │   ├── components/AuthHeader.tsx, DemoAccountButton.tsx
│   │   │   ├── constants.ts               # all auth texts & error messages
│   │   │   ├── types.ts
│   │   │   └── __tests__/schemas.test.ts, authSlice.test.ts
│   │   ├── recipes/
│   │   │   ├── api/recipes.api.ts         # random, categories, byCategory, search, byId
│   │   │   ├── components/RecipeCard.tsx, HeroRecipe.tsx, CategoryChips.tsx,
│   │   │   │              IngredientRow.tsx, StepItem.tsx, RecipeCardSkeleton.tsx
│   │   │   ├── screens/HomeScreen.tsx
│   │   │   ├── screens/RecipeDetailScreen.tsx
│   │   │   ├── utils/mapMeal.ts           # raw API meal → clean Recipe (ingredients array)
│   │   │   ├── utils/greeting.ts          # "Good morning/evening"
│   │   │   ├── utils/splitSteps.ts        # instructions text → numbered steps
│   │   │   ├── constants.ts               # empty/error/section texts
│   │   │   ├── types.ts                   # MealDto (raw) vs Recipe (app model)
│   │   │   └── __tests__/mapMeal.test.ts, splitSteps.test.ts, RecipeCard.test.tsx
│   │   ├── favourites/
│   │   │   ├── redux/favouritesSlice.ts
│   │   │   ├── redux/favouritesSelectors.ts
│   │   │   ├── saga/favouritesSaga.ts     # restore + toggle → MMKV
│   │   │   ├── utils/favouritesStorage.ts # load (with type guard) / save
│   │   │   ├── components/FavouriteButton.tsx  # Reanimated heart
│   │   │   ├── screens/FavouritesScreen.tsx
│   │   │   └── __tests__/favouritesSlice.test.ts, favouritesSaga.test.ts
│   │   ├── sharing/                       # ← THE TWIST
│   │   │   ├── utils/recipeLink.ts        # buildRecipeLink(id), parseRecipeLink(url)
│   │   │   ├── hooks/useShareRecipe.ts    # wraps RN Share API
│   │   │   ├── components/ShareButton.tsx
│   │   │   ├── components/ShareQrSheet.tsx
│   │   │   ├── redux/deepLinkSlice.ts     # pendingUrl while signed out
│   │   │   └── __tests__/recipeLink.test.ts
│   │   └── profile/
│   │       ├── screens/ProfileScreen.tsx  # avatar, name, email, theme toggle, logout
│   │       └── components/SettingRow.tsx
│   ├── navigation/
│   │   ├── RootNavigator.tsx      # restoring ? Splash : isAuthenticated ? MainTabs : AuthStack
│   │   ├── AuthStack.tsx          # SignIn, SignUp
│   │   ├── MainTabs.tsx           # HomeTab(stack), Favourites, Profile — badge on Favourites
│   │   ├── HomeStack.tsx          # Home → RecipeDetail
│   │   ├── linking.ts             # prefixes ['dishy://'], recipe/:recipeId
│   │   ├── routes.ts              # ROUTES constants
│   │   └── types.ts               # ParamLists + global RootParamList declaration
│   ├── redux/
│   │   ├── store.ts
│   │   ├── rootReducer.ts
│   │   ├── rootSaga.ts
│   │   ├── hooks.ts               # useAppDispatch / useAppSelector (withTypes)
│   │   └── dispatchThunk.ts       # run RTK Query mutation from a saga
│   ├── services/
│   │   ├── secureStorage.ts       # Keychain: saveTokens/loadTokens/clearTokens
│   │   └── storage.ts             # MMKV instance + StorageKeys
│   ├── theme/
│   │   ├── colors.ts              # light + dark palettes
│   │   ├── spacing.ts             # 4-pt scale
│   │   ├── typography.ts          # font families, sizes, weights
│   │   ├── radius.ts, shadows.ts, layout.ts (MIN_TOUCH = 48)
│   │   ├── ThemeProvider.tsx      # Context + persisted override (MMKV)
│   │   └── index.ts
│   ├── hooks/                     # shared hooks (useResponsiveColumns, useHaptic)
│   ├── utils/                     # shared pure helpers
│   ├── assets/
│   │   ├── fonts/                 # Fraunces, Inter (.ttf)
│   │   └── images/                # logo, empty-state illustrations
│   └── types/
│       └── env.d.ts               # typing for react-native-config
├── test/
│   ├── renderWithProviders.tsx    # store + theme + navigation for component tests
│   └── fixtures/                  # recipes.ts, user.ts, mealDto.ts
├── .env.example                   # committed; real .env is git-ignored
├── .eslintrc.js · .prettierrc.js · .gitignore · .editorconfig
├── babel.config.js                # module-resolver for @/  + reanimated plugin (last)
├── tsconfig.json                  # strict, paths { "@/*": ["src/*"] }
├── jest.config.js · jest.setup.js # native mocks (keychain, mmkv, config, reanimated)
├── react-native.config.js         # fonts assets
├── .husky/pre-commit              # lint-staged
├── package.json
├── README.md
└── AI_USAGE.md
```

**Rule for where a file goes (Session 2):** used by one feature → `features/<feature>/…`; UI used by 2+ → `src/components`; non-UI shared → `services/` or `utils/`. Always import with `@/`.

---

## 6. Architecture in one picture

```
UI (screens/components)
   │ dispatch(action) / useXQuery()
   ▼
Redux store ── RTK Query (server state: recipes, auth endpoints, cache)
   │        └─ slices: auth · favourites · deepLink
   ▼
Sagas (side effects) ──► services/secureStorage (Keychain: tokens)
                     └─► services/storage (MMKV: favourites, user, theme)
Navigation reads auth state → AuthStack or MainTabs; linking.ts maps dishy:// URLs → screens
```

**Data stored where**
| Data | Store | Why |
|---|---|---|
| access + refresh token | Keychain/Keystore | grants access → OS encrypted |
| user profile | MMKV | not secret, needed instantly in header |
| favourites (whole recipe summary) | MMKV | shows even without network |
| theme preference | MMKV | survives restart |
| auth/loading/error | Redux | in-memory |

---

## 7. The twist, designed properly (10 marks — make it bulletproof)

**Link format:** `dishy://recipe/52772`

1. **Share** — Details header has a Share (Feather `share-2`) button → RN `Share.share({ message })`
   with text like *"Teriyaki Chicken Casserole on Dishy 🍲 — open: dishy://recipe/52772"*.
2. **QR** — "Show QR" opens a bottom sheet with the QR code of the same link (scan from a second phone).
3. **Native registration**
   - Android `AndroidManifest.xml`: `<intent-filter>` with `VIEW`, `DEFAULT`, `BROWSABLE`, `<data android:scheme="dishy" />`, `launchMode="singleTask"`
   - iOS `Info.plist`: URL Types → `dishy`; `AppDelegate` linking handler
4. **linking.ts** — `prefixes: ['dishy://']`, config `HomeTab → RecipeDetail: 'recipe/:recipeId'`. Works on cold start, background and foreground.
5. **Signed-out case (the clever bit):** if a link arrives while signed out, store it in `deepLinkSlice.pendingUrl`; after `loginSuccess` the saga/navigator opens it. The user lands on the recipe right after signing in.
6. **Bad id** (`dishy://recipe/999999`) → `lookup.php` returns `meals: null` → friendly "Recipe not found" empty state with "Back to Home".
7. **Tests:** `buildRecipeLink` / `parseRecipeLink` unit tests + Maestro `deeplink.yaml` (`openLink`).
8. **Demo commands**
   ```
   adb shell am start -a android.intent.action.VIEW -d "dishy://recipe/52772"
   ```

---

## 8. Tests (need ≥ 3 meaningful — we'll ship ~8)

| # | Type | File | What |
|---|---|---|---|
| 1 | Unit | `auth/__tests__/schemas.test.ts` | sign-in/up rules: empty, short password, bad email, passwords don't match |
| 2 | Unit | `favourites/__tests__/favouritesSlice.test.ts` | toggle adds, toggles off, newest first, no duplicates |
| 3 | Unit | `recipes/__tests__/mapMeal.test.ts` | ingredients 1..20 normalised, blanks dropped, tags split |
| 4 | Unit | `api/__tests__/getErrorMessage.test.ts` | `test.each` for FETCH_ERROR / TIMEOUT / 5xx / 4xx |
| 5 | Unit | `sharing/__tests__/recipeLink.test.ts` | build + parse, rejects bad URLs |
| 6 | Saga | `favourites/__tests__/favouritesSaga.test.ts` | toggle → put → select → call(save) |
| 7 | Component | `recipes/__tests__/RecipeCard.test.tsx` | renders title, press calls onPress (getByRole) |
| 8 | Component | `auth/__tests__/SignInScreen.test.tsx` | submit empty → shows errors; "Use demo account" fills fields |
| 9 | Unit | `recipes/__tests__/splitSteps.test.ts` | instructions text split into clean numbered steps |
| E2E | Maestro | `e2e/flows/*.yaml` | login, favourite, deep link |

Plus **"break it once and watch it go red"** (Session 5) — mention this in AI_USAGE / video.

---

## 9. Day-by-day plan (Mon 7 → Sat 12, Sun 13 = video + submit buffer)

> Commit after **each** feature, not at the end of the day. Suggested messages are listed per day.
> Format: Conventional Commits (`feat:`, `fix:`, `chore:`, `test:`, `docs:`, `refactor:`, `style:`).

### Day 1 — Mon 7 Dec · Foundations
**Goal:** app runs on the emulator with the real folder structure, tooling and theme.

0. **Environment (your PC needs this first — checked today):**
   - Install **Android Studio** (SDK, Platform-Tools, an emulator e.g. Pixel 8 API 35). Set `ANDROID_HOME` = `%LOCALAPPDATA%\Android\Sdk`, add `platform-tools` to PATH.
   - Install **JDK 17** (Azul Zulu 17 recommended by RN docs) and set `JAVA_HOME` to it — your PC has JDK 18 and JDK 25, which Gradle for RN may reject.
   - `corepack enable` → gives you `yarn` (not installed yet).
   - Optional: GitHub CLI.
   - `npx react-native doctor` until green.
1. Create GitHub repo `dishy-app` (public, no README — we push ours).
2. `npx @react-native-community/cli@latest init Dishy --version <lecture version>`
3. TypeScript strict, `@/` alias (tsconfig + babel module-resolver).
4. ESLint + Prettier config, Husky + lint-staged pre-commit.
5. Create the `src/` skeleton, move `App.tsx` into `src/app/`.
6. Theme tokens (colors light/dark, spacing, typography, radius, shadows) + ThemeProvider.
7. Fonts (Fraunces, Inter) + Feather icons installed and rendering.
8. Shared atoms: `AppText`, `Button`, `Screen`, `IconButton`.

Commits:
```
chore: init React Native project with TypeScript
chore: add eslint, prettier and husky pre-commit hook
chore: configure @/ path alias
chore: set up feature-based folder structure
feat(theme): add colour, spacing and typography tokens
feat(theme): add ThemeProvider with light and dark palettes
chore: add custom fonts and Feather icons
feat(ui): add AppText, Button, Screen and IconButton components
```

### Day 2 — Tue 8 Dec · Auth + Navigation
1. Redux store, typed hooks, saga middleware, `baseApi`.
2. `services/secureStorage.ts` (Keychain) + `services/storage.ts` (MMKV).
3. Auth: zod schemas, `auth.api.ts` (login, me, addUser), `authSlice`, `authSaga` (login → saveTokens → saveUser → loginSuccess; restore; logout).
4. `TextField` component (label, error under field, password eye, `returnKeyType` Next/Done).
5. SignIn + SignUp screens (react-hook-form, validate on blur + submit), friendly API errors, loading button,
   keyboard never covers the button, tap outside closes keyboard.
6. **"Use demo account"** button; Sign up success → back to Sign in with green `Banner` + username prefilled.
7. Navigation: RootNavigator (restoring splash), AuthStack, MainTabs (icon **+ label** on every tab), HomeStack, typed ParamLists.
8. Profile screen shows name/avatar + Logout with confirm dialog (clears Keychain + MMKV user).
9. Test: `schemas.test.ts`.

Commits:
```
feat(store): configure redux store with rtk query and saga
feat(storage): add keychain token storage and mmkv instance
feat(auth): add sign-in and sign-up validation schemas
test(auth): add validation schema tests
feat(ui): add TextField with error and password toggle
feat(auth): add auth api, slice and login saga
feat(auth): build sign-in and sign-up screens
feat(auth): add demo account button and sign-up success banner
feat(nav): add auth stack, bottom tabs and typed routes
feat(auth): restore session on app start and logout
feat(profile): confirm before logging out
```

### Day 3 — Wed 9 Dec · Recipes (Home + Details)
1. `recipes.api.ts` endpoints + `mapMeal` util + types (`MealDto` vs `Recipe`).
2. `getErrorMessage` + error constants.
3. Shared `Skeleton`, `EmptyState`, `ErrorState`, `Chip`, `Tag`, `SmartImage`, `SearchBar`.
4. Home (order from section 2.2): greeting with name → search bar → hero recipe of the day → category chips →
   grid of `RecipeCard`; section title ("Popular in Seafood" / "Results for 'chicken' (12)"),
   pull-to-refresh, loading skeleton / error + retry / empty with "Clear search".
5. Details (`recipeId` param only): parallax image, floating back button, tags, "8 ingredients · 6 steps" line,
   ingredients with thumbnails + tick, numbered steps (`splitSteps`), sticky bottom bar [Save] [Share],
   YouTube button only when a link exists, not-found state.
6. Tests: `mapMeal.test.ts`, `splitSteps.test.ts`, `getErrorMessage.test.ts`.

Commits:
```
feat(recipes): add themealdb endpoints and meal mapper
test(recipes): add mapMeal unit tests
feat(api): add friendly error messages
test(api): cover getErrorMessage cases
feat(ui): add skeleton, empty and error state components
feat(recipes): build home screen with categories and recipe grid
feat(recipes): add recipe of the day hero card
feat(recipes): add recipe search with clear button
feat(ui): add image placeholder and fallback
feat(recipes): build recipe details screen
feat(recipes): show ingredient checklist and numbered steps
test(recipes): add splitSteps tests
feat(recipes): add sticky save and share bar on details
```

### Day 4 — Thu 10 Dec · Favourites + Bonus + Dark mode
1. `favouritesSlice`, selectors, `favouritesStorage` (type-guarded load), `favouritesSaga` (restore + toggle → MMKV).
2. `FavouriteButton` with Reanimated pop/burst (bonus) on cards and Details.
3. `Snackbar` + `useSnackbar()`: "Saved to Favourites" / "Removed · **Undo**"; light haptic on save.
4. Favourites tab: list, badge count (99+), empty state "No favourites yet" + [Browse recipes], remove with Undo.
5. Theme toggle on Profile, persisted to MMKV; check contrast of both themes.
6. Tests: `favouritesSlice.test.ts`, `favouritesSaga.test.ts`, `RecipeCard.test.tsx`.

Commits:
```
feat(favourites): add favourites slice and selectors
test(favourites): add reducer tests
feat(favourites): persist favourites to mmkv with a saga
test(favourites): add saga tests
feat(favourites): add favourites tab with badge and empty state
feat(favourites): animate favourite button with reanimated
feat(ui): add snackbar with undo action
feat(favourites): undo removal and haptic feedback on save
feat(profile): add dark mode toggle remembered after restart
test(recipes): add RecipeCard component test
```

### Day 5 — Fri 11 Dec · Twist: Share & deep link
1. `recipeLink.ts` build/parse + tests.
2. Android intent-filter + iOS URL type for `dishy`.
3. `linking.ts` + wire into `NavigationContainer`.
4. `useShareRecipe` + `ShareButton` on Details → `BottomSheet` with two clear choices: "Share link" / "Show QR code".
5. `ShareQrSheet` with QR code + recipe name under it.
6. Pending deep link while signed out (`deepLinkSlice` + saga after login) + hint on Sign in:
   "Sign in to open the shared recipe".
7. Maestro flows: `login.yaml`, `favourite.yaml`, `deeplink.yaml`. Add `testID`s.

Commits:
```
feat(sharing): add recipe link builder and parser
test(sharing): add deep link parsing tests
feat(sharing): register dishy:// scheme on android and ios
feat(nav): add deep linking config for recipe details
feat(ui): add bottom sheet component
feat(sharing): share recipes from the details screen
feat(sharing): show recipe link as a qr code
feat(sharing): open pending deep link after sign in
test(e2e): add maestro login, favourite and deep link flows
```

### Day 6 — Sat 12 Dec · Polish, perf, docs, release
1. Responsiveness: grid columns from `useWindowDimensions` (2 on phones, 3 on tablets/landscape), long-title handling, small-screen check.
2. Accessibility: roles, labels, states, `hitSlop`, 48 dp targets, font scaling cap 1.3×, test once with TalkBack.
3. **Hallway test** with 2–3 friends (section 2.5) → fix what confused them → note it for the README.
4. Performance: `React.memo` cards, `useCallback` renderItem, `keyExtractor`, profile once with DevTools.
5. App icon, splash colour, app display name.
6. `yarn lint` + `yarn tsc` + `yarn test` all green.
7. Screenshots → `docs/screenshots/`, README, AI_USAGE.md.
8. Release APK build → (you) attach to GitHub release.

Commits:
```
style: make recipe grid responsive across screen sizes
fix(a11y): add labels and 48dp touch targets
fix(ux): improve flows after usability testing
perf(recipes): memoise recipe cards and list callbacks
chore: add app icon and splash colour
docs: add readme with setup, architecture and key decisions
docs: add AI usage notes
docs: add app screenshots
chore: configure release build
```

### Day 7 — Sun 13 Dec · Video + submit (buffer)
- Record ≤ 3 min video (script below), upload, final check of repo link, submit well before 11:59 PM.

---

## 10. Demo video script (≤ 3:00)

**Part 1 – App flow (~60 s):** Sign in with validation error first (empty submit) → login → Home greets by name → open a recipe → favourite (heart animation) → Favourites tab badge → **kill & restart app** → still signed in, favourites still there → Share recipe → run the `adb` deep link (or scan QR) → app opens straight on that recipe.

**Part 2 – Code walkthrough (~120 s):** folder structure (features) → navigation tree + typed params → RTK Query endpoints + `mapMeal` → auth saga + Keychain → favourites saga + MMKV → theme tokens → tests running (`yarn test`) → twist: `recipeLink.ts`, manifest intent-filter, `linking.ts`, pending-link saga.

---

## 11. README outline
1. Dishy — banner + one-liner · 2. Features · 3. Screenshots (Login, Home, Details, Favourites, Share/QR, Deep link) · 4. Tech stack · 5. Setup (prereqs, `.env`, `yarn`, `yarn android`, demo credentials) · 6. Architecture overview (diagram + folder tree) · 7. State management choice (RTK Query + Saga, and why not thunks) · 8. **Key decisions** (≥ 3, in your own words) · 9. Twist: how share & deep link works · 9b. **UX design** (5 rules + hallway test results) · 10. Testing (how to run Jest + Maestro) · 11. API credits.

**Key decision candidates:** (1) RTK Query for server data + Saga for multi-step side effects; (2) feature-based folders with `@/` alias; (3) storing whole recipe summary in favourites so the tab works offline; (4) pending deep link while signed out; (5) zod schemas as single source of validation; (6) mapping raw `MealDto` to a clean `Recipe` model in one util.

## 12. AI_USAGE.md (required by the PDF)
AI use is **allowed** — be transparent. Record honestly: what you used it for (planning, scaffolding, test ideas, debugging), and **at least one real case where you corrected its output** (keep notes as we go — I'll flag good candidates). Most importantly: understand every file, because the narrated walkthrough is where that gets checked.

---

## 13. Definition of done (final checklist)
- [ ] Register (simulated) + login with validation and clear messages
- [ ] Token in Keychain; logout clears it; session restores on restart
- [ ] Name shown in header/profile
- [ ] Auth stack ↔ tabs (Home, Favourites, Profile) ↔ Home→Details stack, typed params
- [ ] Home cards: image, title, category/area — loading / error + retry / empty
- [ ] Details gets only `recipeId`, loads its own data, favourite toggle
- [ ] Favourites add/remove from list + Details, tab, persisted (MMKV)
- [ ] Theme tokens in one place, Feather icons only, 48 dp targets, responsive grid
- [ ] TypeScript everywhere, `yarn lint` = 0 errors, ≥ 3 meaningful tests passing
- [ ] Share + `dishy://recipe/<id>` opens Details (cold, background, signed-out)
- [ ] Bonus: Reanimated heart
- [ ] UX: demo account button, labelled tabs, snackbar + Undo, sticky Save/Share bar, every empty/error state has a button
- [ ] Hallway test done with 2–3 people, fixes made
- [ ] README (setup, screenshots, architecture, state choice, Key decisions) + AI_USAGE.md
- [ ] Feature-based commits spread over the days
- [ ] Video ≤ 3 min, both parts
- [ ] (Optional) release APK on GitHub release
