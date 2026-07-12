# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\login.spec.ts >> Galaxy Login Test @Smoke
- Location: tests\smoke\login.spec.ts:66:5

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('textbox', { name: 'Please Enter User ID' }) to be visible

```

```
Error: browserContext.close: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\Shailesh.Patil\AppData\Local\ms-playwright\chromium_headless_shell-1228\chrome-headless-shell-win64\chrome-headless-shell.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-client-side-phishing-detection --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-edgeupdater --disable-extensions --disable-features=AvoidUnnecessaryBeforeUnloadCheckSync,BoundaryEventDispatchTracksNodeRemoval,DestroyProfileOnBrowserClose,DialMediaRouteProvider,GlobalMediaControls,HttpsUpgrades,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,Translate,AutoDeElevate,RenderDocument,OptimizationHints,msForceBrowserSignIn,msEdgeUpdateLaunchServicesPreferredVersion --enable-features=CDPScreenshotNewSurface --allow-pre-commit-input --disable-hang-monitor --disable-ipc-flooding-protection --disable-popup-blocking --disable-prompt-on-repost --disable-renderer-backgrounding --force-color-profile=srgb --metrics-recording-only --no-first-run --password-store=basic --use-mock-keychain --no-service-autorun --export-tagged-pdf --disable-search-engine-choice-screen --unsafely-disable-devtools-self-xss-warnings --edge-skip-compat-layer-relaunch --disable-infobars --disable-search-engine-choice-screen --disable-sync --enable-unsafe-swiftshader --headless --hide-scrollbars --mute-audio --blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4 --no-sandbox --start-maximized --user-data-dir=C:\Users\SHAILE~1.PAT\AppData\Local\Temp\playwright_chromiumdev_profile-ktBcRA --remote-debugging-pipe --no-startup-window
<launched> pid=28296
```

# Test source

```ts
  1  | import { test as base, BrowserContext, Page } from '@playwright/test';
  2  | 
  3  | import { ACSLoginPage } from '../pages/ACS/ACSLoginPage';
  4  | import { ACSCreateAWBPage } from '../pages/ACS/ACSCreateAWBPage';
  5  | import { ACSAwbListPage } from '../pages/ACS/ACSAwbListPage';
  6  | 
  7  | import { GalaxyLoginPage } from '../pages/Galaxy/GalaxyLoginPage';
  8  | import { VCTAcceptancePage } from '../pages/Galaxy/VCTAcceptancePage';
  9  | 
  10 | 
  11 | type Pages = {
  12 |     loginPage: ACSLoginPage;
  13 |     createAWB: ACSCreateAWBPage;
  14 |     awbListPage: ACSAwbListPage;
  15 | 
  16 |     galaxyContext: BrowserContext;
  17 |     galaxyPage: Page;
  18 |     galaxyLoginPage: GalaxyLoginPage;
  19 |     VCTAcceptancePage: VCTAcceptancePage;
  20 | };
  21 | 
  22 | 
  23 | export const test = base.extend<Pages>({
  24 | 
  25 |     // ----------------------------
  26 |     // ACS (default Playwright page)
  27 |     // ----------------------------
  28 | 
  29 |     loginPage: async ({ page }, use) => {
  30 |         await use(new ACSLoginPage(page));
  31 |     },
  32 | 
  33 | 
  34 |     createAWB: async ({ page }, use) => {
  35 |         await use(new ACSCreateAWBPage(page));
  36 |     },
  37 | 
  38 | 
  39 |     awbListPage: async ({ page }, use) => {
  40 |         await use(new ACSAwbListPage(page));
  41 |     },
  42 | 
  43 | 
  44 |     // ----------------------------
  45 |     // Galaxy (separate context)
  46 |     // ----------------------------
  47 | 
  48 |     galaxyContext: async ({ browser }, use) => {
  49 | 
  50 |         const context = await browser.newContext();
  51 | 
  52 |         await use(context);
  53 | 
> 54 |         await context.close();
     |         ^ Error: browserContext.close: Target page, context or browser has been closed
  55 |     },
  56 | 
  57 | 
  58 |     galaxyPage: async ({ galaxyContext }, use) => {
  59 | 
  60 |         const page = await galaxyContext.newPage();
  61 | 
  62 |         await use(page);
  63 |     },
  64 | 
  65 | 
  66 |     galaxyLoginPage: async ({ galaxyPage }, use) => {
  67 | 
  68 |         await use(new GalaxyLoginPage(galaxyPage));
  69 |     },
  70 | 
  71 | 
  72 |     VCTAcceptancePage: async ({ galaxyPage }, use) => {
  73 | 
  74 |         await use(new VCTAcceptancePage(galaxyPage));
  75 |     }
  76 | 
  77 | });
  78 | 
  79 | 
  80 | export { expect } from '@playwright/test';
```