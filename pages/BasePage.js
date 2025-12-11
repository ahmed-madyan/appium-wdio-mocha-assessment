/**
 * Base Page Object Model class
 * Contains common methods and properties shared across all page objects
 */
class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  /**
   * Wait for a specified amount of time
   * @param {number} ms - Milliseconds to wait
   */
  async pause(ms) {
    await this.driver.pause(ms);
  }

  /**
   * Check if an element is displayed
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>}
   */
  async isElementDisplayed(selector) {
    const element = await this.driver.$(selector);
    return await element.isDisplayed();
  }

  /**
   * Get text from an element
   * @param {string} selector - Element selector
   * @returns {Promise<string>}
   */
  async getElementText(selector) {
    const element = await this.driver.$(selector);
    return await element.getText();
  }

  /**
   * Click on an element
   * @param {string} selector - Element selector
   */
  async clickElement(selector) {
    const element = await this.driver.$(selector);
    await element.click();
  }
}

module.exports = BasePage;

