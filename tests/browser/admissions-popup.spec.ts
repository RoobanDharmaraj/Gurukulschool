import { test, expect, type Page } from "@playwright/test";

async function scrollPage(page: Page, progress: number) {
  await page.evaluate(async (fraction) => {
    await document.fonts.ready;
    window.scrollTo({
      top:
        (document.documentElement.scrollHeight - window.innerHeight) * fraction,
      behavior: "instant",
    });
  }, progress);
}

test("admissions popup appears after scrolling and only once per session", async ({
  page,
}) => {
  await page.goto("/");
  const popup = page.getByRole("dialog", { name: /A bright beginning/ });
  await expect(popup).toBeHidden();
  await scrollPage(page, 0.2);
  await expect(popup).toBeHidden();
  await scrollPage(page, 0.5);
  await expect(popup).toBeVisible();
  await expect(popup).toContainText("ADMISSIONS OPEN · 2027–2028");
  expect(
    await popup.evaluate((element) => element.contains(document.activeElement)),
  ).toBe(true);
  await page.locator("header a").first().evaluate((element) => element.focus());
  expect(
    await popup.evaluate((element) => element.contains(document.activeElement)),
  ).toBe(true);
  await page.keyboard.press("Tab");
  await expect(popup.getByRole("link", { name: "Book a visit" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
  await scrollPage(page, 0.7);
  await expect(popup).toBeHidden();
  await page.reload();
  await scrollPage(page, 0.5);
  await expect(popup).toBeHidden();
  await page.goto("/designs/heritage/");
  await scrollPage(page, 0.5);
  await expect(popup).toBeHidden();
});

test("admissions popup offers contact links and opens the existing visit enquiry", async ({
  page,
}) => {
  await page.goto("/");
  await scrollPage(page, 0.5);
  const popup = page.getByRole("dialog", { name: /A bright beginning/ });
  await expect(popup).toBeVisible();
  await expect(popup.getByRole("link", { name: "Call us" })).toHaveAttribute(
    "href",
    "tel:+919440900421",
  );
  await expect(popup.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
    "href",
    "https://wa.me/919440900421",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await popup.getByRole("link", { name: "Book a visit" }).click();
  await expect(page).toHaveURL(/\/contact\/#enquiry$/);
  await expect(page.getByLabel("Parent / guardian name")).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
});

for (const method of ["close button", "Maybe later", "backdrop"]) {
  test(`admissions popup can be dismissed with ${method}`, async ({ page }) => {
    await page.goto("/");
    await scrollPage(page, 0.5);
    const popup = page.getByRole("dialog", { name: /A bright beginning/ });
    await expect(popup).toBeVisible();
    if (method === "backdrop") {
      await page.mouse.click(4, 4);
    } else {
      await popup
        .getByRole("button", {
          name: method === "close button" ? "Close admissions popup" : method,
        })
        .click();
    }
    await expect(popup).toBeHidden();
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).overflow,
      ),
    ).not.toBe("hidden");
  });
}
