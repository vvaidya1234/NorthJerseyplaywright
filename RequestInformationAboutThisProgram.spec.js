import { test, expect } from '@playwright/test';

test('RequestInfo', async ({ page }) => {
  await page.goto('https://northjerseyaquatics.com/competitive-swim/');
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name *' }).fill('V');
  await page.getByRole('textbox', { name: 'First Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Vrusha');
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  await page.getByRole('textbox', { name: 'Last Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('V');
  await page.getByRole('textbox', { name: 'Last Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('Vai');
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Email *' }).fill('vvaidya@tiuconsulting.com');
  await page.getByRole('textbox', { name: 'Email *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Phone *' }).fill('20212325');
  await page.locator('#nf-field-815').click();
  //await page.locator('#nf-field-815').click().fill('1');
  await page.fill('#nf-field-815', '1');
  await page.press('#nf-field-815', 'Enter');

  await page.waitForTimeout(5000);
  await page.fill('#nf-field-805', 'Sankesh 5');
  //await page.locator('#nf-field-805').fill('Sankesh 5');
   await page.fill('#nf-field-823', 'NA');
  //await page.locator('#nf-field-823').click().fill('NA');
  //await page.getByRole('textbox', { name: '1st Child Name and Age' }).fill('1');
  //await page.locator('#nf-field-824').click().fill('NA');
  await page.fill('#nf-field-824', 'NA');
  await page.waitForTimeout(10000);
  //await page.fill('#nf-field-832-4').click();
  await page.check('#nf-field-832-4');

  await page.waitForTimeout(10000);
  await page.fill('#nf-field-810', 'NA');
  /*
  await page.getByText('Senior / High School (ages 12').click();
  await page.getByRole('textbox', { name: 'Anything else *' }).click();
  await page.getByRole('textbox', { name: 'Anything else *' }).fill('na');
  await page.getByLabel('', { exact: true }).locator('div').filter({ hasText: 'First Name * Last Name *' }).nth(3).click();
  */
});
