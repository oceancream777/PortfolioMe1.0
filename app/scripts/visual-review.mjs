import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {}),
});
const origin = process.env.TEST_URL || "http://127.0.0.1:3000";
const results = [];
try {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    for (const id of ["japan", "dubai", "press"]) {
      await page.goto(origin + "/");
      await page.evaluate(
        (stopId) =>
          localStorage.setItem(
            "dam-city-progress-v2",
            JSON.stringify({ index: 0, stopId, visited: [] }),
          ),
        id,
      );
      await page.reload();
      await page
        .getByRole("button", { name: "Resume your previous visit" })
        .click();
      await page.getByRole("button", { name: "Skip to pickup" }).click();
      await page.getByLabel("Reply using Wispr Flow").fill("English");
      await page.getByRole("button", { name: "Hop in" }).click();
      await page.waitForTimeout(500);
      if (id !== "press") {
        await page
          .getByRole("button", { name: "Stop here Stay with this memory" })
          .click();
        await page
          .getByRole("button", { name: "Accessibility and settings" })
          .click();
        await page.getByLabel("Reduced motion").uncheck();
        await page.getByRole("button", { name: "Close dialog" }).click();
      } else {
        await page.getByLabel("Your question").fill("Tell me about RecovPilot");
        await page
          .getByRole("button", { name: "Ask question", exact: true })
          .click();
        if (
          !(await page
            .getByRole("heading", { name: "What is RecovPilot?", exact: true })
            .isVisible())
        )
          throw Error("Known Q&A failed");
      }
      await page.waitForTimeout(750);
      await page.screenshot({ path: `artifacts/${id}-${viewport.width}.png` });
      if (id === "japan") {
        const metrics = await page.evaluate(
          () =>
            new Promise((resolve) => {
              let frames = 0,
                first = performance.now(),
                previous = first;
              const gaps = [];
              function sample(now) {
                frames++;
                gaps.push(now - previous);
                previous = now;
                if (now - first < 2500) requestAnimationFrame(sample);
                else {
                  gaps.sort((a, b) => a - b);
                  resolve({
                    fps: Math.round((frames * 1000) / (now - first)),
                    p95FrameMs: Math.round(
                      gaps[Math.floor(gaps.length * 0.95)],
                    ),
                  });
                }
              }
              requestAnimationFrame(sample);
            }),
        );
        results.push({ viewport, scene: id, ...metrics });
      }
    }
    await page.close();
  }
  const response = await fetch(origin + "/api/questions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ question: "test", consent: true }),
  });
  if (response.status !== 503)
    throw Error("Disabled email endpoint did not return 503");
  await writeFile(
    "artifacts/local-render-sample.json",
    JSON.stringify(
      {
        environment:
          "Local headless Chrome, not a physical device or hosted-network benchmark",
        samples: results,
        emailDisabledStatus: response.status,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(results));
} finally {
  await browser.close();
}
