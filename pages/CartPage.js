const BasePage = require('./BasePage');

/**
 * Cart Page Object Model
 * Handles cart page interactions
 */
class CartPage extends BasePage {
  constructor(driver) {
    super(driver);
    
    // Element selectors
    this.selectors = {
      cartTitle: '//android.widget.TextView[@text="YOUR CART"]'
    };
  }

  /**
   * Verify cart page is displayed
   * @returns {Promise<boolean>}
   */
  async isCartPageDisplayed() {
    return await this.isElementDisplayed(this.selectors.cartTitle);
  }
}

module.exports = CartPage;

