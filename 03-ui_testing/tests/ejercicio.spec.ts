import { expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto(process.env.BANK_URL!);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Abstracta/);
});

test("chat with chatbot and validate response", async ({ page }) => {
  await page.goto(process.env.BANK_URL!);

  // Haz clic en el botón flotante del chat
  await page.getByTestId("chat-widget-button").click();

  // Espera a que la ventana del chat esté visible
  await expect(page.getByTestId("chat-widget-window")).toBeVisible();

  // Escribe "hola" en la entrada del chat
  await page.getByTestId("chat-input").fill("<MENSAJE DEL USUARIO>"); //modificar <MENSAJE DEL USUARIO>

  // Haz clic en el botón de enviar
  await page.getByTestId("chat-send-button").click();

  // Espera la respuesta del bot y afirma que contiene el texto esperado.
  const botResponse = page.getByTestId("message-bot").last();
  //USAR UN ASSERT DE PROMPTFOO
  await expect(botResponse).toContainText(/En qué puedo ayudarte/i);
  await page.close();
});
