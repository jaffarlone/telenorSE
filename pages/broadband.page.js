// ─────────────────────────────────────────────
// pages/broadband.page.js
// Page object for the Telenor broadband availability flow.
// Selectors live in locators/broadband.locators.js — edit them there.
// ─────────────────────────────────────────────

const { BROADBAND_LOCATORS: L } = require('../locators/broadband.locators');

const URL = 'https://www.telenor.se/handla/bredband/';

class BroadbandPage {
  constructor(page) {
    this.page = page;

    this.cookieAcceptBtn  = page.locator(L.cookieAcceptBtn);
    this.cookieOverlay    = page.locator(L.cookieOverlay);
    this.addressInput     = page.locator(L.addressInput).first();
    this.productGrid      = page.locator(L.productGrid).first();
    this.productCards     = page.locator(L.productCards);
  }

  async navigate() {
    await this.page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30_000 });
  }

  async acceptCookiesIfVisible() {
    try {
      await this.cookieAcceptBtn.waitFor({ state: 'visible', timeout: 6_000 });
      await this.cookieAcceptBtn.click();
      await this.cookieOverlay.waitFor({ state: 'hidden', timeout: 5_000 }).catch(() => {});
    } catch {
    }
  }

  async searchAddress(address) {
    await this.addressInput.waitFor({ state: 'visible', timeout: 15_000 });
    await this.addressInput.click();
    await this.addressInput.fill(address);
    await this.page.waitForTimeout(1_000);
    await this.addressInput.press('ArrowDown');
    await this.addressInput.press('Enter');
  }

  async waitForResults() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.productGrid.waitFor({ state: 'visible', timeout: 15_000 }).catch(() => {});
  }

  async getProductCount() {
    return await this.productCards.count();
  }
}

module.exports = { BroadbandPage };