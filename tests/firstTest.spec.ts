import { test, expect } from '@playwright/test';

// Test data
const VALID_USERNAME = 'student';
const VALID_PASSWORD = 'Password123';
const LOGIN_URL = 'https://practicetestautomation.com/practice-test-login/';

test.describe('Login Page Tests', () => {
  
  // Positive Test Case 1: Successful login with valid credentials
  test('TC01 - Should login successfully with valid credentials', async ({ page }) => {
    // Navigate to login page
    await page.goto(LOGIN_URL);
    
    // Enter username
    await page.fill('#username', VALID_USERNAME);
    
    // Enter password
    await page.fill('#password', VALID_PASSWORD);
    
    // Click submit button
    await page.click('#submit');
    
    // Verify success message appears
    await expect(page.locator('.post-title')).toContainText('Logged In Successfully');
    
    // Verify we're on the success page
    await expect(page).toHaveURL(/.*logged-in-successfully/);
  });

  // Positive Test Case 2: Verify logout button appears after successful login
  test('TC02 - Should display logout button after successful login', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.fill('#username', VALID_USERNAME);
    await page.fill('#password', VALID_PASSWORD);
    await page.click('#submit');
    
    // Verify logout button is visible
    await expect(page.locator('.wp-block-button__link')).toBeVisible();
  });

  // Negative Test Case 3: Login with invalid username
  test('TC03 - Should show error with invalid username', async ({ page }) => {
    await page.goto(LOGIN_URL);
    
    // Enter invalid username
    await page.fill('#username', 'invalidUser');
    await page.fill('#password', VALID_PASSWORD);
    await page.click('#submit');
    
    // Verify error message appears
    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toContainText('Your username is invalid');
  });

  // Negative Test Case 4: Login with invalid password
  test('TC04 - Should show error with invalid password', async ({ page }) => {
    await page.goto(LOGIN_URL);
    
    await page.fill('#username', VALID_USERNAME);
    // Enter invalid password
    await page.fill('#password', 'wrongPassword');
    await page.click('#submit');
    
    // Verify error message appears
    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toContainText('Your password is invalid');
  });

  // Negative Test Case 5: Login with empty username
  test('TC05 - Should show error with empty username', async ({ page }) => {
    await page.goto(LOGIN_URL);
    
    // Leave username empty
    await page.fill('#username', '');
    await page.fill('#password', VALID_PASSWORD);
    await page.click('#submit');
    
    // Verify error message appears
    await expect(page.locator('#error')).toBeVisible();
  });

  // Negative Test Case 6: Login with empty password
  test('TC06 - Should show error with empty password', async ({ page }) => {
    await page.goto(LOGIN_URL);
    
    await page.fill('#username', VALID_USERNAME);
    // Leave password empty
    await page.fill('#password', '');
    await page.click('#submit');
    
    // Verify error message appears
    await expect(page.locator('#error')).toBeVisible();
  });

});