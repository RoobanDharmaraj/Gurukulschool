import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test("all school pages have working routes, titles and canonical URLs", async ({
  page,
}) => {
  for (const route of [
    "/",
    "/about/",
    "/academics/",
    "/campus/",
    "/events/",
    "/gallery/",
    "/admissions/",
    "/contact/",
    "/privacy/",
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveTitle(/Oakfield School/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${route}$`),
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  expect((await page.goto("/a-page-that-does-not-exist/"))?.status()).toBe(404);
});

test("learning tabs support selection and keyboard navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("tab", { name: /Senior school/ }).click();
  await expect(page.getByRole("tabpanel")).toContainText("A sense of purpose.");
  await page.getByRole("tab", { name: /Senior school/ }).press("Home");
  await expect(page.getByRole("tab", { name: /Early years/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByRole("tabpanel")).toContainText("Little beginnings.");
});

test("gallery opens, changes images and returns focus on close", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", {
    name: "View image: A space for big ideas",
  });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "A little colour. A lot of possibility.",
  );
  await page.getByRole("button", { name: "Close image" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("FAQs expand and collapse", async ({ page }) => {
  await page.goto("/admissions/");
  const question = page
    .locator("summary")
    .filter({ hasText: "Which classes can I enquire about?" });
  await question.click();
  await expect(
    page.getByText("You can submit an admission enquiry for LKG"),
  ).toBeVisible();
  await question.click();
  await expect(
    page.getByText("You can submit an admission enquiry for LKG"),
  ).not.toBeVisible();
});

test("form validates required fields and never fakes unconfigured delivery", async ({
  page,
}) => {
  await page.goto("/contact/");
  await page.getByRole("button", { name: "Send an enquiry" }).click();
  await expect(page.locator("#parentName-error")).toBeVisible();
  await page.getByLabel("Parent / guardian name").fill("Example Parent");
  await page.getByLabel("Phone number").fill("+91 98765 43210");
  await page.getByLabel("Email address").fill("parent@example.com");
  await page.getByLabel("Class interested in").selectOption("Class 4");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send an enquiry" }).click();
  await expect(page.locator(".form-alert")).toContainText(
    "Your enquiry has not been sent.",
  );
  await expect(page.getByLabel("Parent / guardian name")).toHaveValue(
    "Example Parent",
  );
});

test("layout renders cleanly with loaded images", async ({
  page,
}, testInfo) => {
  const browserErrors: string[] = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (element) =>
            element instanceof HTMLImageElement &&
            element.complete &&
            element.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  await page.locator("h1").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator("img")
        .evaluateAll((images) =>
          images.every(
            (image) =>
              image instanceof HTMLImageElement &&
              image.complete &&
              image.naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  expect(browserErrors).toEqual([]);
  await mkdir(".artifacts", { recursive: true });
  await page.screenshot({
    path: `.artifacts/home-${testInfo.project.name}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `.artifacts/hero-${testInfo.project.name}.png`,
  });
});

test("navigation works on its intended viewport", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeVisible();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Our school" })
      .click();
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Learning" })
      .click();
    await expect(page).toHaveURL(/\/academics\/$/);
  }
});
