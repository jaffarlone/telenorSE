const BROADBAND_LOCATORS = {
    // ── Cookie banner ──────────────────────────
    cookieAcceptBtn: 'button:has-text("Godkänn alla cookies"), #onetrust-accept-btn-handler',
    cookieOverlay:   '.onetrust-pc-dark-filter',
  
    // ── Address search ─────────────────────────
    addressInput: [
      'input[placeholder*="adress" i]',
      'input[placeholder*="address" i]',
      'input[aria-label*="adress" i]',
      'input[name*="address" i]',
      'input[name*="adress" i]',
      'input[class*="address" i]',
      'input[type="search"]',
    ].join(', '),
  
    // ── Product grid ───────────────────────────
    productGrid: [
      'featured-product-grid',
      '[class*="featured-product-grid"]',
      '[id*="featured-product-grid"]',
      '[class*="product-grid"]',
      '[class*="product-list"]',
      '[class*="broadband-products"]',
      '[class*="bredband-products"]',
    ].join(', '),
  
    // ── Product cards ──────────────────────────
    productCards: [
      'featured-product-grid [class*="card"]',
      '[class*="featured-product-grid"] [class*="card"]',
      '[class*="product-grid"] [class*="card"]',
      '[class*="product-grid"] [class*="product"]',
      '[class*="product-list"] article',
      '[class*="product-list"] [class*="item"]',
    ].join(', '),
  };
  
  module.exports = { BROADBAND_LOCATORS };