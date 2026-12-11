// Ujian hujung-ke-hujung (E2E) untuk borang "Senarai Tugasan".
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("tambah satu tugasan", async ({ page }) => {
  await page.getByPlaceholder("Tulis tugasan…").fill("Semak log pelayan");
  await page.getByRole("button", { name: "Tambah" }).click();
  await expect(page.locator("#senarai li")).toHaveText(["Semak log pelayan"]);
  await expect(page.getByPlaceholder("Tulis tugasan…")).toHaveValue("");
});

test("tugasan kosong tidak ditambah", async ({ page }) => {
  await page.getByRole("button", { name: "Tambah" }).click();
  await page.getByPlaceholder("Tulis tugasan…").fill("   ");
  await page.getByRole("button", { name: "Tambah" }).click();
  await expect(page.locator("#senarai li")).toHaveCount(0);
});

test("tangkap gambar untuk laporan", async ({ page }, info) => {
  await page.getByPlaceholder("Tulis tugasan…").fill("Kemas kini antivirus");
  await page.getByRole("button", { name: "Tambah" }).click();
  await page.getByRole("button", { name: "Tambah" }).click();   // cubaan tambah kosong
  await page.screenshot({ path: `laporan/${process.env.TAHAP || "semasa"}.png` });
});
