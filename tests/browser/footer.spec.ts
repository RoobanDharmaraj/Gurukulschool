import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("admissions-popup-2027-2028", "shown"),
  );
});

test("the same single footer is rendered on every page and landing-page theme", async ({
  page,
}) => {
  test.setTimeout(90000);
  const routes = [
    "/",
    "/about/",
    "/academics/",
    "/campus/",
    "/events/",
    "/gallery/",
    "/admissions/",
    "/contact/",
    "/privacy/",
    "/designs/heritage/",
    "/designs/horizon/",
    "/designs/bloom/",
    "/designs/grove/",
    "/footer-check-missing-page/",
  ];
  let baseline: unknown;
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(
      route === "/footer-check-missing-page/" ? 404 : 200,
    );
    await expect(page.locator("footer")).toHaveCount(1);
    const footer = page.getByRole("contentinfo", {
      name: "School footer",
      exact: true,
    });
    await expect(
      footer.getByRole("link", { name: "Gurukul School home", exact: true }),
    ).toHaveAttribute("href", "/");
    await expect(
      footer
        .getByRole("navigation", { name: "Footer school links", exact: true })
        .getByRole("link"),
    ).toHaveCount(9);
    await expect(
      footer
        .getByRole("navigation", { name: "Footer learning links", exact: true })
        .getByRole("link"),
    ).toHaveCount(4);
    const signature = await footer.evaluate((element) => ({
      background: getComputedStyle(element).backgroundColor,
      font: getComputedStyle(element).fontFamily,
      text: element.textContent,
      links: [...element.querySelectorAll("a")].map((link) =>
        link.getAttribute("href"),
      ),
    }));
    expect(signature.background).toBe("rgb(16, 38, 64)");
    if (baseline === undefined) baseline = signature;
    else expect(signature).toEqual(baseline);
  }
});

test("footer links, design selection and back-to-top work during navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const footer = page.getByRole("contentinfo", {
    name: "School footer",
    exact: true,
  });
  await footer
    .getByRole("navigation", { name: "Footer school links", exact: true })
    .getByRole("link", { name: "Gallery", exact: true })
    .click();
  await page.waitForURL("**/gallery/");
  await expect(page.locator("footer")).toHaveCount(1);
  await footer
    .getByRole("link", { name: "Talk to admissions", exact: true })
    .click();
  await page.waitForURL("**/contact/#enquiry");
  await expect(page.getByLabel("Parent / guardian name")).toBeVisible();
  await footer
    .getByRole("navigation", { name: "Footer learning links", exact: true })
    .getByRole("link", { name: /Primary school/ })
    .click();
  await page.waitForURL("**/academics/#primary");
  await expect(page.locator("#primary")).toBeVisible();
  const designs = footer.getByRole("button", { name: "Designs", exact: true });
  await designs.click();
  await expect(designs).toHaveAttribute("aria-expanded", "true");
  await footer.getByRole("link", { name: /Home 3/ }).click();
  await page.waitForURL("**/designs/grove/");
  await expect(page.locator("footer")).toHaveCount(1);
  await expect(designs).toHaveAttribute("aria-expanded", "false");
  await footer.getByRole("link", { name: "Back to top", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(10);
});

test("footer layout and its design menu stay inside desktop and mobile viewports", async ({
  page,
}, testInfo) => {
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const widths =
    testInfo.project.name === "mobile" ? [390, 320] : [1440, 1024, 768];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/designs/bloom/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    const footer = page.getByRole("contentinfo", {
      name: "School footer",
      exact: true,
    });
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await footer.evaluate((element) =>
        [...element.querySelectorAll("h2, p, address, a")].every(
          (node) => node.scrollWidth <= node.clientWidth + 1,
        ),
      ),
    ).toBe(true);
    const designs = footer.getByRole("button", {
      name: "Designs",
      exact: true,
    });
    await designs.click();
    await expect(designs).toHaveAttribute("aria-expanded", "true");
    const menu = await designs.evaluate((element) => {
      const panel = document.getElementById(
        element.getAttribute("aria-controls")!,
      );
      const rect = panel!.getBoundingClientRect();
      return { left: rect.left, right: rect.right, width: innerWidth };
    });
    expect(menu.left).toBeGreaterThanOrEqual(0);
    expect(menu.right).toBeLessThanOrEqual(menu.width);
    await designs.press("Escape");
    await expect(designs).toHaveAttribute("aria-expanded", "false");
    await expect(designs).toBeFocused();
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    expect(
      await footer
        .getByRole("link", { name: "Back to top", exact: true })
        .evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return element.contains(
            document.elementFromPoint(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
            ),
          );
        }),
    ).toBe(true);
    if ([1440, 390].includes(width)) {
      await mkdir(".artifacts", { recursive: true });
      await footer.screenshot({
        path: `.artifacts/footer-${testInfo.project.name}.png`,
        style:
          'header, .skip-link, button[aria-label="Open school chatbot"] { visibility: hidden !important; }',
      });
    }
  }
});
