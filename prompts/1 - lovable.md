Atue como um Desenvolvedor Front-End Sênior e Especialista em UI/UX Design. Desenvolva um **Cardápio Digital Interativo 100% Web (MVP)** para uma lanchonete/taverna temática inspirada no universo de **Genshin Impact** (referência estética oficial: https://genshin.hoyoverse.com/en/).

## RESTRIÇÕES IMPORTANTES DE ESCOPO
- Aplicação **100% client-side** (React + TypeScript + Tailwind CSS + Lucide Icons + shadcn/ui) utilizando dados fictícios mockados localmente.
- **NÃO implemente** autenticação/login, Supabase/banco de dados, pagamento real, cálculo de frete/endereço de entrega, controle de estoque ou painel administrativo.

---

## IDENTIDADE VISUAL E UX (TEMA GENSHIN IMPACT)
- **Conceito da Marca:** "Taverna de Teyvat — Cardápio Digital" (inspirado no Restaurante Wanmin de Liyue e no Caçador de Cervos de Mondstadt).
- **Estética e Cores:** Visual elegante de fantasia inspirado na interface oficial de Genshin Impact e no menu da Paimon:
  - Fundo principal em azul-marinho celestial profundo (`#111625` e `#1A2138`) com detalhes sutis de constelações/brilho estelar.
  - Cards e painéis com contraste sofisticado (superfícies escuras translúcidas `#1E2640` ou cartões estilo pergaminho suave, com bordas finas em dourado celestial `#D3BC8E`).
  - Cor de destaque primária: Dourado Genshin (`#D3BC8E` / `#E6C98A`) e acentos em turquesa Anemo (`#4FD1C5`).
- **Tipografia:** Fonte serifada imponente nos títulos (`Cinzel` via Google Fonts) combinada com fonte sans-serif limpa e legível para textos e valores (`Plus Jakarta Sans` ou `Inter`).
- **Detalhes temáticos:** Badges de raridade nos pratos (4★ e 5★), microinterações suaves de hover nos cards (leve elevação e brilho dourado na borda) e feedback visual por toasts.

---

## REQUISITOS FUNCIONAIS OBRIGATÓRIOS

### 1. Catálogo de Produtos (RF01)
Exiba um catálogo inicial com **8 produtos fictícios** inspirados na culinária de Genshin Impact, todos em português e com preços em Reais (`R$`), contendo obrigatoriamente: **imagem ilustrativa confiável (Unsplash de gastronomia real correspondente ao prato + fallback elegante caso a imagem falhe), nome, preço formatado em BRL, descrição apetitosa, raridade (4★/5★) e categoria**:

1. **Tentação de Adeptus** — `R$ 64,90` | Categoria: `Pratos Principais` | 5★ | "Receita lendária de Liyue preparada lentamente com presunto defumado, caranguejo fresco, camarões selecionados e cogumelos matsutake em caldo rico."
2. **Madame Doce (Sweet Madame)** — `R$ 42,90` | Categoria: `Pratos Principais` | 4★ | "Frango assado inteiro caramelizado no mel de flores doces de Mondstadt, macio por dentro e dourado por fora."
3. **Parcelas de Jade** — `R$ 38,50` | Categoria: `Pratos Principais` | 4★ | "Trouxinhas delicadas de folhas de lótus recheadas com presunto nobre, lótus crocante e toque levemente picante de pimenta de Jueyun."
4. **Espetinho de Frango com Cogumelos** — `R$ 19,90` | Categoria: `Lanches & Porções` | 4★ | "Clássico do Caçador de Cervos: cubos suculentos de frango grelhados na brasa com cogumelos frescos temperados com ervas."
5. **Bolinho de Camarão Dourado** — `R$ 27,90` | Categoria: `Lanches & Porções` | 4★ | "Camarões inteiros envolvidos em batata crocante frita até atingir a perfeição dourada. Crocante por fora e suculento por dentro."
6. **Tofu de Amêndoas** — `R$ 22,00` | Categoria: `Sobremesas` | 4★ | "Sobremesa sedosa e refrescante feita com leite de amêndoas doces e calda suave de flor de osmanthus."
7. **Panqueca da Hora do Chá** — `R$ 24,50` | Categoria: `Sobremesas` | 4★ | "Pilha de panquecas macias de Mondstadt servidas com frutas vermelhas frescas, chantilly artesanal e calda dourada."
8. **Cidra de Maçã de Mondstadt (Sem Álcool)** — `R$ 16,90` | Categoria: `Bebidas & Poções` | 4★ | "Bebida artesanal refrescante da Vinícola do Alvorecer, feita com maçãs frescas prensadas e especiarias suaves."

### 2. Categorias e Filtragem (RF02)
- Organize os produtos em abas/botões de filtro interativos: **Todos**, **Pratos Principais**, **Lanches & Porções**, **Sobremesas** e **Bebidas & Poções** (incluindo contador de itens ou destaque visual claro na categoria ativa).
- Adicione também uma barra de busca simples por nome/descrição para facilitar a navegação.

### 3. Carrinho de Compras Interativo (RF03)
- Cada card de produto deve permitir **adicionar o item ao carrinho** com feedback imediato (toast + atualização do contador no ícone do carrinho).
- Se o produto já estiver no carrinho, mostre um indicador visual no card ou controle rápido de quantidade.
- O carrinho deve abrir em um Drawer/ Painel lateral acessível pelo cabeçalho e também por uma barra/botão flutuante no mobile.

### 4. Controle de Quantidades e Remoção (RF04)
Dentro do carrinho de compras, cada item selecionado deve possuir:
- Botão `-` para diminuir a quantidade (se chegar a 1 e diminuir, ou clicando na lixeira, remove o item).
- Botão `+` para aumentar a quantidade.
- Botão explícito de **Remover item** (ícone de lixeira com tooltip/aria-label claro) e opção de **Limpar pedido**.

### 5. Cálculo Automático de Subtotais e Total (RF05)
- Exiba claramente em **cada item do carrinho**: o preço unitário, a quantidade atual e o **Subtotal do item** (`preço unitário × quantidade`).
- Exiba no rodapé do carrinho a quantidade total de itens e o **Valor Total do Pedido** calculado automaticamente em tempo real, formatado no padrão brasileiro (`R$ 00,00`).

### 6. Validação de Pedido Vazio (RF08)
- O botão do carrinho no topo deve poder ser aberto mesmo quando estiver vazio.
- Quando o carrinho estiver vazio, apresente uma **mensagem amigável e compreensível** (ex: *"Sua comanda de viajante está vazia. Escolha pelo menos um prato do cardápio para montar seu pedido!"*).
- Mantenha um botão **"Confirmar Pedido"** visível no rodapé do carrinho que, ao ser clicado com o carrinho vazio, **impeça a confirmação** e exiba um alerta/mensagem de validação clara e destacada explicando ao usuário que é obrigatório adicionar pelo menos um item antes de finalizar.

### 7. Finalização Simulada com Resumo do Pedido (RF06)
- Ao clicar em **"Confirmar Pedido"** com itens válidos no carrinho, exiba um **Modal de Confirmação do Pedido** estilizado com a temática de Genshin Impact contendo:
  - Mensagem de sucesso (*"Pedido Confirmado! A cozinha da Taverna já está preparando suas iguarias."*).
  - Código fictício do pedido (ex: `#TEY-2048`).
  - **Resumo detalhado dos itens selecionados**: nome de cada produto, quantidade, subtotal de cada item e o **Valor Total final**.
  - Botão **"Fazer Novo Pedido"**, que fecha o modal e limpa o carrinho para um novo atendimento.

### 8. Interface Totalmente Responsiva (RF07)
- **Desktop:** Header fixo com logo e botão do carrinho com badge, Hero section temática enxuta e elegante, filtros de categoria centralizados, grid responsivo de 3 a 4 colunas e Drawer lateral amplo para o carrinho.
- **Mobile:** Categorias com rolagem horizontal suave (`overflow-x-auto`), cards adaptados para leitura confortável em telas pequenas, botões com área de toque mínima de 44px e barra inferior fixa mostrando quantidade de itens + valor total + atalho **"Ver Pedido"**.