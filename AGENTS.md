# Expo SDK 56 — read versioned docs before writing code

https://docs.expo.dev/versions/v56.0.0/

## Project structure

- `src/app/` — file-based expo-router routes. Entry is `expo-router/entry` (see `main` in package.json).
- `@/*` → `./src/*`, `@/assets/*` → `./assets/*`

## Dev commands

```sh
npm start           # expo start
npm run ios         # expo start --ios
npm run android     # expo start --android
npm run web         # expo start --web (static output)
```

## Tooling status

No ESLint, Prettier, or test framework is configured. Running `npm run lint` bootstraps ESLint interactively. TypeScript is strict (`strict: true`) — run `npx tsc --noEmit` for type checking.

## Enabled experiment flags (`app.json`)

- `typedRoutes: true` — route name autocomplete on `router.push()`
- `reactCompiler: true` — React Compiler auto-memoization
