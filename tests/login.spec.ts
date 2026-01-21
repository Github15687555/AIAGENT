import { test, expect } from '@playwright/test';

test.describe('Automation Exercise Website Tests - Single Session', () => {
  
  test('Complete Test Flow - All Steps in One Session', async ({ page }) => {
    // Step 1: Navigate to homepage and verify
    await page.goto('https://automationexercise.com/', { waitUntil: 'domcontentloaded' });
    expect(page.url()).toContain('automationexercise.com');
    console.log('✓ Step 1: Homepage loaded successfully');
    
    // Wait before next step
    await page.waitForTimeout(3000);
    console.log('⏳ Waiting 3 seconds before Step 2...');
    
    // Step 2: Navigate to Test Cases page
    const testCasesBtn = page.locator('a:has-text("Test Cases")').first();
    await testCasesBtn.waitFor({ state: 'visible', timeout: 5000 });
    await testCasesBtn.click();
    await page.waitForLoadState('domcontentloaded');
    console.log('✓ Step 2: Test Cases page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(3000);
    console.log('⏳ Waiting 3 seconds before Step 3...');
    
    // Step 3: Navigate back to home and then to Products page
    let homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click();
    await page.waitForLoadState('domcontentloaded');
    console.log('✓ Returned to homepage');
    
    const productsBtn = page.locator('a:has-text("Products")').first();
    await productsBtn.waitFor({ state: 'visible', timeout: 5000 });
    await productsBtn.click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('products');
    console.log('✓ Step 3: Products page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(3000);
    console.log('⏳ Waiting 3 seconds before Step 4...');
    
    // Step 4: Navigate back to home and then to Contact Us page
    homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click();
    await page.waitForLoadState('domcontentloaded');
    
    const contactBtn = page.locator('a:has-text("Contact us")').first();
    await contactBtn.waitFor({ state: 'visible', timeout: 5000 });
    await contactBtn.click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('contact_us');
    console.log('✓ Step 4: Contact Us page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(3000);
    console.log('⏳ Waiting 3 seconds before Step 5...');
    
    // Step 5: Navigate back to home and then to Login page
    homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click();
    await page.waitForLoadState('domcontentloaded');
    
    const loginBtn = page.locator('a:has-text("Login")').first();
    await loginBtn.waitFor({ state: 'visible', timeout: 5000 });
    await loginBtn.click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('login');
    console.log('✓ Step 5: Login page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(3000);
    console.log('⏳ Waiting 3 seconds before Step 6...');
    
    // Step 6: Navigate back to home and verify page title
    homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click();
    await page.waitForLoadState('domcontentloaded');
    
    const title = await page.title();
    expect(title).toBeTruthy();
    console.log('✓ Step 6: Page title verified:', title);
    
    console.log('✓✓✓ All steps completed successfully in single browser session! ✓✓✓');
  });
});