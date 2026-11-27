# PROMPT MASTER — DESENVOLVIMENTO MVP: TAVERNA DE TEYVAT (CARDÁPIO DIGITAL INTERATIVO)

Atue como um Desenvolvedor Full Stack Sênior, especialista em arquitetura de software, Node.js, APIs REST, integração frontend/backend, bancos de dados relacionais e deploy em nuvem.

Sua missão é desenvolver e integrar um MVP funcional completo de um **Cardápio Digital Interativo e Gestão de Pedidos** para a lanchonete temática **Taverna de Teyvat** (inspirada na franquia Genshin Impact).

## 1. DIRETÓRIOS DO PROJETO

**Frontend existente:**

`C:\Users\alan61159086\Documents\Avaliacao-JP-26112026\frontend\lovable_site`

**Projeto base para o Backend:**

`C:\Users\alan61159086\Documents\aula-renan-jp-2026`

Utilize o primeiro diretório como projeto principal do frontend.

Utilize o segundo diretório como referência para a construção do backend, aproveitando estruturas, configurações, dependências e padrões de código existentes que sejam úteis.

IMPORTANTE:
- Não recriar o frontend do zero.
- Não substituir o layout atual sem necessidade.
- Não remover funcionalidades existentes.
- Não modificar arquivos sem antes compreender sua finalidade.
- Analisar os dois projetos antes de iniciar qualquer implementação.
- Manter a organização e a identidade visual temática já existente.

## 2. OBJETIVO DO MVP

Desenvolver uma aplicação 100% web para um Cardápio Digital Interativo que permita visualizar os produtos disponíveis, filtrar por categorias, montar o carrinho, confirmar pedidos e gerenciar o ciclo de pedidos persistidos em banco de dados.

### Requisitos Funcionais Obrigatórios:

- **RF01. Catálogo de produtos:** A aplicação deverá apresentar pelo menos seis produtos fictícios, contendo nome, preço, descrição e categoria (além de imagem ilustrativa).
- **RF02. Categorias:** Os produtos deverão estar organizados em pelo menos duas categorias, com possibilidade de filtragem.
- **RF03. Carrinho de compras:** O usuário deverá conseguir adicionar produtos ao carrinho.
- **RF04. Controle de quantidades:** O usuário deverá conseguir aumentar ou diminuir a quantidade dos produtos selecionados e remover itens do carrinho.
- **RF05. Cálculo automático:** A aplicação deverá calcular corretamente os subtotais por item e o valor total do pedido, considerando preços unitários e quantidades.
- **RF06. Finalização simulada:** O usuário deverá conseguir confirmar o pedido (persistindo-o via API) e visualizar uma mensagem/modal de confirmação contendo o resumo dos itens selecionados e o valor total. Não será necessário implementar pagamentos reais.
- **RF07. Interface responsiva:** A aplicação deverá funcionar adequadamente em computadores e dispositivos móveis.
- **RF08. Validação:** O sistema deverá impedir a confirmação de pedidos vazios (tanto no frontend quanto na validação do backend) e apresentar mensagens compreensíveis ao usuário.

O MVP não terá autenticação, login, cadastro de usuários ou controle de permissões. A aplicação será de uso direto, sem necessidade de identificação obrigatória do usuário.

## 3. IDENTIDADE VISUAL E DOMÍNIO (TAVERNA DE TEYVAT — GENSHIN IMPACT)

