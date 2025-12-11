const capabilities = require('./capabilities');

const webdriverOptions = {
  hostname: process.env.APPIUM_HOST || 'localhost',
  port: parseInt(process.env.APPIUM_PORT, 10) || 4723,
  logLevel: process.env.LOG_LEVEL || 'info',
  capabilities
};

module.exports = webdriverOptions;

