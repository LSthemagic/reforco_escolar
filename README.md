# Project Name

Reforço Escolar — Aplicação Single-Page para apresentação e prototipação de componentes UI e experiências educativas.

---

# Problem

Sistemas simples de reforço escolar e protótipos educacionais frequentemente sofrem com dois problemas práticos: falta de um kit de componentes reutilizáveis voltado à experiência do aluno, e dificuldade para iterar rapidamente na interface durante validações pedagógicas. Neste repositório o foco é provar e consolidar uma UI/UX para páginas de reforço escolar (apresentação de conteúdos, overlays modais, cartas de conteúdo e controles), com atenção a acessibilidade, performance de desenvolvimento e composição de componentes.

Contexto técnico: é uma aplicação front-end moderna construída com React + Vite, otimizada para iterações rápidas e bundling eficiente. O domínio exige componentes previsíveis, estados controlados e separação clara entre apresentação e lógica de dados — mesmo quando o back-end é apenas simulado ou está em desenvolvimento paralelo.

Desafios neste domínio:
- manter componentes pequenos, testáveis e acessíveis;
- suportar temas (ex.: modo escuro) e overlays sem quebrar a navegação;
- iterar rápido com builds rápidos (dev feedback loop);
- organizar a base de código para que designers e engenheiros possam colaborar sem atrito.

---

# Solution

A solução aqui é uma SPA componente-first que expõe páginas e uma pequena biblioteca de UI usada para prototipação e validação de UX pedagógica. Principais pontos da abordagem:

- Arquitetura de componentes: componentes isolados e composáveis (ex.: botões, cards, overlays) com classes utilitárias e variantes (usando `class-variance-authority` + `clsx`).
- Ferramentas de desenvolvimento: Vite para dev server rápido e builds pequenos, Tailwind CSS para estilos utilitários e consistência visual sem CSS customizado massivo.
- Acessibilidade e visual: padrões simples (foco visível, uses semantic HTML) e componentes de overlay (`DarkVeil`) que preservam estado e controlam scroll.
- Trade-offs: optamos por uma arquitetura front-end simples (sem backend embutido) para priorizar iteração visual e usabilidade. Quando necessário, integra-se com APIs REST/GraphQL externas via fetch/clients dedicados.

Decisões técnicas importantes:
- React 19 — compatibilidade com ecossistema atual e hooks modernos.
- Vite — tempo de desenvolvimento reduzido e HMR rápido.
- Tailwind CSS — velocidade de layout e consistência sem CSS customizado extenso.
- Organização por domínio em `src/components` e helpers em `src/lib` para facilitar testes unitários e revisão de código.

---

# Architecture

Cliente (SPA)
↓
API (opcional / externa)
↓
Core Services (client-side state, composition)
↓
Database / Cache (browser: localStorage / indexedDB / service worker cache)
↓
External Providers (conteúdo educacional, analytics)

Papel de cada componente:
- Client: `src/*` — a SPA entregue ao navegador. Responsável por renderizar páginas, gerenciar rotas (se aplicável) e composição de componentes.
- API: ponto de integração com serviços de conteúdo (podem ser simulados). O projeto está preparado para trocar fetch direto por um client.
- Core Services: utilitários em `src/lib/utils.js` que encapsulam transformações de dados, formatação e funções puras reutilizáveis.
- Database / Cache: estratégia leve no cliente — o projeto é compatível com adição de caching via `localStorage` ou `IndexedDB` para persistência offline simples.
- External Providers: bibliotecas como `ogl` (WebGL) ou ícones (`lucide-react`) são tratadas como provedores de apresentação.

Diagrama simples (representação textual):

Client
↓
API
↓
Core Services
↓
Database / Cache
↓
External Providers

---

# Tech Stack

- React 19 — estabilidade e paradigma de componentes; bom para composição e testes.
- Vite — bundler / dev server com HMR rápido, reduz tempo de iteração.
- Tailwind CSS — sistema utilitário que permite prototipação visual consistente e produção de estilos compactos.
- `class-variance-authority` + `clsx` — para gerenciar variantes de componentes e classes condicionalmente.
- `lucide-react` — biblioteca de ícones leve e personalizável.
- `ogl` — utilitário WebGL usado para experimentos visuais quando necessário.

