root: {

 
# Paleta de cores CSS

## Cores principais

| Cor | Hex | Token | Uso |
|---|---|---|---|
| Dourado | #d9a441 | --primary | Botões de ação principal ("Criar conta", "Entrar", "Comece a ler com a gente") |
| Dourado escuro | #b8863a | --primary-pressed | Hover/estado pressionado dos botões dourados |
| Azul-marinho | #0f1e33 | --secondary | Fundo do hero, navbar e seções escuras (feed, estatísticas) |
| Dourado claro | #f0c777 | --accent | Estrelas decorativas e ícones de destaque |
| Verde suave | #6fae7f | --success | Indicadores de meta/leitura concluída |
| Vermelho terroso | #d1495b | --danger | Mensagens de erro e ações destrutivas |

## Cores neutras

| Cor | Código HEX | Token | Uso |
|---|---|---|---|
| Bege claro | #f4ede0 | --background | Fundo das seções claras da página |
| Creme | #fffaf2 | --surface | Fundo dos cards e formulários (criar conta, entrar) |
| Branco | #ffffff | --surface-raised | Fundo de elementos elevados (modais, dropdowns) |
| Marrom quase preto | #241f1a | --on-surface | Texto principal e títulos |
| Cinza amarronzado | #8a8072 | --on-surface-muted | Texto secundário, legendas e placeholders |
| Bege acinzentado | #e4d9c8 | --outline | Bordas de inputs e divisores sutis |
'''

# Tipografia

## fontes utilizadas
- Playfair Display
- Public Sans

# Effects (efeitos predefinidos)

    --radius-clay-sm: 16px;
    --radius-clay-md: 24px;
    --radius-clay-lg: 32px;
    --radius-clay-full: 999px;

    --radius-sm: var(--radius-clay-sm);
    --radius-sm: var(--radius-clay-md);
    --radius-sm: var(--radius-clay-lg);
    --radius-sm: var(--radius-clay-full);

    --shadow-clay-sm: -4px -4px -8px rgba(255,255,255, 0.7), 4px 4px 8px rgba(174,141,112,00.25); 
    --shadow-clay-md: -8px -8px -16px rgba(255,255,255, 0.7), 8px 8px 16px rgba(174,141,112,00.25); 
    --shadow-clay-lg: -12px -12px -32px rgba(255,255,255, 0.7), 12px 12px 32px rgba(174,141,112,00.25); 

    --shadow-sm: var(--shadow-clay-sm);
    --shadow-md: var(--shadow-clay-md);
    --shadow-lg: var(--shadow-clay-lg);

    --ease-standartd: cubic-bezier(0,4,0,0.2,1);
    --ease-out: cubic-bezier(0,0,0.2,1);
    --duration-fast: 150ms;
    --duration-base: 200ms;
    --duration-slow: 300ms;

*{box-sizing: border-box}
body {
    background: var(--surface-page);
    color: var(--text-link);
    font-family: var(--font-body);
    margin: 0;
}
a{
    color: var(--text-link-hover);
    text-decoration: none;
    font-weight: var(--weight-semibold);
}
a:hover{color: var(--text-link-hover);} 

# Breakpoint (tamanho de tela)

    --breakponit-tablet: 768px;
    --breakpoint-desktop: 1024px;

# Scrollbar (barra de navegação)

*{
    scrollbar-width: thin;
    scrollbar-color: var(--on-surface-muted) transparent;
}

*::-webkit-scrollbar{
    width: var(--space-2);
    height: var(--space-2);
}

*::-webkit-scrollbar-track{
    background: var(--on-surface-muted);
    border-radius: var(--radius-pill);
}

*::-webkit-scrollbar-thumb:hover{
    background: var(--on-surface);
}

# Spacing (espaçamento)

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 20px;
    --space-6: 24px;
    --space-7: 28px;
    --space-8: 32px;
    --space-9: 36px;
    --space-10: 40px;
    --space-11: 44px;
    --space-12: 48px;
    --space-13: 52px;
    --space-14: 56px;
    --space-15: 60px;
    --space-16: 64px;
    --space-17: 68px;
    --space-18: 72px;
    --space-19: 76px;
    --space-20: 80px;
    --container-max: 1200px;
    --container-narrow: 600px;

# Index.css (importação do trbalho feito para a página)

    @import './tokens/breakpoint.css';
    @import './tokens/colors.css';
    @import './tokens/effects.css';
    @import './tokens/scrollbar.css';
    @import './tokens/spacing.css';
    @import './tokens/typography.css';

}

# Todo List — `letterlux-frontend`

Aplicação web para organizar tarefas e acompanhar a produtividade, desenvolvida em **React + Vite** como projeto de estudo. O visual segue a identidade **Letterlux** (azul-marinho, dourado e bege, com o astronauta lendo na lua).

> **Acesso rápido para teste:** depois de rodar o projeto (seção 7), entre com  
> **e-mail:** `demo@letterlux.com` · **senha:** `demo123`

## Sumário

1. [Identificação do projeto](#1-identificação-do-projeto)
2. [Tecnologias utilizadas](#2-tecnologias-utilizadas)
3. [Funcionalidades](#3-funcionalidades)
4. [Páginas](#4-páginas)
5. [Componentes](#5-componentes)
6. [Estrutura do projeto](#6-estrutura-do-projeto)
7. [Instalação e execução](#7-instalação-e-execução)
8. [Responsividade](#8-responsividade)
9. [Decisões de design](#9-decisões-de-design)
10. [Observações e limitações](#10-observações-e-limitações)

---

## 1. Identificação do projeto

| Item | Descrição |
|---|---|
| **Nome** | Todo List (pasta/pacote: `letterlux-frontend`) |
| **Descrição** | Aplicação *front-end* em que a pessoa cria uma conta, entra no sistema e gerencia suas tarefas, com prioridade, prazo, busca, filtros e uma tela de estatísticas de produtividade. |
| **Objetivo** | Praticar, em um projeto completo, os fundamentos de React: componentes, rotas públicas e privadas, autenticação com Context API, formulários com validação, *hooks* personalizados, estados de carregamento/erro e estilização com CSS Modules. |
| **Problema que resolve** | Tarefas espalhadas em anotações soltas fazem prazos serem esquecidos e dificultam saber o que fazer primeiro. O projeto reúne tudo em um só lugar, destaca o que é urgente ou está atrasado e mostra, com números, como a rotina evolui. |
| **Público-alvo** | Estudantes e profissionais que querem organizar atividades do dia a dia de forma simples, grátis e sem curva de aprendizado. No âmbito acadêmico, também avaliadores e colegas que queiram ler o código como exemplo de um projeto React. |

---

## 2. Tecnologias utilizadas

**Base**

| Tecnologia | Versão | Uso |
|---|---|---|
| **React** | 19.2 | Biblioteca de interface (componentes e *hooks*) |
| **Vite** | 8.2 | Servidor de desenvolvimento e *build* de produção |
| **JavaScript (ES Modules) + JSX** | — | Linguagem do projeto |
| **HTML5** | — | `index.html` (ponto de entrada) e marcação semântica dos componentes |
| **CSS3** | — | Estilização com **CSS Modules** e **variáveis CSS** (*design tokens*) |

**Bibliotecas**

| Biblioteca | Versão | Uso |
|---|---|---|
| `react-router-dom` | 7.18 | Rotas (`createBrowserRouter`), layouts aninhados e rotas protegidas |
| `react-hook-form` | 7.88 | Controle dos formulários |
| `zod` | 3.25 | Regras de validação dos formulários |
| `@hookform/resolvers` | 5.9 | Liga o Zod ao React Hook Form |
| `lucide-react` | 1.34 | Ícones SVG |
| `@fontsource/playfair-display` | 5.3 | Fonte dos títulos (instalada localmente, sem depender de CDN) |
| `@fontsource-variable/public-sans` | 5.3 | Fonte do texto e da interface |

**Ferramentas de desenvolvimento**

- **ESLint 10** (com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`) para análise do código — configuração em `eslint.config.js`.
- `@vitejs/plugin-react` para o suporte a React no Vite.
- **npm** como gerenciador de pacotes e **Visual Studio Code** como editor.

**APIs ou serviços externos:** nenhum. Não há *back-end*: os dados de usuários e tarefas são simulados em `localStorage` por uma camada de serviços (veja a seção 10).

---

## 3. Funcionalidades

**Conta e acesso**
- Cadastro com nome, e-mail, senha (mínimo de 6 caracteres), confirmação de senha e aceite dos termos de uso (lidos em uma janela modal).
- Login com validação de e-mail e senha e mensagem de erro para credenciais inválidas.
- Sessão persistida: ao atualizar a página (F5), a pessoa continua logada.
- Recuperação de senha (fluxo simulado: valida o e-mail e exibe a confirmação de envio).
- Sair da conta pelo menu lateral.
- Páginas privadas protegidas: quem não está logado é redirecionado para o login.

**Tarefas**
- Criar tarefa com título, prioridade (baixa, média, alta, urgente) e prazo opcional.
- Marcar como concluída e reabrir.
- Editar (em janela modal) e excluir, com confirmação antes de apagar.
- Busca por título (ativada a partir de 3 letras).
- Filtros por status (pendentes/concluídas) e por prioridade.
- Ordenação por mais recentes, prazo mais próximo ou prioridade.
- Tarefas com prazo vencido são destacadas como **atrasadas**.

**Painel e análises**
- Painel com saudação, contadores (total, pendentes, concluídas e atrasadas) e as próximas 5 tarefas a vencer.
- Página de *Analytics* com taxa de conclusão, total concluído nos últimos 7 dias, gráfico de barras de tarefas concluídas por dia e distribuição das pendentes por prioridade.

**Experiência**
- Estados de carregamento, erro (com botão para tentar de novo) e lista vazia em todas as telas de dados.
- Página 404 e tela de erro de rota.
- Navegação por teclado, link "Pular para o conteúdo" e leitura por leitores de tela (veja a seção 9).

---

## 4. Páginas

### Públicas (layout com cabeçalho)

| Rota | Arquivo | Finalidade |
|---|---|---|
| `/` | `pages/LandingPage.jsx` | Página inicial: apresenta o produto (hero, funcionalidades, benefícios, chamada para ação e rodapé) e leva ao cadastro. |
| `/about` | `pages/About.jsx` | Sobre a aplicação: objetivo, tecnologias e créditos. |
| `/login` | `pages/LoginPage.jsx` | Entrada na conta (`LoginForm`). |
| `/register` | `pages/Register.jsx` | Criação de conta (`CadastroForm`). |
| `/recuperar-senha` | `pages/RecuperarSenhaPage.jsx` | Pedido de recuperação de senha. |
| `*` (qualquer outra) | `pages/NotFoundPage.jsx` | Página 404 com caminho de volta. |

### Privadas (exigem login; layout com menu lateral)

| Rota | Arquivo | Finalidade |
|---|---|---|
| `/dashboard` | `components/DashboardPage.jsx` | Resumo: contadores e próximas tarefas. |
| `/tasks` | `pages/TasksPage.jsx` | Cadastro, busca, filtro, edição e exclusão de tarefas. |
| `/analytics` | `pages/AnalyticsPage.jsx` | Estatísticas de produtividade. |

> A página do painel (`DashboardPage`) está na pasta `components/`, e não em `pages/`. Funciona normalmente; está registrada em `routes/routeConfig.jsx`.

---

## 5. Componentes

Todos ficam em `src/components/`. Cada um tem seu CSS Module em `src/styles/components/`.

**Estrutura e navegação**

| Componente | Finalidade |
|---|---|
| `PublicLayout` | Moldura das páginas públicas: cabeçalho, *skip link* e área principal. |
| `AuthenticatedLayout` | Moldura das páginas privadas: menu lateral + conteúdo. |
| `Header` | Cabeçalho azul-marinho com a marca e os links (Início, Sobre, Entrar, Criar conta). Muda quando a pessoa está logada. |
| `Sidebar` | Menu das áreas privadas (Painel, Tarefas, Analytics, Sair): barra inferior no celular e coluna lateral no computador. |

**Interface base (reutilizáveis)**

| Componente | Finalidade |
|---|---|
| `Button` | Botão com variantes (`primary`, `secondary`, `ghost`, `danger`, `inverse`), tamanhos (`sm`, `md`, `lg`) e modo só-ícone. |
| `Card` | Contêiner com fundo creme, borda e sombra. |
| `Input` / `Select` | Campos de formulário com rótulo, mensagem de erro e ligação com `aria-*`. |
| `Badge` / `PriorityBadge` | Selo colorido; o segundo traduz a prioridade da tarefa (baixa, média, alta, urgente) em cor e texto. |
| `Modal` | Janela de diálogo acessível: fecha com `Esc`, devolve o foco e bloqueia a rolagem da página. |
| `StatCard` | Cartão de número com ícone (usado no painel e no Analytics). |
| `EmptyState` | Mensagem para listas vazias. |
| `PageStateBoundary` | Decide o que mostrar: "carregando", erro com botão "tentar de novo" ou o conteúdo. |
| `RouteErrorBoundary` | Tela exibida quando ocorre erro em uma rota. |

**Página inicial (landing)**

`LandingHero` (título e chamadas), `LandingFeatures` (quatro funcionalidades), `LandingBenefits` (lista de benefícios), `landingCTA` (faixa final de chamada para ação) e `LandingFooter` (rodapé).

**Autenticação**

| Componente | Finalidade |
|---|---|
| `LoginForm` | Formulário de login com validação (Zod). |
| `CadastroForm` | Formulário de cadastro com confirmação de senha e aceite dos termos. |
| `RecuperarSenhaForm` | Formulário de recuperação de senha. |
| `TermosDeUsoModal` | Exibe os termos de uso em um modal. |

**Tarefas**

| Componente | Finalidade |
|---|---|
| `TaskForm` | Formulário usado para **criar** e para **editar** tarefas. |
| `TaskFilters` | Busca, filtros e ordenação. |
| `TaskList` | Lista de tarefas, com o estado de lista vazia. |
| `TaskCard` | Uma tarefa: concluir/reabrir, editar (modal), excluir (modal de confirmação), prazo e indicação de atraso. |
| `DashboardPage` | Página do painel (contadores e próximas tarefas). |

**Lógica de apoio (fora de `components/`)**

| Arquivo | Finalidade |
|---|---|
| `context/AuthContext.jsx` | Estado global de autenticação: `usuario`, `autenticado`, `carregando`, `login`, `logout`, `cadastrar`. |
| `routes/guards/RequireAuth.jsx` | Protege as rotas privadas. |
| `hooks/useAsync.js` | Base dos *hooks* de leitura: gerencia `dado`, `carregando`, `erro` e `recarregar`. |
| `hooks/useTasks.js` | Lista as tarefas do usuário aplicando busca, filtros e ordenação. |
| `hooks/useCriarTask.js`, `useAtualizarTask.js`, `useExcluirTask.js` | Operações de escrita, com estado de envio e erro. |

---

## 6. Estrutura do projeto

### 6.1 Pasta do estudo (nível externo)

```
Projeto de estudo/
├── .vscode/
│   └── settings.json          # preferência do editor (VS Code)
├── imagens/                   # material visual da identidade Letterlux
├── letterlux-frontend/        # ← APLICAÇÃO (é aqui que se roda o projeto)
├── eoa (28).htm               # página de erro do Microsoft Teams salva do navegador (não é usada)
├── package.json               # dependências instaladas fora da pasta do app (não usado)
├── package-lock.json          # trava de versões do arquivo acima
└── services                   # arquivo vazio, sem conteúdo (não usado)
```

**`imagens/`** reúne o material de referência do design: o logotipo Letterlux em JPG, PNG e SVG (as versões `-FT` são variações do mesmo logotipo), uma prancha de identidade visual (ícone de app, favicon, monograma, mascote e paleta), mockups de landing page e de feed, ilustrações do astronauta na lua e um conjunto de ícones de navegação. As imagens não são importadas pelo código; servem de base visual para o estilo da aplicação.

### 6.2 Aplicação (`letterlux-frontend/`)

```
letterlux-frontend/
├── public/
│   ├── favicon.svg            # ícone da aba do navegador
│   └── icons.svg              # sprite de ícones do template do Vite
├── src/
│   ├── main.jsx               # ponto de entrada: monta o React e importa o CSS global
│   ├── App.jsx                # AuthProvider + rotas
│   ├── assets/                # imagens do template do Vite (não usadas nas telas)
│   ├── components/            # componentes de interface (seção 5)
│   ├── pages/                 # páginas (seção 4)
│   ├── routes/
│   │   ├── AppRoutes.jsx      # cria o roteador (createBrowserRouter)
│   │   ├── routeConfig.jsx    # lista de rotas públicas e privadas
│   │   └── guards/
│   │       └── RequireAuth.jsx  # bloqueia rotas privadas
│   ├── context/
│   │   ├── AuthContext.jsx    # estado e funções de autenticação
│   │   └── AuthStorage.js     # lê/grava o id da sessão no localStorage
│   ├── hooks/                 # useAsync, useTasks, useCriarTask, useAtualizarTask, useExcluirTask
│   ├── services/
│   │   ├── mockStorage.js     # "banco de dados" simulado em localStorage + atraso artificial
│   │   ├── usuarioService.js  # buscar, validar credenciais e criar usuário
│   │   └── tasksService.js    # listar, criar, atualizar e remover tarefas
│   ├── utils/
│   │   └── tasks.js           # formatarPrazo e estaAtrasada
│   └── styles/
│       ├── index.css          # importa tokens e base
│       ├── base.css           # reset, tipografia base, foco e links
│       ├── tokens/            # variáveis CSS: colors, typography, spacing, effects, breakpoint, scrollbar
│       ├── components/        # um *.module.css por componente
│       └── pages/             # um *.module.css por página
├── index.html                 # HTML de entrada (idioma pt-BR, título, favicon)
├── package.json               # dependências e scripts
├── package-lock.json          # versões exatas das dependências
├── vite.config.js             # configuração do Vite (plugin do React)
├── eslint.config.js           # regras do ESLint
├── .oxlintrc.json             # configuração do linter Oxlint (opcional)
├── .gitignore                 # ignora node_modules, dist etc.
└── README.md                  # este arquivo
```

**Como o fluxo funciona:** `main.jsx` → `App.jsx` → `AuthProvider` (guarda quem está logado) → `AppRoutes` → rota escolhida. As páginas pedem dados aos *hooks*; os *hooks* chamam os *services*; os *services* leem e gravam no `localStorage`. Para trocar o armazenamento local por uma API real, só os arquivos de `services/` precisariam mudar.

---

## 7. Instalação e execução

### 7.1 Pré-requisitos

- **Node.js** na versão **20.19 ou superior**, ou **22.12 ou superior** (exigência do Vite 8). Baixe em <https://nodejs.org>.
- **npm** (já vem com o Node.js).
- Um navegador atual (Chrome, Edge, Firefox ou Safari).

Para conferir as versões instaladas:

```bash
node -v
npm -v
```

### 7.2 Instalação das dependências

A pasta `node_modules` **não é enviada** com o projeto. Ela é criada pelo comando abaixo.

1. Descompacte o projeto.
2. Abra o terminal **dentro da pasta `letterlux-frontend`** (a que contém o `package.json` do app).
3. Execute:

```bash
npm install
```

> ⚠️ Rode o `npm install` dentro de `letterlux-frontend/`, e não na pasta de fora (`Projeto de estudo/`).

### 7.3 Configurações necessárias

Nenhuma. O projeto **não usa variáveis de ambiente, arquivo `.env`, banco de dados ou servidor**. Os dados são guardados no próprio navegador.

### 7.4 Executar o projeto

```bash
npm run dev
```

O terminal mostrará o endereço, normalmente **<http://localhost:5173>**. Abra-o no navegador.

### 7.5 Outras informações

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento, com atualização automática. |
| `npm run build` | Gera a versão de produção na pasta `dist/`. |
| `npm run preview` | Serve a pasta `dist/` para conferir o resultado do *build*. |
| `npm run lint` | Executa o ESLint. |

**Usuário de demonstração:** `demo@letterlux.com` / `demo123`. Também é possível criar uma conta nova em `/register`.

**Redefinir os dados de teste:** os dados ficam no `localStorage` do navegador, em chaves iniciadas por `letterlux:`. Para voltar ao estado inicial, abra as ferramentas do navegador (F12) → *Application* (ou *Armazenamento*) → *Local Storage* e apague essas chaves, ou limpe os dados do site.

**Problemas comuns**

- *"vite não é reconhecido"* ou erro de módulo: o `npm install` não foi executado, ou foi executado na pasta errada.
- *Erro de versão do Node:* atualize o Node.js para uma versão listada em 7.1.
- *Porta ocupada:* o Vite escolhe automaticamente outra porta e mostra no terminal.

---

## 8. Responsividade

O projeto foi construído com a abordagem **mobile-first**: o CSS base descreve a tela de celular e as regras `@media (min-width: …)` acrescentam o layout maior.

| Largura | Comportamento |
|---|---|
| **Celular** (até ~520px) | Coluna única; cabeçalho enxuto (o link "Início" some, pois a marca já leva ao início); menu das áreas privadas vira **barra de navegação fixa na parte de baixo**; contadores do painel em 2 colunas; na lista de próximas tarefas, o título ocupa a linha de cima e a prioridade/prazo ficam abaixo. |
| **Tablet** (a partir de 768px) | O menu passa a ser uma **coluna lateral** fixa de 232px com o botão "Sair" no pé; contadores em 4 colunas; campos dos formulários e filtros lado a lado; cartões de funcionalidades em grade de 4 colunas na página inicial. |
| **Computador** (a partir de 1024px) | Conteúdo centralizado, com largura máxima definida por *tokens* (`--container-content`, `--container-max`) para manter linhas de texto confortáveis. |

Técnicas usadas:

- **Grades flexíveis** (`grid` com `minmax(0, 1fr)`) e `flexbox`, que evitam estouro horizontal.
- **Unidades relativas** (`rem`, `%`, `dvh`) em vez de tamanhos fixos para a altura da tela, que no celular muda com a barra do navegador.
- **Áreas seguras** (`env(safe-area-inset-bottom)`) para que a barra inferior não fique sob o recuo de iPhones.
- **Alvos de toque de 44px** em botões de ícone, itens de menu e *checkboxes*.
- `meta viewport` no `index.html` e `text-wrap: balance` nos títulos para evitar linhas órfãs.
- Respeito à preferência do sistema por **menos movimento** (`prefers-reduced-motion`).

As telas foram conferidas em **390px de largura** (celular) e **1280px** (computador), sem barra de rolagem horizontal em nenhuma das páginas.

---

## 9. Decisões de design

### Identidade visual
O visual vem da marca **Letterlux** (astronauta lendo na lua): um fundo **azul-marinho** profundo, detalhes em **dourado** e superfícies em **bege/creme**. Áreas de marca (cabeçalho, menu lateral, hero e chamada final) usam o azul-marinho; as áreas de trabalho usam o bege claro, que cansa menos a vista em uso prolongado.

### Paleta de cores (variáveis CSS em `src/styles/tokens/colors.css`)

| Cor | Hex | Token | Uso |
|---|---|---|---|
| Dourado | `#d9a441` | `--primary` | Botões de ação principal |
| Dourado escuro | `#b8863a` | `--primary-pressed` | Hover/pressionado dos botões dourados |
| Azul-marinho | `#0f1e33` | `--secondary` | Hero, cabeçalho, menu e seções escuras |
| Dourado claro | `#f0c777` | `--accent` | Destaques, marca sobre fundo escuro, anel de foco em áreas escuras |
| Verde suave | `#6fae7f` | `--success` | Concluído / indicadores positivos |
| Vermelho terroso | `#d1495b` | `--danger` | Erros e ações destrutivas |
| Bege claro | `#f4ede0` | `--background` | Fundo das áreas claras |
| Creme | `#fffaf2` | `--surface` | Cards e formulários |
| Branco | `#ffffff` | `--surface-raised` | Modais e campos de formulário |
| Marrom quase preto | `#241f1a` | `--on-surface` | Texto principal e títulos |
| Cinza amarronzado | `#8a8072` | `--on-surface-muted` | Placeholders, ícones e elementos decorativos |
| Bege acinzentado | `#e4d9c8` | `--outline` | Divisores sutis |

**Variações para legibilidade.** Alguns pares da paleta original não atingem o contraste mínimo de 4,5:1 (WCAG AA) quando usados em **texto pequeno**. Para manter o mesmo matiz com leitura confortável, foram criados tokens derivados: `--text-link` (`#8a5f16`, links), `--text-muted` (`#6b6153`, textos secundários), `--danger-text` (`#b02f43`, mensagens de erro) e `--outline-strong` (`#8a8072`, borda de campos, que precisa de 3:1). Texto sobre o verde de sucesso é escuro, e não branco.

### Tipografia
- **Playfair Display** (serifada) nos títulos e números de destaque: transmite o ar editorial da marca Letterlux.
- **Public Sans** (sem serifa) no texto e na interface: clara e legível em tamanhos pequenos.
- Escala de tamanhos de `0.75rem` a `3rem`, definida em tokens. Os números dos cartões usam algarismos alinhados à linha de base (`lining-nums`) e tabulares, para não "dançarem" quando mudam.
- As fontes são instaladas via npm (Fontsource), sem depender de serviços externos.

### Estilização
- **Design tokens** em variáveis CSS (`tokens/`): cores, espaçamentos (escala de 4px), raios, sombras, durações e curvas de animação. Mudar a identidade visual significa editar poucos arquivos.
- **CSS Modules**: cada componente tem seu CSS e os nomes de classe não colidem.
- Estilo **"clay"** (argila): cantos bem arredondados (16 a 32px) e sombras duplas, com luz clara no canto superior esquerdo e sombra bege no inferior direito, que dão aparência macia e tátil aos cartões e botões. Sobre fundos escuros, as sombras viram um sombreado neutro para não criar halo branco.
- Controles padronizados: campos, seletores e botões têm a mesma altura (48px), o que mantém tudo alinhado quando aparecem lado a lado.

### Experiência do usuário
- **Feedback em todos os estados:** carregando, erro (com "tentar de novo"), lista vazia, sucesso e validação no próprio campo, sempre em português.
- **Confirmação antes de excluir** uma tarefa, em modal, com botão de perigo em vermelho.
- **Hierarquia clara:** um botão principal dourado por tela; ações secundárias em contorno.
- **Atraso visível:** prazos vencidos aparecem em vermelho com ícone, e não apenas pela cor.
- **Navegação previsível:** menu inferior no celular e lateral no computador, com o item ativo marcado por cor e fundo.
- **Recuperação de senha** logo abaixo do campo de senha, onde a pessoa a procura.

### Acessibilidade
- Links "Pular para o conteúdo" nos dois layouts.
- Foco visível em todos os elementos interativos e anel de foco adaptado ao fundo (escuro/claro).
- Rótulos (`label`) em todos os campos, mensagens de erro ligadas por `aria-describedby` e `role="alert"`.
- Botões de ícone com `aria-label` que cita a tarefa (por exemplo, "Excluir tarefa: …").
- Modal com `role="dialog"`, `aria-modal`, fechamento por `Esc` e retorno do foco.
- Idioma da página definido como `pt-BR`.

---

## 10. Observações e limitações

- **Projeto de estudo.** A autenticação é **simulada**: usuários e tarefas ficam no `localStorage` do navegador, a senha é guardada **sem criptografia** e os dados não são compartilhados entre navegadores ou computadores. Em um sistema real, isso seria feito por uma API com *back-end* e senhas protegidas.
- A recuperação de senha é demonstrativa: não envia e-mail.
- As chamadas de serviço têm um atraso artificial (200 a 400 ms) para exercitar os estados de carregamento.
- Os dados de demonstração têm prazos de janeiro de 2026; por isso, as duas tarefas iniciais aparecem como atrasadas.

## Autoria

Desenvolvido por **Kauã Felipe** como projeto de estudo em React (SENAC Tec).#   l e t t e r l u x - f r o n t e n d  
 