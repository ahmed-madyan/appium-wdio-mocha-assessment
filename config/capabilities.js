const path = require('path');

const capabilities = {
  platformName: process.env.PLATFORM_NAME || 'Android',
  'appium:deviceName': process.env.DEVICE_NAME || 'Medium Phone API 36.1',
  'appium:platformVersion': process.env.PLATFORM_VERSION || '16.0',
  'appium:orientation': process.env.ORIENTATION || 'PORTRAIT',
  'appium:automationName': process.env.AUTOMATION_NAME || 'UiAutomator2',
  'appium:app': process.env.APP_PATH || path.resolve(__dirname, '..', 'apps', 'AndroidSauceLabsMobileSample.apk'),
  'appium:newCommandTimeout': parseInt(process.env.NEW_COMMAND_TIMEOUT, 10) || 240,
  'appium:appWaitActivity': process.env.APP_WAIT_ACTIVITY || '*',
  'appium:appWaitDuration': parseInt(process.env.APP_WAIT_DURATION, 10) || 30000
};

module.exports = capabilities;

