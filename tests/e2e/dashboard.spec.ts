import { test, expect } from "@playwright/test";

test("shows the outbound pipeline stages", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Prospect pipeline" })).toBeVisible();
  for (const stage of ["Sent", "Follow-up", "Potential customer", "Needs attention", "No response"]) {
    await expect(page.getByRole("heading", { name: stage, exact: true })).toBeVisible();
  }
  await expect(page.getByRole("heading", { name: "University of Toronto" })).toBeVisible();
});
