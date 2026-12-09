import { expect, test } from "@playwright/test";
import { PDFDocument } from "pdf-lib";

test.describe("résumé without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("serves the résumé and supports the native skip link", async ({
    page,
  }) => {
    await page.goto("./");
    await expect(
      page.getByRole("heading", { level: 1, name: "Epilef Rodriguez" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Professional experience" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "epilef.rodriguez@gmail.com" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Print / Save PDF" }),
    ).toBeHidden();

    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to résumé" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });
});

test.describe("language switching", () => {
  test.use({ javaScriptEnabled: false, locale: "es-ES" });

  test("defaults to English and switches between both languages", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const englishUrl = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    const spanishUrl = new URL("es/", englishUrl).href;
    await expect(
      page.locator('link[rel="alternate"][hreflang="es"]'),
    ).toHaveAttribute("href", spanishUrl);

    await page.keyboard.press("Tab");
    const spanishLink = page.getByRole("link", { name: "Español" });
    await page.keyboard.press("Tab");
    await expect(spanishLink).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/es\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(
      page.getByRole("heading", { name: "Experiencia profesional" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Formación" }),
    ).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      spanishUrl,
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="x-default"]'),
    ).toHaveAttribute("href", englishUrl);
    expect(
      await page.locator("html").evaluate((html) => html.scrollWidth),
    ).toBeLessThanOrEqual(320);

    await page.getByRole("link", { name: "English" }).click();
    await expect(
      page.getByRole("heading", { name: "Professional experience" }),
    ).toBeVisible();
  });
});

for (const { language, path, printLabel } of [
  { language: "English", path: "/", printLabel: "Print / Save PDF" },
  { language: "Spanish", path: "/es/", printLabel: "Imprimir / Guardar PDF" },
]) {
  test(`enables printing and generates a two-page A4 PDF in ${language}`, async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.print = () =>
        document.body.setAttribute("data-print-requested", "");
    });
    await page.goto(path);

    const printButton = page.getByRole("button", { name: printLabel });
    await printButton.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("body")).toHaveAttribute(
      "data-print-requested",
      "",
    );

    await page.emulateMedia({ media: "print" });
    await expect(printButton).toBeHidden();

    const pdf = await PDFDocument.load(
      await page.pdf({ preferCSSPageSize: true }),
    );
    expect(pdf.getPageCount()).toBe(2);

    for (const pdfPage of pdf.getPages()) {
      const { width, height } = pdfPage.getSize();
      expect(Math.abs(width - 595.28)).toBeLessThan(2);
      expect(Math.abs(height - 841.89)).toBeLessThan(2);
    }
  });
}

test("keeps content within a small mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.locator("html").evaluate((html) => html.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test("builds a custom 404 page and rejects missing routes", async ({
  page,
}) => {
  const missing = await page.request.get("./missing-page/nested");
  expect(missing.status()).toBe(404);
  const response = await page.goto("./404.html");
  expect(response.ok()).toBe(true);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to the résumé" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Epilef Rodriguez" }),
  ).toBeVisible();
});

test("loads the deployed assets and provides share metadata", async ({
  page,
}) => {
  await page.goto("./");

  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href");
  expect(new URL(canonical).protocol).toBe("https:");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    canonical,
  );
  const image = new URL("img/logo-v2.png", canonical);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    image.href,
  );

  const stylesheet = page.locator('link[rel="stylesheet"]');
  const assetUrl = new URL(await stylesheet.getAttribute("href"), page.url());
  expect(assetUrl.pathname).toMatch(/^\/assets\/[\w-]+-[\w-]+\.css$/);
  const asset = await page.request.get(assetUrl.href);
  expect(asset.ok()).toBe(true);
  expect(asset.headers()["content-type"]).toContain("text/css");
  await expect(
    page.getByRole("button", { name: "Print / Save PDF" }),
  ).toBeVisible();
});
