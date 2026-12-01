# Project memory

## Product intent & audience

- Offline Android app "Pharaoh Guide" — museum guide with Egyptian/Pharaoh theme
- Web content packaged into APK via Capacitor for fully offline use
- Built from `artifacts/gem-guide` web package (Vite + React + TypeScript)

## Brand personality & voice

- Egyptian/Pharaoh museum theme; tone TBD once real screens are built

## Visual design & UX direction

- Stack: Vite + React + TypeScript
- App content currently placeholder in `artifacts/gem-guide/src`; real museum screens to be added there
- No visual design decisions made yet

## Decisions, constraints & rationale

- Package manager: pnpm (workspace)
- Capacitor 6 (Gradle 8.2.1, SDK 34)
- Capacitor config: `appId: com.pharaoh.guide`, `appName: Pharaoh Guide`, `webDir: dist`
- Android project generated at `android/` via `npx cap add android`
- GitHub Actions workflow `.github/workflows/build-apk.yml`: on push — pnpm install → `pnpm --filter @workspace/gem-guide run build` → `npx cap sync android` → `./gradlew assembleDebug` → upload `app-debug.apk` as artifact; also supports manual run
- Workflow builds only the web package directly (not root `pnpm run build`) because root package.json references non-existent folders `lib/db`, `lib/api-client-react`, `lib/api-zod` and would fail
- Workspace web package name: `@workspace/gem-guide`

## Open questions & assumptions

- Root `package.json` build is broken due to missing `lib/*` packages — unresolved
- Real museum screen content not yet implemented; placeholder only
- Whether the root lib packages will be created or references removed is undecided