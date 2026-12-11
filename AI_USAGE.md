# AI usage

AI tools were allowed for this assignment. This file says honestly how I used them.

## Tool

- **Claude Code** (Anthropic), used in the terminal / desktop app while building the app.

## What I used it for

| Area        | How                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Planning    | Turning the assignment PDF into a day-by-day plan, a marks map and a feature list. Choosing the app name and the twist design (`dishy://recipe/<id>`).       |
| Scaffolding | First drafts of components, slices, sagas, RTK Query endpoints and navigators, which I then read, changed and tested.                                        |
| Tests       | Ideas for edge cases, such as bad deep links (`dishy://recipe/abc`, ids that are too long), offline session restore and token refresh. Drafts of Jest tests. |
| Debugging   | Reading build errors, Metro errors and `adb logcat` output, and finding why something worked in Jest but not on my phone.                                    |
| Docs        | A first draft of this README, which I checked against the code.                                                                                              |

I ran every change on my own phone (Redmi Note 12 Pro) and the pre-commit hook (ESLint, Prettier, `tsc`) checked every commit. I did not commit anything I couldn't explain.

## Where the AI was wrong and I corrected it

1. **The share confirmation message was hidden on Android.**
   - The AI's share hook showed a "Link ready to share" snackbar as soon as `Share.share()` returned. Its Jest test passed.
   - On my phone I never saw the message. Android resolves `Share.share()` the moment the share menu _opens_, not when you pick an app, so the snackbar played out behind the menu and was gone by the time I came back.
   - **Fix:** wait until the app goes to the background and comes back to the foreground (`AppState`) before showing it, with a 1-second fallback in case the app never leaves. I tested it again on the phone and added a test for it (`waitUntilBackInApp`).
2. **zod v4 broke the Metro bundle.**
   - The suggested form validation setup used zod v4. Jest passed, but the app crashed in Metro because zod uses `export * as core from ...`, which the React Native Babel preset doesn't compile.
   - **Fix:** added `@babel/plugin-transform-export-namespace-from` to `babel.config.js`.
3. **Saved recipe photos sometimes stayed blank.**
   - The first `SmartImage` faded photos in with React Native's old `Animated` API. Inside the Favourites list, which uses Reanimated layout animations, some photos never appeared.
   - **Fix:** moved the fade to Reanimated, so all motion in the app uses one library.
4. **A colour suggestion failed accessibility.**
   - A proposed green for success text looked fine but failed WCAG AA contrast on the cream background.
   - My contrast unit test (`theme/__tests__/contrast.test.ts`) caught it, and I darkened the colour until it passed.
5. **An API that no longer exists.**
   - The bottom sheet used `StyleSheet.absoluteFillObject`, which isn't in React Native 0.87's types.
   - The typecheck caught it, and I switched to `StyleSheet.absoluteFill`.

## What I learned

- A passing Jest test doesn't mean the feature works. Two of the bugs above (share message, zod bundle) only showed up on a real phone, so I tested on the device after every feature.
- The AI is fast at first drafts, but I had to check each one against the current library versions (React Native 0.87, React Navigation 7, Reanimated 4), because some suggestions came from older APIs.
