const BasePage = require('./BasePage');

/**
 * Products Page Object Model
 * Handles product interactions on the products screen
 */
class ProductsPage extends BasePage {
  constructor(driver) {
    super(driver);
    
    // Element selectors
    this.selectors = {
      productsTitle: '//android.widget.TextView[@text="PRODUCTS"]',
      addToCartBtn: '(//android.view.ViewGroup[@content-desc="test-ADD TO CART"])[1]',
      removeBtn: '(//android.view.ViewGroup[@content-desc="test-REMOVE"])[1]',
      cartIcon: '//android.view.ViewGroup[@content-desc="test-Cart"]',
      cartBadge: '//android.view.ViewGroup[@content-desc="test-Cart"]//android.widget.TextView'
    };
  }

  /**
   * Verify products page is displayed
   * @returns {Promise<boolean>}
   */
  async isProductsPageDisplayed() {
    return await this.isElementDisplayed(this.selectors.productsTitle);
  }

  /**
   * Add first item to cart
   */
  async addFirstItemToCart() {
    await this.clickElement(this.selectors.addToCartBtn);
    await this.pause(2000);
  }

  /**
   * Remove first item from cart
   */
  async removeFirstItemFromCart() {
    await this.clickElement(this.selectors.removeBtn);
    await this.pause(1000);
  }

  /**
   * Get cart badge count
   * @returns {Promise<string>}
   */
  async getCartBadgeCount() {
    const badge = await this.driver.$(this.selectors.cartBadge);
    return await badge.getText();
  }

  /**
   * Check if cart badge exists
   * @returns {Promise<boolean>}
   */
  async isCartBadgeDisplayed() {
    const badges = await this.driver.$$(this.selectors.cartBadge);
    return badges.length > 0;
  }

  /**
   * Navigate to cart page
   */
  async navigateToCart() {
    await this.clickElement(this.selectors.cartIcon);
    await this.pause(2000);
  }
}

module.exports = ProductsPage;

