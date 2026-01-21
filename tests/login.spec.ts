import { test, expect } from '@playwright/test';
import { closeAdIfPresent } from './utils';

test.describe('Automation Exercise Website Tests - Extended Single Session', () => {
  
  test('Complete Test Flow - All Steps in One Session with Extended Tests', async ({ page }) => {
    // Step 1: Navigate to homepage and verify
    await page.goto('https://automationexercise.com/', { waitUntil: 'domcontentloaded' });
    expect(page.url()).toContain('automationexercise.com');
    console.log('✓ Step 1: Homepage loaded successfully');
    await closeAdIfPresent(page);
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 2...');
    
    // Step 2: Verify page heading exists
    const heading = page.locator('h1, h2').first();
    await heading.waitFor({ state: 'visible', timeout: 5000 });
    console.log('✓ Step 2: Page heading verified');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 3...');
    
    // Step 3: Navigate to Test Cases page
    const testCasesBtn = page.locator('a:has-text("Test Cases")').first();
    await testCasesBtn.waitFor({ state: 'visible', timeout: 5000 });
    await testCasesBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    console.log('✓ Step 3: Test Cases page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 4...');
    
    // Step 4: Verify we're on Test Cases page and count visible links
    expect(page.url()).toContain('test_cases');
    const linksCount = await page.locator('a').count();
    await closeAdIfPresent(page);
    console.log(`✓ Step 4: Test Cases page verified - Found ${linksCount} links`);
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 5...');
    
    // Step 5: Navigate back to Home
    let homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    expect(page.url()).toContain('automationexercise.com');
    console.log('✓ Step 5: Successfully returned to homepage');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 6...');
    
    // Step 6: Navigate to Products page
    const productsBtn = page.locator('a:has-text("Products")').first();
    await productsBtn.waitFor({ state: 'visible', timeout: 5000 });
    const productsUrl = await productsBtn.getAttribute('href');
    await page.goto(`https://automationexercise.com${productsUrl}`, { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    expect(page.url()).toContain('products');
    console.log('✓ Step 6: Products page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 7...');
    
    // Step 7: Count product items on Products page
    const productItems = await page.locator('.productinfo, .product').count();
    console.log(`✓ Step 7: Products page verified - Found ${productItems} product items`);
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 8...');
    
    // Step 8: Navigate back to Home from Products
    homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    console.log('✓ Step 8: Returned to homepage from Products');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 9...');
    
    // Step 9: Navigate to Contact Us page
    const contactBtn = page.locator('a:has-text("Contact us")').first();
    await contactBtn.waitFor({ state: 'visible', timeout: 5000 });
    await contactBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    expect(page.url()).toContain('contact_us');
    console.log('✓ Step 9: Contact Us page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 10...');
    
    // Step 10: Verify Contact Us form elements exist
    const contactForm = page.locator('form, input[type="text"], input[type="email"]').first();
    await contactForm.waitFor({ state: 'visible', timeout: 5000 });
    const formInputs = await page.locator('input').count();
    await closeAdIfPresent(page);
    console.log(`✓ Step 10: Contact Us form verified - Found ${formInputs} input fields`);
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 11...');
    
    // Step 11: Navigate back to Home from Contact Us
    homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    console.log('✓ Step 11: Returned to homepage from Contact Us');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 12...');
    
    // Step 12: Navigate to Login page
    const loginBtn = page.locator('a:has-text("Login")').first();
    await loginBtn.waitFor({ state: 'visible', timeout: 5000 });
    await loginBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    expect(page.url()).toContain('login');
    console.log('✓ Step 12: Login page opened successfully');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 13...');
    
    // Step 13: Verify Login form elements
    const emailInput = page.locator('input[type="email"], input[name="email"]').first();
    await emailInput.waitFor({ state: 'visible', timeout: 5000 });
    const loginInputs = await page.locator('input, button').count();
    await closeAdIfPresent(page);
    console.log(`✓ Step 13: Login form verified - Found ${loginInputs} form elements`);
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 14...');
    
    // Step 14: Navigate back to Home from Login
    homeBtn = page.locator('a:has-text("Home")').first();
    await homeBtn.waitFor({ state: 'visible', timeout: 5000 });
    await homeBtn.click({ force: true });
    await page.waitForLoadState('domcontentloaded');
    await closeAdIfPresent(page);
    console.log('✓ Step 14: Returned to homepage from Login');
    
    // Wait before next step
    await page.waitForTimeout(2000);
    console.log('⏳ Waiting 2 seconds before Step 15...');
    
    // Step 15: Verify page title and URL one final time
    const title = await page.title();
    const finalUrl = page.url();
    expect(title).toBeTruthy();
    expect(finalUrl).toContain('automationexercise.com');
    console.log(`✓ Step 15: Final verification - Title: "${title}", URL: ${finalUrl}`);
    
    // Wait before completion
    await page.waitForTimeout(2000);
    
    // Step 16: Count total navigation buttons
    const navButtons = await page.locator('a[href*="/"], button').count();
    console.log(`✓ Step 16: Total navigation elements found: ${navButtons}`);
    
    console.log('\n✓✓✓ All 16 steps completed successfully in single browser session! ✓✓✓\n');
    console.log('Summary:');
    console.log(`  - Total Links on Test Cases: ${linksCount}`);
    console.log(`  - Total Product Items: ${productItems}`);
    console.log(`  - Contact Form Inputs: ${formInputs}`);
    console.log(`  - Login Form Elements: ${loginInputs}`);
    console.log(`  - Navigation Elements: ${navButtons}`);
  });
});
