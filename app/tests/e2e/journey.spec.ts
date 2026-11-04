import { test, expect } from "@playwright/test";
test("immersive gate, booking and autonomous passenger motion", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Welcome to D’aM City." }),
  ).toBeVisible();
  await page.waitForTimeout(1500);
  await page.screenshot({
    path: `artifacts/gate-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page
    .getByRole("button", { name: "Book the ride", exact: true })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  await expect(page.locator(".speedometer strong")).not.toHaveText("00", {
    timeout: 15000,
  });
  await expect(page.locator(".moment-popup")).toBeVisible({ timeout: 25000 });
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("इधर रुक जा भैया");
  await expect(page.locator(".moment-popup")).toHaveClass(/stopped/);
  await page.waitForTimeout(1500);
  await page.screenshot({
    path: `artifacts/memory-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: "Explore the evidence" }).click();
  await expect(
    page.getByRole("dialog").getByRole("heading", { name: "Finding my voice" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("चलो भैया");
  await page.getByRole("button", { name: "Send command" }).click();
  await expect(page.locator(".journey-chip")).toContainText(
    "Buildathon Street",
  );
  expect(errors).toEqual([]);
  expect(
    await page.getByRole("button", { name: "Accelerate", exact: true }).count(),
  ).toBe(0);
});
test("all memories and press conference in reduced motion, no forced dwell", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Book the ride", exact: true })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  for (let i = 0; i < 15; i++) {
    await expect(page.locator(".moment-popup")).toBeVisible();
    await page
      .getByRole("button", {
        name: "Stop here Stay with this memory",
      })
      .click();
    await expect(
      page.getByRole("button", { name: "Explore the evidence" }),
    ).toBeVisible();
    await page.waitForTimeout(700);
    await page
      .getByRole("button", { name: "Continue Continue the journey" })
      .click();
  }
  await expect(
    page.getByRole("heading", { name: "Good questions. Grounded answers." }),
  ).toBeVisible();
  await page.getByLabel("Your question").fill("What is your passport number?");
  await page.getByRole("button", { name: "Ask question", exact: true }).click();
  await expect(
    page.getByText("I don’t have a confident sourced answer to that."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open email draft" }),
  ).toHaveCount(0);
  await page.screenshot({
    path: `artifacts/press-${test.info().project.name}.png`,
  });
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByText("₹0.00")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save your postcard" }).click();
  expect((await download).suggestedFilename()).toBe("dam-city-postcard.png");
});
test("source variants, keyboard dialog and media failure", async ({ page }) => {
  await page.route("**/assets/*.webp", (r) => r.abort());
  await page.goto("/#story/japan");
  await expect(
    page.getByRole("dialog").getByText(/2024 \/ 2025/),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Product resume", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Consulting resume", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Actual work", exact: true }).click();
  await page.getByRole("textbox", { name: "Search work" }).fill("RecovPilot");
  await page.locator(".work-card").click();
  await expect(
    page.getByRole("heading", { name: "Recover value. Not just payments." }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
test("static portfolio and PDF sources work with JavaScript disabled", async ({
  browser,
}) => {
  const baseURL = process.env.TEST_URL || "http://127.0.0.1:3000";
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await ctx.newPage();
  await page.goto("/work.html");
  const urls = await page
    .locator("main h2 a")
    .evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href));
  expect(urls.length).toBe(15);
  for (const u of urls) {
    expect((await page.request.get(u)).status()).toBe(200);
  }
  for (const name of ["product", "hybrid", "consulting"])
    expect(
      (
        await page.request.get(`${baseURL}/evidence/${name}-resume.pdf`)
      ).status(),
    ).toBe(200);
  await ctx.close();
});

test("saved visit restores a chapter outside the legacy grouped route", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "dam-city-progress-v2",
      JSON.stringify({ index: 0, stopId: "dubai", visited: ["dubai"] }),
    ),
  );
  await page.reload();
  await page
    .getByRole("button", { name: "Resume your previous visit" })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  await expect(page.locator(".journey-chip")).toContainText("DIFC Dubai");
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("japan chalo");
  await page.getByRole("button", { name: "Send command" }).click();
  await expect(page.locator(".journey-chip")).toContainText("DIFC Dubai");
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("Chalo bhaiya");
  await page.getByRole("button", { name: "Send command" }).click();
  await expect(page.locator(".journey-chip")).toContainText(
    "Global Convention",
  );
});

