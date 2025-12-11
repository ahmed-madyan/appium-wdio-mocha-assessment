const { expect } = require('chai');
const { createDriver } = require('../utils/driver');
const LoginPage = require('../pages/LoginPage');

describe('Login Tests', function() {
  this.timeout(60000);

  describe('User Selection', function() {
    it('should verify user selection screen is displayed', async function() {
      const driver = await createDriver();
      const loginPage = new LoginPage(driver);
      try {
        const isDisplayed = await loginPage.isUserSelectionScreenDisplayed();
        expect(isDisplayed).to.be.true;
      } finally {
        await driver.pause(1000);
        await driver.deleteSession();
      }
    });
  });

  describe('Login Flow', function() {
    it('should successfully login with standard_user', async function() {
      const driver = await createDriver();
      const loginPage = new LoginPage(driver);
      try {
        await loginPage.login();
        const isLoginSuccessful = await loginPage.isLoginSuccessful();
        expect(isLoginSuccessful).to.be.true;
      } finally {
        await driver.pause(1000);
        await driver.deleteSession();
      }
    });
  });
});

