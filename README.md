**Playwright (Web & Mobile Web) + Appium (Android & iOS)** 

## Highlights
- TypeScript everywhere, strict configs
- Page Object + Fixtures pattern for Playwright
- Real **Android** Chrome (USB) + **iOS WebKit** emulation
- Native Apps via **Appium (WDIO)** with Allure & screenshots on fail
- **Allure** unified merge & serve
- **GitHub Actions** CI with caching & artifacts
- **Husky + lint-staged + Commitlint** for clean commits
- **.env schema validation (Zod)** to prevent misconfig
- Devcontainer for instant VS Code setup

## Quick Start
```bash
npm i

# --- Playwright ---
npm run test:web                 # desktop + emulated mobile
npm run test:web:ui              # UI mode
npm run test:mobile-web          # iOS WebKit emulation (macOS)
npm run test:mobile-web:ui
npm run test:android:real        # Android device (USB; requires adb)

# --- Appium (Native) ---
npm run appium                   # start Appium server
# iOS
cp packages/mobile-app/.env.example packages/mobile-app/.env
npm run test:native:ios:sim
npm run test:native:ios:real
npm run test:native:ios:real:debug
# Android
npm run test:native:android

# --- Reports ---
npm run allure:merge && npm run allure:serve
```

## Project Layout
```
packages/
  web-e2e/      # Playwright web + fixtures + POM
  mobile-web/   # Playwright iOS emu + Android real (USB)
  mobile-app/   # Appium (WDIO) for iOS & Android native
```
See each package README for details.
