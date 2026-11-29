# Science

## Playwright BDD tests

Install dependencies with `npm ci` and provision Chromium with `npx playwright install chromium`.

| Command | Purpose |
| --- | --- |
| `npm test` | Generate and run all BDD scenarios |
| `npm test -- --list` | Generate and list all scenarios |
| `npm test -- --grep @NAV-01` | Run the science navigation scenario |
| `npm run test:ui` | Generate scenarios and open Playwright UI Mode |
| `npm run test:gui` | Generate scenarios and run in headed Chromium with slow motion |

Edit Vietnamese Gherkin in `tests/features/` and CommonJS step definitions in `tests/steps/`. Rerun generation after changing features or step definitions during an open UI session. If CI calls Playwright directly, run `npx bddgen` before `npx playwright test`. The generated `.features-gen/` directory is ignored by Git.
