# Taverna de Teyvat — API

API Node.js/Express para catálogo e gestão de pedidos em PostgreSQL.

## Desenvolvimento

```powershell
npm install
Copy-Item .env.example .env
npm run migrate
npm run seed
npm run dev
```

O servidor inicia em `http://localhost:3000`. Configure `DATABASE_URL`, `DATABASE_SSL` e `CORS_ORIGINS`.

## Variáveis de ambiente

- `DATABASE_URL`: URL PostgreSQL.
- `DATABASE_SSL=true`: ativa SSL no banco.
- `PORT`: porta HTTP (padrão 3000).
- `CORS_ORIGINS`: origens separadas por vírgula.

## Endpoints

- `GET /api/products?category=...&search=...`
- `GET /api/products/:id`
- `GET /api/orders/summary`
- `GET /api/orders?status=...`
- `GET /api/orders/:id`
- `POST /api/orders`
- `PUT /api/orders/:id`
- `PATCH /api/orders/:id/status`
- `DELETE /api/orders/:id`

Exemplo:

```json
{
  "items": [
    { "productId": "UUID_DO_PRODUTO", "quantity": 2 }
  ],
  "customerName": "Viajante",
  "notes": "Sem cebola"
}
```

Status válidos: `pendente`, `em_preparo`, `concluido`, `cancelado`.

## Deploy no Render

1. Crie um PostgreSQL no Render e copie a `DATABASE_URL`.
2. Crie um Web Service apontando para `backend/`.
3. Build: `npm install && npm run deploy`.
4. Start: `npm start`.
5. Configure `DATABASE_URL`, `DATABASE_SSL=true`, `CORS_ORIGINS=https://seu-frontend`, e `PORT` não é necessário.

O processo de inicialização também executa migrations e seed de forma idempotente.
