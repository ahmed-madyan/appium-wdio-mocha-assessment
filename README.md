# Appium WebDriverIO Test Framework

A simple and clean test automation framework for Android mobile apps using Appium, WebDriverIO, and Mocha.

## Project Structure

```
appium-wdio-mocha-js/
├── apps/                          # Android APK files
├── config/                        # Configuration files
│   ├── capabilities.js           # Appium capabilities
│   └── webdriverOptions.js        # WebDriver connection options
├── pages/                         # Page Object Model
│   ├── BasePage.js               # Base page class
│   ├── LoginPage.js              # Login page
│   ├── ProductsPage.js           # Products page
│   └── CartPage.js               # Cart page
├── tests/                         # Test files
│   ├── login.test.js             # Login tests
│   └── cart.test.js              # Cart functionality tests
└── utils/                         # Utility functions
    └── driver.js                 # Driver initialization
```

## Prerequisites

Before running the tests, make sure you have:

- **Node.js** (v18 or higher)
- **Appium Server** installed and running
- **Android SDK** installed
- **Android Emulator** or physical device connected

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Make sure Appium is installed globally:
   ```bash
   npm install -g appium
   appium driver install uiautomator2
   ```

4. Start Appium server:
   ```bash
   appium
   ```

## Configuration

### Appium Server

By default, the tests connect to Appium on `localhost:4723`. You can change this using environment variables:

```bash
export APPIUM_HOST=localhost
export APPIUM_PORT=4723
```

### Device Configuration

Edit `config/capabilities.js` to change device settings:

- Device name
- Platform version
- App path
- Other capabilities

## Running Tests

Run all tests:
```bash
npm test
```

Run specific test file:
```bash
npm test -- tests/login.test.js
npm test -- tests/cart.test.js
```

Watch mode (auto-rerun on changes):
```bash
npm run test:watch
```

## Test Structure

Tests are organized by business functionality:

- **Login Tests** (`login.test.js`): User selection and login flow
- **Cart Tests** (`cart.test.js`): Cart operations (add, remove, navigate)

## Page Object Model

The framework uses Page Object Model (POM) pattern:

- Each screen has its own page class
- Page classes contain element selectors and methods
- Tests use page objects instead of direct driver calls

## Troubleshooting

**Appium connection issues:**
- Make sure Appium server is running
- Check if the port (4723) is available
- Verify device/emulator is connected

**Test failures:**
- Ensure the APK file exists in `apps/` directory
- Check device/emulator is ready
- Verify Appium server logs for errors


