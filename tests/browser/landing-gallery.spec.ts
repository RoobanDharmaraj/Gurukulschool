import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("admissions-popup-2027-2028", "shown"),
  );
});

test("landing gallery thumbnails update the feature photograph and selected state", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#gallery-preview");
  const thumbnails = section.getByRole("group", {
    name: "Choose a gallery preview",
  });
  const featured = section.getByRole("link", { name: /^Open gallery:/ });
  await expect(thumbnails.getByRole("button")).toHaveCount(4);
  for (const photo of [
    { title: "A little colour. A lot of possibility.", image: "creative.jpg" },
    { title: "A space for big ideas", image: "india-classroom.jpg" },
  ]) {
    const button = thumbnails.getByRole("button", {
      name: `Preview photo: ${photo.title}`,
      exact: true,
    });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(thumbnails.locator('button[aria-pressed="true"]')).toHaveCount(
      1,
    );
    await expect(featured).toHaveAccessibleName(`Open gallery: ${photo.title}`);
    await expect(featured).toContainText(photo.title);
    await expect(featured.getByRole("img")).toHaveAttribute(
      "src",
      new RegExp(photo.image.replaceAll(".", "\\.")),
    );
    await featured.getByRole("img").scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        featured
          .getByRole("img")
          .evaluate(
            (image) =>
              image instanceof HTMLImageElement &&
              image.complete &&
              image.naturalWidth > 0,
          ),
      )
      .toBe(true);
  }
});

test("landing gallery works by keyboard and both gallery links open the full page", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#gallery-preview");
  const classroom = section.getByRole("button", {
    name: "Preview photo: A space for big ideas",
    exact: true,
  });
  await classroom.focus();
  await classroom.press("Space");
  await expect(classroom).toHaveAttribute("aria-pressed", "true");
  const featured = section.getByRole("link", {
    name: "Open gallery: A space for big ideas",
    exact: true,
  });
  await featured.focus();
  await expect(featured).toBeFocused();
  expect(
    await featured.evaluate(
      (element) => getComputedStyle(element).outlineStyle,
    ),
  ).not.toBe("none");
  await featured.press("Enter");
  await page.waitForURL("**/gallery/");
  const gallery = page.getByRole("region", {
    name: "School photo gallery",
    exact: true,
  });
  await expect(
    gallery.getByRole("button", { name: /^View image:/ }),
  ).toHaveCount(6);
  await expect(
    gallery.getByRole("group", { name: "Filter gallery" }),
  ).toBeVisible();
  await page.goto("/");
  await page
    .getByRole("link", { name: "Explore the full gallery", exact: true })
    .click();
  await page.waitForURL("**/gallery/");
});

test("landing gallery replaces the family section and fits the viewport", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/designs/heritage/");
  const section = page.locator("#gallery-preview");
  await section.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  for (const image of await section.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((element) =>
      element instanceof HTMLImageElement
        ? element.decode()
        : Promise.resolve(),
    );
  }
  await expect(page.locator("#families")).toHaveCount(0);
  await expect(page.locator("#leadership li h3")).toHaveText([
    "G. Trilochana Reddy",
    "P Satish Kumar Reddy",
    "T. Vivekananda Reddy",
  ]);
  await expect(page.locator("#school-statistics dt")).toHaveCount(4);
  await expect(page.locator("#school-updates article")).toHaveCount(5);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    await section.evaluate((element) =>
      [...element.querySelectorAll("h2, p, a, button")].every(
        (node) => node.scrollWidth <= node.clientWidth + 1,
      ),
    ),
  ).toBe(true);
  await mkdir(".artifacts", { recursive: true });
  await section.screenshot({
    path: `.artifacts/landing-gallery-${testInfo.project.name}.png`,
    style:
      'header, .skip-link, button[aria-label="Open school chatbot"] { visibility: hidden !important; }',
  });
  expect(errors).toEqual([]);
});