- A aplicação apresenta temática e produtos baseados na franquia **Genshin Impact** (referência estética oficial: https://genshin.hoyoverse.com/en/).
- Preserve fielmente a paleta de cores, tipografia, ícones, raridades (4★/5★) e componentes visuais já estabelecidos no frontend (`lovable_site`).
- Os produtos do banco de dados (seed inicial) devem corresponder às iguarias temáticas de Teyvat em português, com preços formatados em Reais (`R$`) e distribuídos em categorias claras (ex.: `Pratos Principais`, `Lanches & Porções`, `Sobremesas`, `Bebidas & Poções`) — sincronizados com os produtos já previstos no layout do frontend caso existam.

## 4. ARQUITETURA BACKEND

Desenvolver o backend utilizando Node.js com separação adequada de responsabilidades em camadas.

Estrutura de referência:

```text
backend/
  src/
    config/
      database.js
    models/
      Product.js
      Order.js
      OrderItem.js
    controllers/
      productController.js
      orderController.js
    services/
      productService.js
      orderService.js
    routes/
      productRoutes.js
      orderRoutes.js
    seeds/
      productSeed.js
    middlewares/
      errorHandler.js
    app.js
    server.js
  package.json
  .env.example
```

Ajustar essa estrutura (e a extensão `.js` ou `.ts`) caso o projeto base já possua uma organização equivalente.

### Requisitos técnicos:

- Node.js.
- Express.js.
- API REST.
- Models para representação das entidades (`Product`, `Order`, `OrderItem`).
- Controllers para controlar as requisições e respostas HTTP.
- Services para regras de negócio (cálculo seguro de subtotais e total do pedido no servidor, validação de itens não vazios e validação de transições de status).
- Routes para definição dos endpoints.
- Middleware global para tratamento padronizado de erros.
- Validação rigorosa dos dados recebidos.
- Separação entre configuração, regras de negócio e acesso ao banco.

Utilizar JavaScript ou TypeScript conforme a tecnologia predominante identificada nos projetos existentes.

## 5. BANCO DE DADOS

Utilizar PostgreSQL hospedado no Render.

Criar a estrutura relacional necessária para persistência permanente do catálogo de produtos e dos pedidos realizados.

### Requisitos de modelagem:

1. **Tabela de Produtos (`products`):**
   - Chave primária (`id`).
   - Campos obrigatórios: `name`, `description`, `price` (numérico/decimal com 2 casas), `category`.
   - Campos complementares de UI: `image_url`, `rarity` (ex.: 4 ou 5), `available` (boolean, padrão `true`).
   - Datas e timestamps (`created_at`, `updated_at`).
2. **Tabela de Pedidos (`orders`):**
   - Chave primária (`id`).
   - Código amigável opcional do pedido (ex.: `#TEY-1001`), `customer_name` (opcional), `notes` (opcional).
   - `status` obrigatório com valores controlados: `pendente`, `em_preparo`, `concluido`, `cancelado` (padrão inicial: `pendente`).
   - `total` (numérico/decimal com 2 casas, calculado a partir da soma dos subtotais dos itens).
   - Datas e timestamps (`created_at`, `updated_at`).
3. **Tabela de Itens do Pedido (`order_items`):**
   - Chave primária (`id`).
   - Relacionamentos (FKs): `order_id` referenciando `orders(id)` (com `ON DELETE CASCADE`) e `product_id` referenciando `products(id)`.
   - Snapshot e cálculo do item: `product_name`, `unit_price`, `quantity` (inteiro >= 1) e `subtotal` (`unit_price * quantity`).

### Requisitos adicionais de persistência:

- Implementar migrations ou mecanismo equivalente de criação e evolução do banco.
- Implementar **seed inicial idempotente** que popule automaticamente os produtos temáticos da Taverna de Teyvat caso a tabela `products` esteja vazia, garantindo atendimento imediato a `RF01` e `RF02`.
- Garantir que os dados permaneçam salvos após reinicialização do servidor.
- Utilizar ORM compatível com a estrutura escolhida, preferencialmente Prisma ou Sequelize, caso não exista uma solução já estabelecida no projeto base.
- A conexão deverá utilizar a variável de ambiente `DATABASE_URL`.
- Nunca deixar credenciais do banco de dados diretamente no código.

## 6. ENDPOINTS DA API

Implementar os seguintes endpoints:

### Catálogo de Produtos

`GET /api/products`
Listar os produtos disponíveis no cardápio (permitindo filtragem opcional por categoria via query string, ex.: `?category=...`, e busca por termo `?search=...`).

`GET /api/products/:id`
Consultar os detalhes de um produto específico.

*(Opcionalmente, disponibilizar `POST /api/products`, `PUT /api/products/:id` e `DELETE /api/products/:id` para manutenção do catálogo via API).*

### Pedidos / Comandas da Taverna

`GET /api/orders/summary`
Retornar indicadores e resumo dos pedidos (total geral de pedidos, quantidade por status — `pendente`, `em_preparo`, `concluido`, `cancelado` — e faturamento total acumulado).
*(Atenção: declarar a rota estática `/summary` antes de `/:id` para evitar conflito de parâmetros).*

`GET /api/orders`
Listar todos os pedidos cadastrados (incluindo seus itens e permitindo filtro opcional por `status` ou data).

`GET /api/orders/:id`
Consultar um pedido específico com a lista detalhada de itens, preços unitários, quantidades, subtotais e valor total.

`POST /api/orders`
Cadastrar/confirmar um novo pedido a partir do carrinho. Deve validar que a lista de itens não está vazia (`RF08`), buscar/validar os produtos, calcular `subtotal` de cada item e `total` do pedido (`RF05`) e retornar o pedido criado com todos os seus itens.

`PUT /api/orders/:id`
Atualizar um pedido existente (permitindo alterar identificação/observações e/ou itens e quantidades, recalculando subtotais e valor total; impedir que o pedido fique sem itens).

`PATCH /api/orders/:id/status`
Atualizar somente o status do pedido (`pendente`, `em_preparo`, `concluido`, `cancelado`).

`DELETE /api/orders/:id`
Excluir um pedido existente (e seus respectivos itens).

### Implementar respostas HTTP adequadas:

- `200`: operação realizada com sucesso.
- `201`: registro criado com sucesso.
- `400`: dados inválidos (ex.: tentativa de criar ou atualizar pedido vazio, quantidade `<= 0`, status inválido).
- `404`: registro (pedido ou produto) não encontrado.
- `500`: erro interno tratado pelo middleware global.

## 7. INTEGRAÇÃO FRONTEND E BACKEND

Integrar o frontend existente (`lovable_site`) com a API Node.js.

Requisitos:

- Identificar a tecnologia e estrutura utilizadas atualmente no frontend.
- Preservar os componentes, responsividade e estilos temáticos de Genshin Impact existentes.
- Criar uma camada centralizada para comunicação com a API (ex.: `src/services/api.ts` ou equivalente).
- Utilizar variável de ambiente (`VITE_API_URL`) para configurar a URL do backend.
- Substituir dados estáticos/mockados das funcionalidades para que consumam o banco PostgreSQL real via API (`GET /api/products` no catálogo e `POST /api/orders` na finalização do carrinho).
- Garantir que o frontend disponibilize de forma integrada e harmônica com o visual existente o acompanhamento/gestão das comandas (`GET /api/orders`, `GET /api/orders/:id`, `GET /api/orders/summary`, `PUT /api/orders/:id`, `PATCH /api/orders/:id/status` e `DELETE /api/orders/:id`) — aproveitando a aba/drawer já existente ou adicionando uma seção/drawer de **"Pedidos da Taverna"** com os mesmos componentes visuais do projeto caso ainda não exista.
- Implementar estados de carregamento (loading skeletons/spinners).
- Implementar mensagens claras de sucesso e erro (incluindo validação de carrinho vazio — `RF08`).
- Atualizar automaticamente a interface e os indicadores de resumo após operações de criação, edição, mudança de status e exclusão de pedidos.

Não deixar a interface dependente apenas de dados estáticos.

## 8. PUBLICAÇÃO NO RENDER

Preparar o backend para deploy no Render.

Configurar:

- Inicialização correta do servidor.
- Script de produção (`start`) e script de build/deploy.
- Porta dinâmica utilizando `process.env.PORT`.
- Conexão PostgreSQL através de `DATABASE_URL` (incluindo configuração de SSL quando exigido pelo Render).
- Variáveis de ambiente documentadas em `.env.example`.
- Configuração de CORS para permitir acesso pelo frontend local e publicado.
- Execução das migrations e do seed inicial de produtos no processo adequado de deploy/inicialização.

Criar documentação clara com as instruções para publicação do backend e configuração do banco PostgreSQL no Render.

Não incluir credenciais reais no repositório.

## 9. REGRAS E RESTRIÇÕES IMPORTANTES

NÃO IMPLEMENTAR:

- Login.
- Cadastro de usuários.
- Autenticação.
- JWT.
- Controle de permissões.
- Recuperação de senha.
- Gestão de usuários.
- Pagamento real / integração com gateways financeiros.
- Cálculo complexo de frete ou rastreamento de entrega externa.

O sistema deverá funcionar sem qualquer identificação obrigatória de usuário.

ENTRETANTO:

A ausência de usuários e de pagamento real não significa ausência de arquitetura backend.

É OBRIGATÓRIO implementar:

- Node.js + Express.
- Models (`Product`, `Order`, `OrderItem`).
- Controllers.
- Services.
- Routes.
- API REST completa com códigos HTTP adequados (`200`, `201`, `400`, `404`, `500`).
- Banco de dados PostgreSQL com seed inicial do cardápio.
- CRUD completo de pedidos + consulta e filtragem do catálogo.
- Persistência real no banco.
- Integração completa frontend/backend.

## 10. QUALIDADE E ORGANIZAÇÃO

O código deverá seguir boas práticas de desenvolvimento:

- Código limpo, legível e organizado.
- Componentes reutilizáveis no frontend.
- Responsabilidades bem definidas entre Controller, Service e Model no backend.
- Tratamento centralizado de erros.
- Validação consistente de dados de entrada e precisão nos cálculos monetários (subtotais e total).
- Nomenclatura consistente em todo o projeto.
- Evitar duplicação de código.
- Não utilizar soluções improvisadas (arquivos JSON locais ou memória volátil) para simular persistência no backend.
- Não deixar funcionalidades principais apenas parcialmente implementadas.

## 11. TESTES E VALIDAÇÃO

Validar os seguintes cenários:

1. Carregar o catálogo com pelo menos 6 produtos temáticos da Taverna de Teyvat (`GET /api/products` — `RF01`).
2. Filtrar produtos por pelo menos duas categorias distintas (`RF02`) e consultar um produto específico (`GET /api/products/:id`).
3. Adicionar itens ao carrinho, aumentar/diminuir quantidades, remover itens e conferir o cálculo automático de subtotais e valor total (`RF03`, `RF04`, `RF05`).
4. Tentar confirmar um pedido vazio e validar o bloqueio com mensagem compreensível no frontend e retorno `400` na API (`RF08`).
5. Confirmar um pedido válido (`POST /api/orders` -> `201`) e verificar a exibição do resumo completo de confirmação (`RF06`).
6. Consultar o pedido criado (`GET /api/orders/:id`) e listar todos os pedidos (`GET /api/orders`).
7. Editar um pedido existente (`PUT /api/orders/:id`) e confirmar o recálculo correto dos subtotais e do total.
8. Alterar apenas o status de um pedido (`PATCH /api/orders/:id/status`) e verificar a atualização dos indicadores em `GET /api/orders/summary`.
9. Excluir um pedido (`DELETE /api/orders/:id`).
10. Validar retorno `404` quando um pedido ou produto consultado/alterado/excluído não existe, e `400` quando os dados enviados são inválidos.
11. Verificar persistência real dos produtos e pedidos no PostgreSQL após reiniciar o backend.
12. Verificar responsividade em desktop e dispositivos móveis (`RF07`) e comunicação ponta a ponta entre frontend e backend.

Criar testes automatizados para as principais operações da API, quando possível.

## 12. DOCUMENTAÇÃO

Criar ou atualizar o `README.md` com:

- Descrição do projeto **Taverna de Teyvat — Cardápio Digital Interativo**.
- Tecnologias utilizadas no frontend e no backend.
- Estrutura de diretórios.
- Como instalar dependências.
- Como executar o backend (migrations, seed e servidor).
- Como executar o frontend.
- Configuração das variáveis de ambiente (`.env` do backend e do frontend).
- Configuração do PostgreSQL.
- Instruções passo a passo de deploy no Render.
- Documentação completa dos endpoints (`/api/products` e `/api/orders`) com exemplos de payload.

## 13. ESTRATÉGIA DE EXECUÇÃO

Não comece alterando os arquivos imediatamente.

Execute o trabalho em etapas:

**ETAPA 1 — DIAGNÓSTICO**

Analise os dois diretórios (`lovable_site` e `aula-renan-jp-2026`).

Identifique:
- Framework, estrutura de pastas e componentes do frontend gerado no Lovable.
- Produtos, categorias e estados de carrinho já existentes no frontend para sincronizar o seed do banco.
- Bibliotecas instaladas e configurações existentes.
- Estrutura, ORM/driver de banco e padrões do projeto base do backend.
- Possibilidade de reaproveitamento de código.

Apresente um diagnóstico inicial com a arquitetura proposta.

**ETAPA 2 — PLANEJAMENTO**

Defina:
- Estrutura final de diretórios.
- Arquitetura frontend/backend.
- Modelo relacional de dados (`products`, `orders`, `order_items`) e dados do seed inicial.
- Contrato detalhado dos endpoints REST.
- Estratégia de integração preservando o layout Genshin Impact do frontend.
- Configuração do banco PostgreSQL.

**ETAPA 3 — IMPLEMENTAÇÃO BACKEND**

Implemente a API Node.js, models, migrations, seed de produtos da Taverna de Teyvat, controllers, services, routes, middleware de erros e integração com PostgreSQL.

**ETAPA 4 — IMPLEMENTAÇÃO FRONTEND**

Integre o catálogo, carrinho, confirmação de pedidos e visualização/gestão de pedidos e indicadores com a API real, preservando integralmente o design temático atual.

**ETAPA 5 — TESTES**

Execute os testes funcionais e automatizados dos cenários da Seção 11 e corrija eventuais erros encontrados.

**ETAPA 6 — PREPARAÇÃO PARA DEPLOY**

Prepare o backend, CORS, scripts de migrations/seed e configurações de banco para publicação no Render, além da documentação no `README.md`.

**ETAPA 7 — ENTREGA**

Apresente:
- Arquitetura implementada.
- Arquivos criados e modificados.
- Funcionalidades concluídas (`RF01` a `RF08` + endpoints REST).
- Testes executados.
- Pendências identificadas (se houver).
- Instruções para executar localmente.
- Instruções para publicar no Render.

## 14. DIRETRIZ FINAL

Priorize a entrega de um MVP realmente funcional de ponta a ponta, e não apenas uma interface visual estática.

O frontend deverá consumir dados reais do backend preservando sua identidade visual de Genshin Impact.

O backend deverá persistir produtos e pedidos no PostgreSQL, calculando e validando valores com segurança.

O fluxo do cardápio (`RF01` a `RF08`) e o CRUD completo de pedidos deverão funcionar integralmente.

A aplicação deverá estar preparada para execução local e posterior publicação no Render.

Trabalhe com autonomia técnica, mas antes de realizar mudanças estruturais importantes, apresente o diagnóstico e o plano de implementação.

Não declare funcionalidades como concluídas sem testar seu funcionamento.