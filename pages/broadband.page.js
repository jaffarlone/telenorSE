class BroadbandPage {
    constructor(page) {
      this.page = page;
  
      this.addressInput = page.locator('input[placeholder*="adress"], input[name*="address"]');
      this.productCards = page.locator('article, [class*="product"], [class*="card"]');
      this.cookieAcceptBtn = page.locator('#onetrust-accept-btn-handler');
    }
  
    async navigate() {
      await this.page.goto('https://www.telenor.se/handla/bredband/');
    }
  
    async acceptCookiesIfVisible() {
      if (await this.cookieAcceptBtn.isVisible().catch(() => false)) {
        await this.cookieAcceptBtn.click();
        await this.page.waitForTimeout(1000);
      }
    }
  
    async searchAddress(address) {
      await this.addressInput.waitFor({ state: 'visible', timeout: 15000 });
      await this.addressInput.fill(address);
  
      // Wait for suggestions
      await this.page.waitForSelector('[role="option"]', { timeout: 10000 });
  
      // Use keyboard (stable)
      await this.page.keyboard.press('ArrowDown');
      await this.page.keyboard.press('Enter');
    }
  
    async waitForResults() {
      await this.page.waitForFunction(() => {
        const products = document.querySelectorAll(
          'article, [class*="product"], [class*="card"]'
        );
        const contentReady =
          document.querySelector('main') &&
          document.querySelector('main').innerText.length > 100;
  
        return products.length > 0 || contentReady;
      }, { timeout: 15000 });
    }
  
    async getProductCount() {
      return await this.productCards.count();
    }
  }
  
  module.exports = { BroadbandPage };
  