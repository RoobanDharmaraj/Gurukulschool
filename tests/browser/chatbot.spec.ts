import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test("school chatbot matches questions, falls back, resets and supports the keyboard", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  const launcher = page.getByRole("button", {
    name: "Open school chatbot",
    exact: true,
  });
  await launcher.click();
  const chat = page.getByRole("dialog", { name: "Ask Oakfield" });
  const input = chat.getByRole("textbox", { name: "Your school question" });
  const log = chat.getByRole("log");
  await expect(input).toBeFocused();
  await expect(
    chat.getByRole("button", { name: "Send school question" }),
  ).toBeDisabled();
  await expect(input).toHaveAttribute("maxlength", "300");

  await chat
    .getByRole("button", { name: "Classes offered", exact: true })
    .click();
  await expect(log).toContainText("LKG and UKG through Classes 1–12");
  await input.fill("What are the fees for Class 5?");
  await input.press("Enter");
  await expect(log).toContainText("does not publish a verified fee schedule");
  await expect(input).toHaveValue("");
  await input.fill("write a python program");
  await chat.getByRole("button", { name: "Send school question" }).click();
  await expect(log).toContainText("I couldn’t find a clear answer");
  await expect(
    log.getByRole("link", { name: "Contact the school team" }),
  ).toHaveAttribute("href", "/contact/#enquiry");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);

  await input.press("Escape");
  await expect(chat).not.toBeVisible();
  await expect(launcher).toBeFocused();
  await launcher.click();
  await expect(log).toContainText("does not publish a verified fee schedule");
  await chat.getByRole("button", { name: "Start a new chat" }).click();
  await expect(log).not.toContainText(
    "does not publish a verified fee schedule",
  );
  await expect(log).toContainText("Hello! Welcome to Oakfield School");
  await expect(input).toBeFocused();
  await chat.getByRole("button", { name: "Admissions", exact: true }).click();
  await expect(log).toContainText(
    "Start by completing the admission enquiry form",
  );
  await mkdir(".artifacts/chatbot", { recursive: true });
  await page.screenshot({
    path: `.artifacts/chatbot/${testInfo.project.name}.png`,
  });
  await log.getByRole("link", { name: "Send an admission enquiry" }).click();
  await page.waitForURL("**/contact/#enquiry");
  await expect(
    page.getByRole("dialog", { name: "Ask Oakfield" }),
  ).not.toBeVisible();
  await expect(page.getByLabel("Parent / guardian name")).toBeVisible();
});

test("chatbot is available on alternative homepages and remains within the viewport", async ({
  page,
}) => {
  for (const route of [
    "/designs/heritage/",
    "/designs/horizon/",
    "/designs/bloom/",
    "/designs/grove/",
  ]) {
    await page.goto(route);
    await page
      .getByRole("button", { name: "Open school chatbot", exact: true })
      .click();
    const chat = page.getByRole("dialog", { name: "Ask Oakfield" });
    const bounds = await chat.boundingBox();
    const viewport = page.viewportSize()!;
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.y).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(viewport.width);
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height);
    await chat
      .getByRole("button", { name: "Close school chatbot", exact: true })
      .click();
    await expect(chat).not.toBeVisible();
  }
});
