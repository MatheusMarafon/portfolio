# Portfólio — Matheus Marafon

Portfólio profissional em **React 18 + Vite + Tailwind CSS 3**. Site em português do Brasil, escuro, responsivo e acessível.

**Online:** https://matheusmarafon.github.io/portfolio/

## Rodando
```bash
npm install
npm run dev       # http://localhost:5173/portfolio/
npm test          # vitest + Testing Library
npm run build
npm run deploy    # publica no GitHub Pages
```

## Como editar o conteúdo
Todo o texto vive em `src/data/`; os componentes só renderizam.

| Arquivo | Conteúdo |
|---|---|
| `profile.js` | nome, cargo, links, sobre mim, resumo do hero |
| `skills.js` | tecnologias por categoria |
| `projects.js` | projetos em destaque e demais projetos |
| `experience.js` | experiência, formação, certificados, trilhas |
| `chatbot.js` | opções e respostas do chat |

Campos `null` (como `linkedin`, `result` ou `image`) não aparecem no site. Veja `PENDENCIAS.md` para o que falta preencher.

## Estrutura
```
src/
  data/                 conteúdo
  hooks/useReveal.js    entrada leve ao rolar
  components/
    ui/                 Container, Section, Button, Card, Tag
    sections/           Hero, About, Skills, Projects, Experience, Contact, Footer
    Nav, ProjectCard, Chatbot, Terminal
```

## Design system
Cores e fontes ficam em `tailwind.config.js` (`bg`, `surface`, `fg`, `muted`, `accent`, `sky`, `line`; Fraunces + Inter). Componentes não usam valores soltos.

## Decisões
- **Performance:** chat e terminal carregam sob demanda (`React.lazy`); sem imagens pesadas; apenas 2 famílias de fonte.
- **Acessibilidade:** HTML semântico, foco visível, menu mobile com `aria-expanded`, `prefers-reduced-motion` respeitado, contraste AA.
- **SEO:** Open Graph e Twitter card com `og.png` 1200×630 (fonte em `scripts/og.html`), JSON-LD, `robots.txt` e `sitemap.xml`.
- **Idioma:** apenas pt-BR. A versão bilíngue (pt/en) está no histórico do git.
- **Modo claro:** não implementado de propósito; a identidade é escura.
- **CI:** GitHub Actions roda testes e build a cada push e PR.

As páginas `public/demo_*.html` são demonstrações simuladas.
