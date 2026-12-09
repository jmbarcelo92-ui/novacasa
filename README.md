# Nova Casa: protótipo do novo site

Protótipo do novo site da Nova Casa Imobiliária & Construtora (Caçador, SC), feito para apresentação. Os imóveis, valores e contatos são fictícios.

Feito com Next.js e Tailwind, e publicado como site estático no GitHub Pages.

## Rodar no computador

```bash
npm install
npm run dev
```

Depois é só abrir http://localhost:3000.

## Publicar

Cada push na branch `main` gera o site de novo e publica no GitHub Pages, pelo workflow `.github/workflows/deploy.yml`.

## O que mudar antes de usar de verdade

- Números de WhatsApp em `src/lib/config.ts`
- Imóveis em `src/lib/data.ts`. Na versão final eles vêm de um banco de dados (Supabase).
