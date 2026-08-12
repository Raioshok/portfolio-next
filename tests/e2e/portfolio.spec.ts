import { expect, test } from "@playwright/test";

test("portfolio exposes projects and case-study evidence", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /I build software that holds up/ })).toBeVisible();
  await expect(page.getByText("Statusplane").first()).toBeVisible();
  await page.getByRole("link", { name: /Case study/ }).first().click();
  await expect(page.getByRole("heading", { name: "Statusplane" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Failure-aware incident transition" })).toBeVisible();
  await expect(page.getByText("Three failures open an incident")).toBeVisible();
});

test("3D topology has a nonblank, correctly sized drawing buffer", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.waitForTimeout(500);
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  const pixels = await canvas.evaluate((element) => {
    const surface = element as HTMLCanvasElement;
    const context = surface.getContext("webgl2") ?? surface.getContext("webgl");
    if (!context) return { width: 0, height: 0, ratio: 0 };
    const rgba = new Uint8Array(surface.width * surface.height * 4);
    context.readPixels(0, 0, surface.width, surface.height, context.RGBA, context.UNSIGNED_BYTE, rgba);
    let visible = 0;
    for (let index = 3; index < rgba.length; index += 4) if (rgba[index] > 0) visible += 1;
    return { width: surface.width, height: surface.height, ratio: visible / (surface.width * surface.height) };
  });
  expect(pixels.width).toBeGreaterThan(isMobile ? 300 : 700);
  expect(pixels.height).toBeGreaterThan(isMobile ? 300 : 600);
  expect(pixels.ratio).toBeGreaterThan(0.005);
});
