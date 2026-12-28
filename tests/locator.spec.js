import {test} from '@playwright/test'

test ('login page', async ({page}) =>{
await page.goto("https://demoqa.com/automation-practice-form");
await page.waitForTimeout(3000);
await page.locator('//input[@id="firstName"]').fill('mani');
await page.locator('//input[@id="lastName"]').fill('kandan');
await page.locator('//input[@id="userEmail"]').fill('manikandan001@gmail.com');
await page.locator('//input[@id="gender-radio-1"]').click();
await page.locator('//input[@placeholder="Mobile Number"]').fill('9500186494');
await page.locator('//textarea[@placeholder="Current Address"]').fill('56a/73 mathiagalan street velachery chennai 600042')
await page.locator('//button[@id="submit"]').click();
await page.screenshot({path: 'screenshot/form.png'});
await page.waitForTimeout(3000);
});