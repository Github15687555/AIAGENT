# Playwright Automation Tests

Automation tests for Automation Exercise website using Playwright.

## Installation

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (with browser visible)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI
```bash
npm run test:ui
```

### View HTML Report
```bash
npm run report
```

## Test Description

The test suite includes a comprehensive test flow that:

1. Navigates to the homepage and verifies it loads
2. Clicks on Test Cases and verifies navigation
3. Navigates to Products page
4. Navigates to Contact Us page
5. Navigates to Login page
6. Verifies page title

All tests run in a single browser session with 3-second waits between each step.

## Configuration

- **Browser**: Chromium
- **Workers**: 1 (sequential execution)
- **Test Timeout**: 180 seconds
- **Navigation Timeout**: 60 seconds
