# Taverna de Teyvat - Cardápio Digital Interativo

MVP full stack com catálogo de iguarias, carrinho, confirmação persistida e gestão de pedidos.

## Tecnologias

- Frontend: React 19, TanStack Start/Router, Vite, Tailwind CSS, shadcn/Radix e Vitest.
- Backend: Node.js, Express, PostgreSQL e `pg`.

## Estrutura

- `frontend/lovable_site/teyvat-tavern-table`: aplicação web.
- `backend`: API REST, migrations e seed.
- `documentos`: especificações.
- `prompts`: prompts de implementação.

## Executar localmente

### Backend

```powershell
Set-Location C:\Users\alan61159086\Documents\Avaliacao-JP-26112026\backend
npm install
Copy-Item .env.example .env
# configure DATABASE_URL no .env
npm run migrate
npm run seed
npm run dev
```

A API fica em `http://localhost:3000`.

### Frontend

```powershell
Set-Location C:\Users\alan61159086\Documents\Avaliacao-JP-26112026\frontend\lovable_site\teyvat-tavern-table
npm install
Copy-Item .env.example .env
npm run dev
```

Configure `VITE_API_URL=http://localhost:3000/api` no `.env` do frontend.

## Testes

```powershell
Set-Location C:\Users\alan61159086\Documents\Avaliacao-JP-26112026\frontend\lovable_site\teyvat-tavern-table
npm test
npm run build

Set-Location C:\Users\alan61159086\Documents\Avaliacao-JP-26112026\backend
npm test
```

## Publicação

Consulte [backend/README.md](./backend/README.md) para PostgreSQL e deploy no Render.
