# Comparação

## Comandos lado a lado

| Ação | npm | Yarn | pnpm | Bun |
|---|---|---|---|---|
| Instalar tudo | `npm install` | `yarn` | `pnpm install` | `bun install` |
| Adicionar | `npm install x` | `yarn add x` | `pnpm add x` | `bun add x` |
| Adicionar (dev) | `npm install -D x` | `yarn add -D x` | `pnpm add -D x` | `bun add -d x` |
| Remover | `npm uninstall x` | `yarn remove x` | `pnpm remove x` | `bun remove x` |
| Rodar script | `npm run dev` | `yarn dev` | `pnpm dev` | `bun run dev` |
| Executar sem instalar | `npx x` | `yarn dlx x` | `pnpm dlx x` | `bunx x` |
| Instalação para CI | `npm ci` | `yarn install --immutable` | `pnpm install --frozen-lockfile` | `bun install --frozen-lockfile` |

## Características

| | npm | Yarn | pnpm | Bun |
|---|---|---|---|---|
| Vem com o Node | Sim | Não | Não | Não |
| Velocidade | Boa | Boa | Muito boa | Excelente |
| Uso de disco | Alto | Baixo com PnP | Muito baixo | Baixo |
| Bloqueia dependência fantasma | Não | Com PnP | Sim | Não |
| Monorepo | Workspaces | Workspaces | Workspaces | Workspaces |

## Qual usar

- **npm**: para começar. Já vem instalado e todo tutorial usa.
- **pnpm**: projetos grandes, monorepos e quem quer economizar disco.
- **Yarn**: projetos que já usam. Muito comum em empresas.
- **Bun**: quem quer velocidade máxima e está começando um projeto novo.

## Regra de ouro

Use **um só** gerenciador por projeto. Misturar gera lockfiles diferentes e versões diferentes em cada máquina. O campo `packageManager` no `package.json` deixa isso explícito:

```json
{
  "packageManager": "pnpm@10.0.0"
}
```

## Referências

- [npm](https://docs.npmjs.com/) · [Yarn](https://yarnpkg.com/) · [pnpm](https://pnpm.io/) · [Bun](https://bun.sh/docs)
- [pnpm — Benchmarks](https://pnpm.io/benchmarks)
