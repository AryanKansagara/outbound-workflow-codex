import { test, expect } from "@playwright/test";

test("shows the Conifer landing page and interactive model details", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Your computer/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Built for the machine in front of you." })).toBeVisible();
  await expect(page.getByText("Llama 3.2 3B")).toBeVisible();
  await page.getByRole("button", { name: "nerd+ off" }).click();
  await expect(page.getByText(/context: 32k/).first()).toBeVisible();
});
