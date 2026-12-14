# Social Media Manager UI Tests

## Project structure

- `pages/` contains page objects that own page locators and user actions.
- `tests/` contains test scenarios and assertions built on those page objects.
- `utils/` contains shared helpers, including login and CSV test data loading.
- `test-data/` contains CSV login, registration, business website, campaign ideas, and campaign deletion targets.

## Setup

1. Install Node.js.
2. Install project dependencies: `npm install`.
3. Install Google Chrome, which the Playwright config uses for Chromium tests.
4. Add valid test credentials to `test-data/login-data.csv` and `test-data/invalid-login-data.csv` as needed. Keep credentials private.

## Run

- Run all tests: `npx playwright test`
- Run one test file: `npx playwright test tests/add-business.spec.js`
- View the HTML report after a run: `npx playwright show-report`

## Known limitations

- Tests target `https://socialmedia.demoserver.work` and require network access to that site.
- The Add Business test currently has login credentials in its source; replace them with suitable test credentials before running in another environment.
- The delete-campaign test reads `campaignName` values from `test-data/campaigns-to-delete.csv` and deletes each matching campaign.
- Website analysis and form fields depend on the target site's current UI and response.
