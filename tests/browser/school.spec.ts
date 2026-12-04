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
    await expect(page).toHaveTitle(/Gurukul School/);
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
  const hero = page.getByRole("heading", { level: 1 }).locator("..");
  await expect(hero.getByRole("heading", { level: 1 })).toContainText(
    "Gurukul Next Gen English (LSRW Skills), Robotics & AI School of New “ERA”",
  );
  await expect(hero.getByRole("listitem")).toHaveCount(3);
  await expect(hero.getByText("Admissions Open 2027–2028")).toBeVisible();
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
  const mobile = testInfo.project.name === "mobile";
  const menuButton = page.getByRole("button", { name: "Open navigation" });
  const navigation = page.getByRole("navigation", {
    name: mobile ? "Mobile navigation" : "Main navigation",
  });

  if (!mobile) {
    await page.evaluate(() => document.fonts.ready);
    const centerOffset = await navigation.evaluate((menu) => {
      const { left, width } = menu.getBoundingClientRect();
      return Math.abs(
        left + width / 2 - document.documentElement.clientWidth / 2,
      );
    });
    expect(centerOffset).toBeLessThanOrEqual(2);
  }

  for (const [label, href] of [
    ["About Us", "/about/"],
    ["Academics", "/academics/"],
    ["Admissions", "/admissions/"],
  ]) {
    if (mobile) await menuButton.click();
    await expect(navigation).toBeVisible();
    await navigation.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(href);
    if (mobile) await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  }

  if (mobile) await menuButton.click();
  const scholarship = (mobile ? navigation : page.locator("header"))
    .getByRole("link", { name: "Scholarship Test", exact: true });
  await expect(scholarship).toHaveAttribute("href", "/scholarship/");
  await scholarship.click();
  await expect(page).toHaveURL("/scholarship/");
  await expect(page.getByRole("heading", { name: "Scholarship Talent Test" }))
    .toBeVisible();
  await page.getByRole("link", { name: "Enquire about the test" }).click();
  await expect(page).toHaveURL("/scholarship/#enquiry");
  await expect(page.getByLabel("How can we help?")).toHaveValue(
    "Scholarship enquiry",
  );
});
