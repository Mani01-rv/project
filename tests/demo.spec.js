import {test} from '@playwright/test'

test ('login',async({page}) =>{
    await page.goto("https://www.flipkart.com/")

    let pagetitle1 = await page.title();
    console.log(pagetitle1);
    
    let pageurl1 = await page.url();
    console.log(pageurl1);

    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(3000);
    await page.screenshot({path : 'screenshot/image.png'});
    await page.goto("https://www.myntra.com/")
    
    await page.goBack();
    await page.goBack();

    await page.goForward();
    await page.goForward();
    await page.reload();
    let pagetitle = await page.title();
    console.log(pagetitle);

    let pageurl = await page.url();
    console.log(pageurl);
})