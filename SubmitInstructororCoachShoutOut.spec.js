import { test, expect } from '@playwright/test';

test('SubmitInstructor', async ({ page }) => {
  await page.goto('https://northjerseyaquatics.com/instructor/');
  await page.getByRole('textbox', { name: 'Swimmer Name *' }).click();
  await page.getByRole('textbox', { name: 'Swimmer Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Swimmer Name *' }).fill('VV');
  await page.getByRole('textbox', { name: 'Swimmer Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Swimmer Name *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Parent/guardian name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Parent/guardian name *' }).fill('V');
  await page.getByRole('textbox', { name: 'Parent/guardian name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Parent/guardian name *' }).fill('Vrushali');
  await page.getByRole('textbox', { name: 'Parent/guardian name *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Parent Email *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Parent Email *' }).fill('VVAIDYA@TIUCONSULTING.COM');
  await page.getByRole('textbox', { name: 'Parent Email *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Instructor(s)/Coach Name(s) *' }).fill('NA');
  await page.getByRole('textbox', { name: 'Message to your individual' }).click();
  await page.getByRole('textbox', { name: 'Message to your individual' }).fill('NA');
  await page.getByRole('textbox', { name: 'Any program feedback?' }).click();
  await page.getByRole('textbox', { name: 'Any program feedback?' }).fill('NA');
});