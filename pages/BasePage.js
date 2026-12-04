const { By, until } = require('selenium-webdriver');

class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async click(locator, timeout = 10000) {
    const element = await this.driver.wait(until.elementLocated(locator), timeout);
    await this.driver.wait(until.elementIsVisible(element), timeout);
    await this.driver.wait(until.elementIsEnabled(element), timeout);
    await element.click();
    return element;
  }

  async type(locator, value, timeout = 10000) {
    const element = await this.driver.wait(until.elementLocated(locator), timeout);
    await this.driver.wait(until.elementIsVisible(element), timeout);
    await element.clear();
    await element.sendKeys(value);
    return element;
  }

  async text(locator, timeout = 10000) {
    const element = await this.driver.wait(until.elementLocated(locator), timeout);
    await this.driver.wait(until.elementIsVisible(element), timeout);
    return (await element.getText()).trim();
  }

  async isVisible(locator, timeout = 5000) {
    try {
      const element = await this.driver.wait(until.elementLocated(locator), timeout);
      return await element.isDisplayed();
    } catch (_) {
      return false;
    }
  }

  async waitForUrlIncludes(part, timeout = 15000) {
    await this.driver.wait(until.urlContains(part), timeout);
  }

  async dismissNewsletterOrModalIfPresent() {
    // The site may display promotional overlays; do not fail if none appears.
    const closeButtons = [
      By.css('button.close-modal'),
      By.css('.modal .close'),
      By.css('[data-dismiss="modal"]')
    ];
    for (const locator of closeButtons) {
      try {
        const button = await this.driver.findElement(locator);
        if (await button.isDisplayed()) await button.click();
      } catch (_) { /* optional overlay */ }
    }
  }
}

module.exports = BasePage;