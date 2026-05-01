import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:5173';

test.describe('Authentication Flow', () => {
  test('login page renders correctly', async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await expect(page.getByRole('heading', { name: /fittrack/i })).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
  });

  test('shows validation errors on empty submit', async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page.getByText(/valid email/i)).toBeVisible();
  });

  test('register link navigates to register page', async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.getByRole('link', { name: /sign up/i }).click();
    await expect(page).toHaveURL(`${BASE}/register`);
    await expect(page.getByRole('heading', { name: /create account/i })).toBeVisible();
  });

  test('unauthenticated user is redirected from dashboard to login', async ({ page }) => {
    await page.goto(`${BASE}/dashboard`);
    await expect(page).toHaveURL(/login/);
  });
});

test.describe('Register Page', () => {
  test('shows password strength hint', async ({ page }) => {
    await page.goto(`${BASE}/register`);
    await expect(page.getByText(/uppercase/i)).toBeVisible();
  });

  test('validates email format', async ({ page }) => {
    await page.goto(`${BASE}/register`);
    await page.getByLabel(/email/i).fill('not-an-email');
    await page.getByRole('button', { name: /create account/i }).click();
    await expect(page.getByText(/valid email/i)).toBeVisible();
  });
});
