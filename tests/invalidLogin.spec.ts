import { test, expect } from '@playwright/test';

test('invalid login is rejected and shows an error message', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com/auth/login');
    
    await page.getByRole('heading', { name: 'Login' }).click();
    
    await page.getByRole('textbox', { name: 'Email address *' }).fill('wrong@email.com');

    await page.getByRole('textbox', { name: 'Password *' }).fill('wert5');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Invalid email or password')).toBeVisible();

});