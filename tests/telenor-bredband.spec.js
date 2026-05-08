const { test, expect } = require('@playwright/test');
const { BroadbandPage } = require('../pages/broadband.page');

test('Telenor broadband availability flow', async ({ page }) => {
  const broadband = new BroadbandPage(page);

  await broadband.navigate();
  await broadband.acceptCookiesIfVisible();

  await broadband.searchAddress('Kungsgatan 103, Uppsala');

  await broadband.waitForResults();

  const count = await broadband.getProductCount();

  expect(typeof count).toBe('number');
  expect(count).toBeGreaterThanOrEqual(0);
});