Por que essas escolhas:
- foco em velocidade de desenvolvimento, componentes reutilizáveis e builds pequenos; o conjunto acima prioriza produtividade de engenheiros e designers.

---

# Features

- Kit de componentes reutilizáveis (botões, cards, overlays).
- `DarkVeil` — overlay controlado para modais e interações focadas.
- Design responsivo com utilitários Tailwind.
- Estrutura de projeto voltada a prototipação rápida e fácil substituição do backend.
- Scripts de desenvolvimento (`dev`, `build`, `preview`) para cycles rápidos.

---

# Installation

Clone e rode localmente:

```bash
git clone https://github.com/SEU_USUARIO/reforco_escolar.git
cd reforco_escolar
npm install
npm run dev
```

Abrir `http://localhost:5173` (padrão Vite).

---

# Environment Variables

Variáveis padrão (nenhuma obrigatória nesta versão front-end). Recomendações para integração com back-end:

- `PUBLIC_API_URL` — URL base para chamadas de API (ex.: `https://api.example.com`).
- `NODE_ENV` — `development` | `production`.

Se você adicionar autenticação ou integração com provedores externos, documente aqui as chaves e permissões necessárias.

---

# Usage

Fluxo básico de uso para desenvolvimento e prototipação:

1. Rodar `npm run dev` e iterar na UI (HMR).
2. Implementar/ajustar componentes em `src/components`.
3. Colocar utilitários puramente funcionais em `src/lib` para facilitar testes.

Endpoint/Integração (exemplo): a SPA faz requisições a um endpoint REST configurado via `PUBLIC_API_URL` para buscar conteúdos/lessons e renderizá-los como `cards`.

---

# Example Request / Response

Exemplo de chamada que a UI poderia fazer para carregar uma listagem de aulas:

Request:

```http
GET /api/lessons?page=1&limit=10
Host: {{PUBLIC_API_URL}}
Accept: application/json
```

Response (200):

```json
{
  "data": [
    {
      "id": "lesson-01",
      "title": "Frações — conceitos básicos",
      "summary": "Exercícios guiados e exemplos visuais",
      "duration": 12
    },
    {
      "id": "lesson-02",
      "title": "Operações com números inteiros",
      "summary": "Reforço com problemas passo-a-passo",
      "duration": 18
    }
  ],
  "meta": { "page": 1, "limit": 10, "total": 42 }
}
```

O front-end consome esse JSON e gera instâncias de `Card` dentro da página principal.

---

# Project Structure

- [src/](src) — código fonte da aplicação
  - [App.jsx](src/App.jsx) — componente root da aplicação
  - [main.jsx](src/main.jsx) — bootstrap do React + Vite
  - [index.css](src/index.css) — pontos de entrada dos estilos (Tailwind)
  - [components/](src/components) — páginas e componentes UI
    - [ReforcoEscolarPage.jsx](src/components/ReforcoEscolarPage.jsx) — página principal de exemplo
    - [DarkVeil.jsx](src/components/DarkVeil.jsx) — componente de overlay
    - [ui/button.jsx](src/components/ui/button.jsx) — botão reutilizável
    - [ui/card.jsx](src/components/ui/card.jsx) — cartão de conteúdo
  - [lib/utils.js](src/lib/utils.js) — funções utilitárias e helpers

Essa organização prioriza a clareza entre `components` (presentational) e `lib` (lógica pura/utilitários).

---

# Future Improvements

- Adicionar testes unitários e de integração (Jest/React Testing Library).
- Introduzir Storybook para catalogar componentes e facilitar revisão com designers.
- Implementar um pequeno backend mock (MSW ou JSON Server) para fluxos de integração locais.
- Polir estratégias de caching e persistência offline (service worker + workbox).
- Adoção de um sistema de design tokens e theming mais robusto para suportar branding múltiplo.

---

# Contributing

Contribuições são bem-vindas. Sugestão de fluxo:

1. Fork do repositório.
2. Criar branch de feature: `feat/<area>-descrição`.
3. Abrir pull request com descrição técnica e screenshots quando necessário.
4. Usar PRs pequenos e focados para facilitar revisão.

Documente breaking changes e decisões arquiteturais no corpo do PR.