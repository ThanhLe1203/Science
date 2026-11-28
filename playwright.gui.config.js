const { defineConfig } = require('@playwright/test');
const config = require('./playwright.config');

module.exports = defineConfig({
  ...config,
  workers: 1,
  use: {
    ...config.use,
    headless: false,
    launchOptions: { slowMo: 1000 },
  },
});