test("Aryan asks for the preferred language and a Hindi voice-text reply starts the ride", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Book the ride", exact: true })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await expect(
    page.getByRole("region", { name: "Aryan asks your language preference" }),
  ).toBeVisible();
  await expect(page.getByLabel("Reply using Wispr Flow")).toBeFocused();
  await expect(page.getByRole("button", { name: "Hop in" })).toBeDisabled();
  await page.screenshot({
    path: `artifacts/language-${test.info().project.name}.png`,
  });
  await page.getByLabel("Reply using Wispr Flow").fill("maybe later");
  await page.getByRole("button", { name: "Confirm language" }).click();
  await expect(page.getByRole("button", { name: "Hop in" })).toBeDisabled();
  await page.getByLabel("Reply using Wispr Flow").fill("हिंदी");
  await expect(page.locator(".journey-chip")).toContainText("Campus Boulevard");
  await expect(
    page.getByRole("textbox", { name: "Command the driver" }),
  ).toBeFocused();
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("रुको भैया");
  await expect(page.locator(".moment-popup")).toHaveClass(/stopped/);
  await expect(page.locator(".driver-caption")).toContainText("शुरुआत माइक");
  await page.getByRole("button", { name: "Wispr Flow and voice help" }).click();
  await expect(page.getByLabel("Dictation language")).toHaveValue("hi-IN");
});

test("Wispr diary notes save locally, close by voice text, and export at farewell", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Book the ride", exact: true })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("Open diary");
  const diary = page.getByLabel("Campus Boulevard · Your thoughts");
  await expect(diary).toBeFocused();
  await diary.fill(
    "I liked the connection between hosting and product communication.",
  );
  await page.screenshot({
    path: `artifacts/diary-${test.info().project.name}.png`,
  });
  await diary.fill(
    "I liked the connection between hosting and product communication. Close diary",
  );
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("dam-city-diary-v1") || "[]"),
  );
  expect(stored[0].text).toBe(
    "I liked the connection between hosting and product communication.",
  );
  await page.evaluate(() =>
    localStorage.setItem(
      "dam-city-progress-v2",
      JSON.stringify({ index: 0, stopId: "finale", visited: [] }),
    ),
  );
  await page.reload();
  await page
    .getByRole("button", { name: "Resume your previous visit" })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  await expect(page.getByText("Take your memories with you.")).toBeVisible();
  await page
    .getByLabel("Your email address", { exact: true })
    .fill("visitor@example.com");
  await page.getByLabel("Send my notes and email address").check();
  await expect(
    page.getByRole("link", { name: "Open diary email draft" }),
  ).toHaveAttribute("href", /mailto:visitor%40example.com/);
  const download = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download my complete diary" })
    .click();
  expect((await download).suggestedFilename()).toBe("my-dam-city-diary.txt");
  await page.screenshot({
    path: `artifacts/diary-delivery-${test.info().project.name}.png`,
  });
});

test("the moving ride keeps the diary open across a memory boundary", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Book the ride", exact: true })
    .click();
  await page.getByRole("button", { name: "Skip to pickup" }).click();
  await page.getByLabel("Reply using Wispr Flow").fill("English");
  await page.getByRole("button", { name: "Hop in" }).click();
  await expect(page.locator(".moment-popup")).toBeVisible({ timeout: 20000 });
  await page
    .getByRole("textbox", { name: "Command the driver" })
    .fill("Open diary");
  const notes = page.getByLabel("Campus Boulevard · Your thoughts");
  await expect(notes).toBeFocused();
  await notes.fill("The city keeps moving while I write.");
  await expect(page.locator(".journey-chip")).toContainText(
    "Buildathon Street",
    { timeout: 10000 },
  );
  await expect(notes).toBeFocused();
  await expect(notes).toHaveValue("The city keeps moving while I write.");
  await notes.fill("The city keeps moving while I write. Close diary");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
