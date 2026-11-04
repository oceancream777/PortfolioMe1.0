import { test, expect } from "@playwright/test";
test("original radio starts with the ride and offers independent playback and mute", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const Original = window.AudioContext;
    (window as any).AudioContext = class extends Original {
      constructor(...args: any[]) {
        super(...args);
        (window as any).__radioContext = this;
      }
    };
  });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Play music", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Book the ride", exact: true })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  await expect(
    page.getByRole("button", { name: "Pause music", exact: true }),
  ).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => (window as any).__radioContext?.state))
    .toBe("running");
  await page.getByRole("button", { name: "Mute sound", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => (window as any).__radioContext?.state))
    .toBe("suspended");
  await page
    .getByRole("button", { name: "Enable original music", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => (window as any).__radioContext?.state))
    .toBe("running");
  await page.getByRole("button", { name: "Pause music", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => (window as any).__radioContext?.state))
    .toBe("suspended");
  await page.getByRole("button", { name: "Play music", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => (window as any).__radioContext?.state))
    .toBe("running");
});
