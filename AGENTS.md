# Mate

Mate é uma surpresa romântica interativa para Kaho. A aplicação usa Next.js com React, App Router, TypeScript estrito, Tailwind CSS e ESLint. Use npm para gerenciar dependências.

## Estrutura

- `src/app/page.tsx` define a rota `/` como componente cliente. O estado local controla três etapas e volta ao início ao recarregar. Crie novas rotas dentro de `src/app/`.
- `src/app/layout.tsx` define o idioma padrão (`en`) e os metadados (`noindex, nofollow`). Isso não restringe o acesso à página.
- `src/app/globals.css` carrega o Tailwind, as fontes locais via Fontsource e as animações. Os efeitos de movimento e os confetes de `canvas-confetti` respeitam a preferência por movimento reduzido.
- `public/` contém a carta (`letter.svg`) e as pétalas de fundo (`petals.svg`). O ícone da página fica em `src/app/icon.svg`.
- `next.config.ts`, `tsconfig.json` e `eslint.config.mjs` configuram o framework, o compilador e o lint.

## Comandos na raiz

- `npm ci` instala as versões do arquivo de lock.
- `npm run dev` inicia o ambiente de desenvolvimento.
- `npm run lint` verifica o código com ESLint.
- `npx next typegen && npx tsc --noEmit` gera os tipos das rotas e verifica o TypeScript.
- `npm run build` gera a versão de produção e `npm start` a serve localmente.
- Ainda não há suíte automatizada. Para testar com o servidor ativo, execute `curl -f http://localhost:3000/` em outro terminal e confira a página e as rotas alteradas no navegador.

Para verificar a surpresa no celular e no computador, clique em “Continue” e depois em “I’m ready”. Confira o indicador de progresso, a mensagem em inglês, português brasileiro e japonês e os efeitos de confetes e corações. Repita com movimento reduzido e confira se a mensagem continua legível sem as animações.

Após alterações importantes, execute obrigatoriamente `npm run lint` e `npm run build`. Corrija as falhas e repita as verificações. Informe qualquer impedimento.

## Convenções

- Antes de editar, consulte `git status` e leia os arquivos relevantes. Sempre preserve os arquivos existentes, inclusive a licença e as alterações locais. Faça edições pontuais sem descartar trabalho alheio.
- Use diretamente este AGENTS.md para as instruções do Codex.
- Use PascalCase para componentes, camelCase para funções e variáveis e `@/*` para importações a partir de `src/`.
- Prefira componentes de servidor. Use `"use client"` quando precisar de estado interativo ou APIs do navegador.
- Prefira classes do Tailwind para estilos locais. Mantenha o TypeScript estrito e evite `any`.
- Atualize `package-lock.json` pelo npm ao alterar dependências. Não versione segredos nem arquivos de ambiente locais.
