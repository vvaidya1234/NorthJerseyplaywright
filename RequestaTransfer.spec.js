import { test, expect } from '@playwright/test';

test('RequestTransfer', async ({ page }) => {
  await page.goto('https://northjerseyaquatics.com/request-a-transfer/');
  await page.getByRole('textbox', { name: 'Swimmer’s name *' }).click();
  await page.getByRole('textbox', { name: 'Swimmer’s name *' }).fill('vv');
  await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).click();
  await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).click();
  await page.getByRole('textbox', { name: 'Parent/Guardian Name *' }).fill('ss');
  await page.getByRole('textbox', { name: 'Parent\'s Email *' }).click();
  await page.getByRole('textbox', { name: 'Parent\'s Email *' }).fill('vvaidya@tiuconsulting.com');
  await page.getByRole('textbox', { name: 'Parent\'s Email *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Parent\'s Phone *' }).fill('2021252320');
  await page.getByRole('textbox', { name: 'Parent\'s Phone *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Current class details *' }).fill('1st');
  await page.getByRole('textbox', { name: 'Current class details *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Current class location *' }).fill('hudson');
  await page.getByRole('textbox', { name: 'Current class location *' }).press('Tab');
  await page.getByRole('textbox', { name: 'What day/time/location do you' }).fill('5');
  await page.getByRole('textbox', { name: 'What day/time/location do you' }).press('Tab');
  await page.getByRole('textbox', { name: 'Why do you want to transfer? *' }).fill('na');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.locator('.elementor-element.elementor-element-232f8694').click();
});