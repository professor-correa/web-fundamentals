# Módulo 4 — Gerenciadores de pacotes

Leia nesta ordem:

1. [O que é um gerenciador de pacotes](01-what-is-a-package-manager.md)
2. [npm](02-npm.md)
3. [Yarn](03-yarn.md)
4. [pnpm](04-pnpm.md)
5. [Bun](05-bun.md)
6. [Comparação](06-comparison.md)

## Exemplo

[`examples/04-package-managers/demo-project`](../../examples/04-package-managers/demo-project) — instale e rode com cada gerenciador.

## Exercícios

1. Instale o projeto de exemplo com os quatro gerenciadores e compare o tempo e o lockfile gerado.
2. Rode `du -sh node_modules` depois de cada instalação e compare o tamanho.
3. Mude a versão do `picocolors` para `~1.0.0`, rode `npm install` e veja o que mudou no `package-lock.json`.
4. Crie um projeto com `npm init -y`, adicione um script `hello` que imprime seu nome e rode com `npm run hello`.
