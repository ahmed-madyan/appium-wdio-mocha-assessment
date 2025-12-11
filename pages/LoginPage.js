const BasePage = require('./BasePage');

/**
 * Login Page Object Model
 * Handles user selection and login functionality
 */
class LoginPage extends BasePage {
  constructor(driver) {
    super(driver);
    
    // Element selectors
    this.selectors = {
      standardUserBtn: '//*[@text="standard_user"]',
      loginBtn: '//android.view.ViewGroup[@content-desc="test-LOGIN"]',
      productsTitle: '//android.widget.TextView[@text="PRODUCTS"]'
    };
  }

  /**
   * Wait for the login screen to load
   */
  async waitForLoginScreen() {
    await this.pause(3000);
  }

  /**
   * Select standard user
   */
  async selectStandardUser() {
    await this.clickElement(this.selectors.standardUserBtn);
    await this.pause(1000);
  }

  /**
   * Click the login button
   */
  async clickLogin() {
    await this.clickElement(this.selectors.loginBtn);
    await this.pause(3000);
  }

  /**
   * Complete login flow: select user and login
   */
  async login() {
    await this.waitForLoginScreen();
    await this.selectStandardUser();
    await this.clickLogin();
  }

  /**
   * Verify user selection screen is displayed
   * @returns {Promise<boolean>}
   */
  async isUserSelectionScreenDisplayed() {
    await this.pause(3000);
    return await this.isElementDisplayed(this.selectors.standardUserBtn);
  }

  /**
   * Verify login was successful by checking products title
   * @returns {Promise<boolean>}
   */
  async isLoginSuccessful() {
    return await this.isElementDisplayed(this.selectors.productsTitle);
  }
}

module.exports = LoginPage;

