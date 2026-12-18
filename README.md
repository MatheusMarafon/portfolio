# Portfólio — Matheus Marafon

SPA em React + Vite + Tailwind, bilíngue (pt/en), com fundo 3D (Three.js), terminal e chatbot interativos.

**Online:** https://matheusmarafon.github.io/portfolio/

## Rodando
```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm test         # vitest (paridade pt/en + contexto de idioma)
npm run build
npm run deploy   # publica no GitHub Pages
```

## Decisões técnicas
- **Performance:** Three.js, chatbot e terminal são carregados sob demanda (`React.lazy`), e o bundle é dividido em chunks (`three`, `motion`, `vendor`).
- **Acessibilidade:** o fundo 3D respeita `prefers-reduced-motion`.
- **i18n:** todo o texto fica em `src/translations.js`; um teste garante que `pt` e `en` têm a mesma estrutura.
- **CI:** GitHub Actions roda testes e build a cada push/PR.

As páginas `public/demo_*.html` são demonstrações simuladas dos projetos; o código real está nos repositórios linkados em cada card.
