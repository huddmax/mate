# Mate

Este repositório é a base da aplicação web Mate. A primeira versão contém a página inicial do Next.js com React, App Router, TypeScript estrito, Tailwind CSS e ESLint. Use npm para gerenciar dependências.

## Estrutura

- `src/app/page.tsx` define a rota `/`. Crie novas rotas dentro de `src/app/`.
- `src/app/layout.tsx` define o layout raiz e importa `globals.css`, que carrega o Tailwind e os estilos globais.
- `public/` contém arquivos estáticos.
- `next.config.ts`, `tsconfig.json` e `eslint.config.mjs` configuram o framework, o compilador e o lint.

## Comandos na raiz

- `npm ci` instala as versões do arquivo de lock.
- `npm run dev` inicia o ambiente de desenvolvimento.
- `npm run lint` verifica o código com ESLint.
- `npx next typegen && npx tsc --noEmit` gera os tipos das rotas e verifica o TypeScript.
- `npm run build` gera a versão de produção e `npm start` a serve localmente.
- Ainda não há suíte automatizada. Para testar com o servidor ativo, execute `curl -f http://localhost:3000/` em outro terminal e confira a página e as rotas alteradas no navegador.

Após alterações importantes, execute obrigatoriamente `npm run lint` e `npm run build`. Corrija as falhas e repita as verificações. Informe qualquer impedimento.

## Convenções

- Antes de editar, consulte `git status` e leia os arquivos relevantes. Sempre preserve os arquivos existentes, inclusive a licença e as alterações locais. Faça edições pontuais sem descartar trabalho alheio.
- Use diretamente este AGENTS.md para as instruções do Codex.
- Use PascalCase para componentes, camelCase para funções e variáveis e `@/*` para importações a partir de `src/`.
- Prefira componentes de servidor. Use `"use client"` quando precisar de estado interativo ou APIs do navegador.
- Prefira classes do Tailwind para estilos locais. Mantenha o TypeScript estrito e evite `any`.
- Atualize `package-lock.json` pelo npm ao alterar dependências. Não versione segredos nem arquivos de ambiente locais.
