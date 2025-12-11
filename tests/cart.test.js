const { expect } = require('chai');
const { createDriver } = require('../utils/driver');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

describe('Cart Tests', function() {
  this.timeout(60000);

  describe('Cart Functionality', function() {
    it('should add item to cart', async function() {
      const driver = await createDriver();
      const loginPage = new LoginPage(driver);
      const productsPage = new ProductsPage(driver);
      try {
        await loginPage.login();
        await productsPage.addFirstItemToCart();
        const badgeText = await productsPage.getCartBadgeCount();
        expect(badgeText).to.equal('1');
      } finally {
        await driver.pause(1000);
        await driver.deleteSession();
      }
    });

    it('should remove item from cart', async function() {
      const driver = await createDriver();
      const loginPage = new LoginPage(driver);
      const productsPage = new ProductsPage(driver);
      try {
        await loginPage.login();
        await productsPage.addFirstItemToCart();
        await productsPage.removeFirstItemFromCart();
        const isBadgeDisplayed = await productsPage.isCartBadgeDisplayed();
        expect(isBadgeDisplayed).to.be.false;
      } finally {
        await driver.pause(1000);
        await driver.deleteSession();
      }
    });

    it('should navigate to cart page', async function() {
      const driver = await createDriver();
      const loginPage = new LoginPage(driver);
      const productsPage = new ProductsPage(driver);
      const cartPage = new CartPage(driver);
      try {
        await loginPage.login();
        await productsPage.addFirstItemToCart();
        await productsPage.navigateToCart();
        const isCartPageDisplayed = await cartPage.isCartPageDisplayed();
        expect(isCartPageDisplayed).to.be.true;
      } finally {
        await driver.pause(1000);
        await driver.deleteSession();
      }
    });
  });
});

