async function safeClick(locator) {
  if (await locator.isVisible().catch(() => false)) {
    await locator.click();
  }
}

module.exports = { safeClick };
