# pnpm

## O que é

O **pnpm** (performant npm) resolve um problema do npm e do Yarn: se você tem 10 projetos com React, o React é baixado e guardado 10 vezes.

## Como funciona

1. Todos os pacotes ficam num **store global**, uma única vez por versão.
2. O `node_modules` de cada projeto aponta para o store com **hard links** e **symlinks**.
3. Resultado: instalações muito mais rápidas e gigabytes de disco economizados.

```
~/.pnpm-store/  ← react@19 guardado uma vez
   ↑      ↑
projeto-a  projeto-b   ← os dois apontam para a mesma cópia
```

## node_modules estrito

No npm, seu código consegue importar pacotes que você **não** declarou no `package.json`, só porque outra dependência os instalou. Isso se chama **dependência fantasma** e quebra quando essa outra dependência muda.

No pnpm, só é possível importar o que está declarado. Mais seguro e previsível.

## Instalação

```bash
npm install -g pnpm
# ou
corepack enable pnpm
```

## Comandos

| npm | pnpm |
|---|---|
| `npm install` | `pnpm install` |
| `npm install pacote` | `pnpm add pacote` |
| `npm install -D pacote` | `pnpm add -D pacote` |
| `npm uninstall pacote` | `pnpm remove pacote` |
| `npm run dev` | `pnpm dev` |
| `npx pacote` | `pnpm dlx pacote` |

## Workspaces

O pnpm é muito usado em **monorepos** (vários pacotes num repositório só). Basta um `pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

## Referências

- [pnpm Docs](https://pnpm.io/pt/motivation)
- [Por que o pnpm usa symlinks](https://pnpm.io/symlinked-node-modules-structure)
- [Workspaces](https://pnpm.io/workspaces)
