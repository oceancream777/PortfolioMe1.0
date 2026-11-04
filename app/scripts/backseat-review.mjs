import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH,
});
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 1000 },
    });
    await page.goto(process.env.TEST_URL || "http://127.0.0.1:3001");
    await page
      .getByRole("button", { name: "Book the ride", exact: true })
      .click();
    await page.getByRole("button", { name: "Skip to pickup" }).click();
    await page.getByLabel("Reply using Wispr Flow").fill("English");
    await page.getByRole("button", { name: "Hop in" }).click();
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `artifacts/backseat-${width}.png` });
    await page.close();
  }
} finally {
  await browser.close();
}
