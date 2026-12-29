
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>DevOps AWS Pipeline</title>
    </head>
    <body>
      <h1>Minha aplicação está funcionando!</h1>
      <p>Projeto de CI/CD com GitHub Actions, Playwright, Docker e Terraform.</p>
      <p id="status">Status: online</p>
    </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Aplicação saudável"
  });
});

module.exports = app;
