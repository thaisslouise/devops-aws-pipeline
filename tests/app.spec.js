const { test, expect } = require("@playwright/test");

test("deve exibir a página inicial corretamente", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "Minha aplicação está funcionando!"
    })
  ).toBeVisible();

  await expect(page.locator("#status")).toHaveText("Status: online");
});

test("deve retornar status saudável na rota health", async ({ request }) => {
  const response = await request.get("/health");

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.status).toBe("ok");
  expect(data.message).toBe("Aplicação saudável");
});
