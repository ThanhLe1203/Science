const { defineConfig } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');

module.exports = defineConfig({
  testDir: defineBddConfig({
    features: 'tests/features/**/*.feature',
    steps: 'tests/steps/**/*.steps.js',
  }),
  use: {
    browserName: 'chromium',
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    viewport: { width: 1280, height: 900 },
    trace: 'retain-on-failure',
  },
});
