import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../src/app.js";

test("health retorna status da API", async () => {
  const response = await request(app).get("/health");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("POST /api/orders rejeita pedido vazio com 400", async () => {
  const response = await request(app).post("/api/orders").send({ items: [] });
  assert.equal(response.status, 400);
  assert.equal(response.body.error, "O pedido deve conter pelo menos um item.");
});

test("rota inexistente retorna 404", async () => {
  const response = await request(app).get("/api/desconhecida");
  assert.equal(response.status, 404);
  assert.equal(response.body.error, "Rota não encontrada.");
});
