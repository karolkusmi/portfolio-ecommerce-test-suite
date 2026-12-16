import {Then, When} from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { page } from './hooks';

When('I click on proceed to checkout', async function() {
    await page.getByText('Proceed To Checkout').click();
})

When('I click on place order', async function() {
    await page.getByRole('link', {name: 'Place Order'}).click();
})

When('I fill in the payment details', async function() {
    await page.locator('[data-qa= "name-on-card"]').fill('John Doe');
    await page.locator('[data-qa= "card-number"]').fill('1234 5678 9012 3456');
    await page.locator('[data-qa= "cvc"]').fill('123');
    await page.locator('[data-qa= "expiry-month"]').fill('12');
    await page.locator('[data-qa= "expiry-year"]').fill('2025');
})

When('I click on pay and confirm order', async function() {
    await page.getByRole('button', {name: 'Pay and Confirm Order'}).click();
})

Then('I should see the order confirmation', async function() {
    await expect(page.getByText('ORDER PLACED!')).toBeVisible();
})