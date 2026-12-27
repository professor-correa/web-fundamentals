# Bun

## O que é

O **Bun** é mais que um gerenciador de pacotes: é um **runtime** de JavaScript (como o Node.js) com várias ferramentas embutidas.

| Ferramenta | Substitui |
|---|---|
| Runtime | Node.js |
| Gerenciador de pacotes | npm, Yarn, pnpm |
| Bundler | Vite, Webpack |
| Test runner | Jest, Vitest |

Ele é escrito em Zig e usa o motor JavaScriptCore (o mesmo do Safari). O foco é velocidade: o `bun install` costuma ser bem mais rápido que os outros gerenciadores.

## Instalação

```bash
# macOS e Linux
curl -fsSL https://bun.sh/install | bash

# Windows
powershell -c "irm bun.sh/install.ps1 | iex"
```

## Comandos

| npm | Bun |
|---|---|
| `npm install` | `bun install` |
| `npm install pacote` | `bun add pacote` |
| `npm install -D pacote` | `bun add -d pacote` |
| `npm uninstall pacote` | `bun remove pacote` |
| `npm run dev` | `bun run dev` |
| `npx pacote` | `bunx pacote` |
| `node index.js` | `bun index.js` |

## Só o gerenciador

Dá para usar o `bun install` num projeto Node comum só pela velocidade e continuar rodando o projeto com `node`. O Bun lê o mesmo `package.json` e gera o `bun.lock`.

## Referências

- [Bun Docs](https://bun.sh/docs)
- [bun install](https://bun.sh/docs/cli/install)
