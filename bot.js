// Honeygain Daily Lucky Pot claimer (works without API key)
// Uses Puppeteer to simulate a real browser in GitHub Actions

const puppeteer = require('puppeteer');

async function claimHoneygain() {
  const email = process.env.HONEYGAIN_EMAIL;
  const password = process.env.HONEYGAIN_PASSWORD;
  
  if (!email || !password) {
    console.log("Missing Honeygain credentials – add them as GitHub Secrets");
    return;
  }

  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  try {
    await page.goto('https://dashboard.honeygain.com/login');
    await page.type('#email', email);
    await page.type('#password', password);
    await page.click('button[type="submit"]');
    await page.waitForNavigation();
    
    // Click on Lucky Pot button if available
    await page.waitForSelector('.lucky-pot-button', { timeout: 10000 });
    await page.click('.lucky-pot-button');
    console.log("Lucky Pot claimed!");
  } catch (err) {
    console.log("Claim failed – maybe already claimed today:", err.message);
  }
  
  await browser.close();
}

claimHoneygain();
