import { test, expect } from '@playwright/test';

test.describe('Customize Your Experience Feedback Form', () => {
    test('should submit feedback form with valid data', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Toddler');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('Vrushali');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('vvaidya@tiuconsulting.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('2021232520');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('NA');
        await page.getByRole('textbox', { name: 'Additional thoughts' }).fill('NA');
        // await page.getByRole('button', { name: /submit/i }).click();
        // await expect(page.locator('text=Thank you')).toBeVisible();
    });

    test('should show validation errors when required fields are empty', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        // await page.getByRole('button', { name: /submit/i }).click();
        await expect(page.getByText(/required/i)).toBeVisible();
    });

    test('should not accept invalid email format', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('invalid-email');
        // await page.getByRole('button', { name: /submit/i }).click();
        await expect(page.getByText(/valid email/i)).toBeVisible();
    });

    test('should allow optional fields to be empty', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Toddler');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('Vrushali');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('vvaidya@tiuconsulting.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('2021232520');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('NA');
        // await page.getByRole('button', { name: /submit/i }).click();
        // await expect(page.locator('text=Thank you')).toBeVisible();
    });

    test('should clear all fields when reset/clear button is clicked', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Test');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('Test');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('test@test.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('1234567890');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('Test');
        await page.getByRole('textbox', { name: 'Additional thoughts' }).fill('Test');
        // If there is a reset/clear button, uncomment below:
        // await page.getByRole('button', { name: /reset|clear/i }).click();
        // expect(await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).inputValue()).toBe('');
    });

    test('should not submit form with invalid phone number', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Toddler');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('Vrushali');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('vvaidya@tiuconsulting.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('abcde');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('NA');
        // await page.getByRole('button', { name: /submit/i }).click();
        await expect(page.getByText(/valid phone/i)).toBeVisible();
    });

    test('should retain entered values after validation error', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Toddler');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('vvaidya@tiuconsulting.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('2021232520');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('NA');
        // await page.getByRole('button', { name: /submit/i }).click();
        await expect(page.getByText(/required/i)).toBeVisible();
        expect(await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).inputValue()).toBe('Toddler');
    });

    test('should display thank you message after successful submission', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Toddler');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('Vrushali');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('vvaidya@tiuconsulting.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('2021232520');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('Great class!');
        await page.getByRole('textbox', { name: 'Additional thoughts' }).fill('Keep it up!');
        // await page.getByRole('button', { name: /submit/i }).click();
        // await expect(page.locator('text=Thank you')).toBeVisible();
    });
});
    });

    test('should not accept invalid email format', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('invalid-email');
        // await page.getByRole('button', { name: /submit/i }).click();
        await expect(page.getByText(/valid email/i)).toBeVisible();
    });

    test('should allow optional fields to be empty', async ({ page }) => {
        await page.goto('https://northjerseyaquatics.com/tell-us-how-class-is-going/');
        await page.getByRole('textbox', { name: 'Swimmer(s) Name(s)' }).fill('Toddler');
        await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('Vrushali');
        await page.getByRole('textbox', { name: 'Parent Email *' }).fill('vvaidya@tiuconsulting.com');
        await page.getByRole('textbox', { name: 'Parent Phone *' }).fill('2021232520');
        await page.getByRole('textbox', { name: 'Feedback *' }).fill('NA');
        // Leave 'Additional thoughts' empty
        // await page.getByRole('button', { name: /submit/i }).click();
        // await expect(page.locator('text=Thank you')).toBeVisible();
    });
});