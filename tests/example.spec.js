// @ts-check
import { test, expect } from '@playwright/test';

test('Validar Titulo', async ({ page }) => {
  await page.goto('http://127.0.0.1:8080/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/eLEARNING/);
});

test('Valida link', async ({ page }) => {
  await page.goto('http://127.0.0.1:8080/');

  await page.getByRole('button', { name: 'SignUp' }).click();
await page.getByRole('textbox', { name: 'Your email', exact: true }).click();
await page.getByRole('textbox', { name: 'Your email', exact: true }).fill('EMAIL@.COM.MX');
await page.getByRole('button', { name: 'SignUp' }).click();

});
