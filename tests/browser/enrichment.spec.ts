import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("admissions-popup-2026-2027", "shown");
  });
});

test("activity tabs show the matching content, photograph and enquiry link", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#enrichment");
  const panel = section.getByRole("tabpanel");
  const activities = [
    {
      label: "Robotics classes",
      title: "Little makers.",
      image: "robotics-workshop.jpg",
      link: "Ask about robotics classes",
    },
    {
      label: "Exam coaching",
      title: "Strong preparation.",
      image: "india-classroom.jpg",
      link: "Ask about exam coaching",
    },
    {
      label: "Arts & creativity",
      title: "A little imagination.",
      image: "creative.jpg",
      link: "Ask about creative activities",
    },
    {
      label: "Sports & movement",
      title: "Active bodies.",
      image: "sport.jpg",
      link: "Ask about sports and movement",
    },
  ];
  for (const activity of activities) {
    const tab = section.getByRole("tab").filter({ hasText: activity.label });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(section.getByRole("tab", { selected: true })).toHaveCount(1);
    await expect(panel).toHaveAttribute(
      "aria-labelledby",
      (await tab.getAttribute("id"))!,
    );
    await expect(tab).toHaveAttribute(
      "aria-controls",
      (await panel.getAttribute("id"))!,
    );
    await expect(panel.getByRole("heading")).toContainText(activity.title);
    await expect(panel.getByRole("listitem")).toHaveCount(3);
    await expect(panel.getByRole("img")).toHaveAttribute(
      "src",
      new RegExp(activity.image.replaceAll(".", "\\.")),
    );
    await panel.getByRole("img").scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        panel
          .getByRole("img")
          .evaluate(
            (image) =>
              image instanceof HTMLImageElement &&
              image.complete &&
              image.naturalWidth > 0,
          ),
      )
      .toBe(true);
    await expect(
      panel.getByRole("link", { name: activity.link, exact: true }),
    ).toHaveAttribute("href", "/contact/#enquiry");
    if (activity.label === "Exam coaching")
      await expect(panel).toContainText("school exams and Olympiads");
  }
});

test("activity tabs support arrow keys, wrapping, Home, End and normal Tab focus", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#enrichment");
  const tabs = section.getByRole("tab");
  await tabs.first().focus();
  await tabs.first().press("ArrowLeft");
  await expect(tabs.last()).toBeFocused();
  await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  await tabs.last().press("ArrowRight");
  await expect(tabs.first()).toBeFocused();
  await tabs.first().press("End");
  await expect(tabs.last()).toBeFocused();
  await tabs.last().press("Home");
  await expect(tabs.first()).toBeFocused();
  await tabs.first().press("ArrowRight");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(section.getByRole("tabpanel")).toContainText(
    "school exams and Olympiads",
  );
  await page.keyboard.press("Tab");
  await expect(section.getByRole("tabpanel")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(section.getByRole("tabpanel").getByRole("link")).toBeFocused();
});

test("enrichment fits the viewport and its enquiry action opens the contact form", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/designs/heritage/");
  const section = page.locator("#enrichment");
  await section.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await section
    .getByRole("img")
    .evaluate((image) =>
      image instanceof HTMLImageElement ? image.decode() : Promise.resolve(),
    );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    await section.evaluate((element) =>
      [...element.querySelectorAll("h2, h3, p, button, a")].every(
        (node) => node.scrollWidth <= node.clientWidth + 1,
      ),
    ),
  ).toBe(true);
  await mkdir(".artifacts", { recursive: true });
  await section.screenshot({
    path: `.artifacts/enrichment-${testInfo.project.name}.png`,
    style:
      'header, .skip-link, button[aria-label="Open school chatbot"] { visibility: hidden !important; }',
  });
  await section.getByRole("tabpanel").getByRole("link").click();
  await page.waitForURL("**/contact/#enquiry");
  await expect(page.getByLabel("Parent / guardian name")).toBeVisible();
  expect(errors).toEqual([]);
});
