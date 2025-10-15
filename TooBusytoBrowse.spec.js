import { test, expect } from '@playwright/test';

  // In your test file
const { newTest} = require('./fixtures/loggedInFixture');

test('TooBusyToBrowse', async ({ page }) => {
  await page.goto('https://northjerseyaquatics.com/request-a-swap/');
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).fill('vr');
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('va');
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Email *' }).fill('vvaidya@tiuconsultin.com');
  await page.getByRole('textbox', { name: 'Email *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Phone *' }).fill('2122112121');
  await page.getByRole('textbox', { name: 'Phone *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Child Name(s) and Ages *' }).fill('1');
  await page.getByRole('textbox', { name: 'Child Name(s) and Ages *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Previous Experience and' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Previous Experience and' }).fill('NA');
  await page.getByLabel('', { exact: true }).locator('div').filter({ hasText: 'First Name * Last Name *' }).nth(3).click();
  await page.getByRole('textbox', { name: 'previous experience *' }).click();
  await page.getByRole('textbox', { name: 'previous experience *' }).fill('NA');
  await page.getByRole('textbox', { name: 'previous experience *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'GOALS: *' }).click();
  await page.getByRole('textbox', { name: 'GOALS: *' }).fill('na ');
  await page.getByText('Outdoor - Montclair - Essex').click();
  await page.getByRole('textbox', { name: 'What days of the week are you' }).click();
  await page.getByRole('textbox', { name: 'What days of the week are you' }).fill('ba');
  await page.getByRole('textbox', { name: 'What is the earliest and' }).click();
  await page.getByRole('textbox', { name: 'Anything else *' }).click();
  await page.getByRole('textbox', { name: 'Anything else *' }).fill('na');
  await page.getByRole('textbox', { name: 'What is the earliest and' }).click();
  await page.getByRole('textbox', { name: 'What is the earliest and' }).fill('na');
});