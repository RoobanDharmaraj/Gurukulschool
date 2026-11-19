import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test("events and notices filter correctly and open accessible details", async ({
  page,
}, testInfo) => {
  await page.goto("/events/");
  const board = page.getByRole("region", { name: "Events and notice board" });
  const filters = board.getByRole("group", { name: "Filter school updates" });
  await expect(board.locator("article")).toHaveCount(6);
  await expect(board).toContainText("Sample updates");
  await filters.getByRole("button", { name: "Events", exact: true }).click();
  await expect(board.locator("article")).toHaveCount(3);
  await expect(board.getByRole("status")).toContainText("3 updates shown");
  const event = board.getByRole("button", {
    name: "Read details: Family reading morning",
    exact: true,
  });
  await event.click();
  const dialog = page.getByRole("dialog", {
    name: "Family reading morning",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("5 December 2026");
  await expect(dialog).toContainText("demonstration event");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(event).toBeFocused();
  await filters.getByRole("button", { name: "Notices", exact: true }).click();
  await expect(board.locator("article")).toHaveCount(3);
  await board
    .getByRole("button", {
      name: "Read notice: Planning your child’s next chapter",
    })
    .click();
  const notice = page.getByRole("dialog", {
    name: "Planning your child’s next chapter",
    exact: true,
  });
  await expect(notice).toContainText("does not reserve a place");
  await expect(
    notice.getByRole("link", { name: "Ask the school team" }),
  ).toHaveAttribute("href", "/contact/#enquiry");
  await notice.getByRole("button", { name: "Close update" }).click();
  await filters
    .getByRole("button", { name: "All updates", exact: true })
    .click();
  await expect(board.locator("article")).toHaveCount(6);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await mkdir(".artifacts/updates-gallery", { recursive: true });
  await page.screenshot({
    path: `.artifacts/updates-gallery/events-${testInfo.project.name}.png`,
    fullPage: true,
  });
});

test("gallery filters photos and supports keyboard navigation within the filtered set", async ({
  page,
}, testInfo) => {
  await page.goto("/gallery/");
  const gallery = page.getByRole("region", {
    name: "School photo gallery",
    exact: true,
  });
  const filters = gallery.getByRole("group", { name: "Filter gallery" });
  await expect(
    gallery.getByRole("button", { name: /^View image:/ }),
  ).toHaveCount(6);
  for (const category of ["Learning", "Creativity", "Community"]) {
    await filters.getByRole("button", { name: category, exact: true }).click();
    await expect(
      gallery.getByRole("button", { name: /^View image:/ }),
    ).toHaveCount(2);
    await expect(gallery.getByRole("status")).toContainText("2 photographs");
  }
  await filters.getByRole("button", { name: "Learning", exact: true }).click();
  const image = gallery.getByRole("button", {
    name: "View image: A space for big ideas",
    exact: true,
  });
  await image.click();
  const viewer = page.getByRole("dialog", {
    name: "School life photo viewer",
    exact: true,
  });
  await expect(viewer).toContainText("1 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toContainText("Some adventures begin with a page");
  await expect(viewer).toContainText("2 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toContainText("1 / 2");
  await viewer.getByRole("button", { name: "Previous image" }).click();
  await expect(viewer).toContainText("2 / 2");
  await page.keyboard.press("Escape");
  await expect(viewer).not.toBeVisible();
  await expect(image).toBeFocused();
  await filters.getByRole("button", { name: "All", exact: true }).click();
  await gallery
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => (image as HTMLImageElement).decode())),
    );
  expect(
    await gallery
      .locator("img")
      .evaluateAll((images) =>
        images.every((image) => (image as HTMLImageElement).naturalWidth > 0),
      ),
  ).toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await mkdir(".artifacts/updates-gallery", { recursive: true });
  await page.screenshot({
    path: `.artifacts/updates-gallery/gallery-${testInfo.project.name}.png`,
    fullPage: true,
  });
});

test("homepage previews and menus lead to the new pages", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  const preview = page.getByRole("region", { name: "Events and notice board" });
  await expect(preview.locator("article")).toHaveCount(5);
  await preview.getByRole("link", { name: "All events & notices" }).click();
  await expect(page).toHaveURL(/\/events\/$/);
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the full gallery" }).click();
  await expect(page).toHaveURL(/\/gallery\/$/);
  for (const route of ["/", "/designs/grove/"]) {
    await page.goto(route);
    const mobile = testInfo.project.name === "mobile";
    if (mobile)
      await page
        .getByRole("button", { name: "Open navigation", exact: true })
        .click();
    const nav = page.getByRole("navigation", {
      name:
        route === "/"
          ? mobile
            ? "Mobile navigation"
            : "Main navigation"
          : mobile
            ? "Mobile landing navigation"
            : "Landing page navigation",
      exact: true,
    });
    await expect(
      nav.getByRole("link", { name: "Events & Notices", exact: true }),
    ).toHaveAttribute("href", "/events/");
    await nav.getByRole("link", { name: "Gallery", exact: true }).click();
    await expect(page).toHaveURL(/\/gallery\/$/);
  }
});
