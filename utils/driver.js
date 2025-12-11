const { remote } = require('webdriverio');
const webdriverOptions = require('../config/webdriverOptions');

/**
 * Create a new WebDriver session
 * @returns WebDriver instance
 */
async function createDriver() {
  return await remote(webdriverOptions);
}

module.exports = { createDriver };

