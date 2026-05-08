const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir:     './tests',
  timeout:     60_000,
  retries:     1,
  workers:     1,
  fullyParallel: false,

  reporter: [
    ['list'],
    ['allure-playwright', {
      detail:        true,
      outputFolder:  'allure-results',
      suiteTitle:    true,
      categories: [
        { name: 'Timeout errors',  matchedStatuses: ['broken'], messageRegex: '.*Timeout.*'  },
        { name: 'Element missing', matchedStatuses: ['failed'], messageRegex: '.*locator.*'  },
      ],
    }],
    ['html', { outputFolder: 'test-results/html', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  use: {
    baseURL:           'https://www.telenor.se',
    headless:          true,
    viewport:          { width: 1280, height: 800 },
    screenshot:        'only-on-failure',
    video:             'retain-on-failure',
    trace:             'retain-on-failure',
    actionTimeout:     15_000,
    navigationTimeout: 30_000,
    locale:            'sv-SE',
    timezoneId:        'Europe/Stockholm',
  },

  projects: [
    {
      name:    'chromium',
      use:     { ...devices['Desktop Chrome'] },
    },
    {
      name:    'firefox',
      use:     { ...devices['Desktop Firefox'] },
    },
  ],
});
