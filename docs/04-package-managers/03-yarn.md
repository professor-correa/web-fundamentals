# Yarn

## O que é

O **Yarn** foi criado pelo Facebook em 2016, quando o npm era lento e não tinha lockfile. Ele trouxe o `yarn.lock` e instalações em paralelo, e muitas dessas ideias depois foram adotadas pelo próprio npm.

## Versões

| | Yarn Classic (v1) | Yarn Berry (v2 em diante) |
|---|---|---|
| Situação | Só manutenção | Versão atual |
| `node_modules` | Sim | Opcional, com o **Plug'n'Play** |
| Instalação | `npm install -g yarn` | Pelo Corepack |

## Instalação

O jeito recomendado é pelo **Corepack**, que gerencia versões de Yarn e pnpm por projeto:

```bash
npm install -g corepack   # nas versões novas do Node, o Corepack não vem junto
corepack enable
yarn -v
```

## Plug'n'Play

No modo PnP, o Yarn não cria a pasta `node_modules`. Ele gera um arquivo `.pnp.cjs` que diz ao Node onde está cada pacote. A instalação fica mais rápida e o projeto, menor, mas algumas ferramentas ainda não são compatíveis. Para usar o modo tradicional, crie um `.yarnrc.yml` com:

```yaml
nodeLinker: node-modules
```

## Comandos

| npm | Yarn |
|---|---|
| `npm install` | `yarn` |
| `npm install pacote` | `yarn add pacote` |
| `npm install -D pacote` | `yarn add -D pacote` |
| `npm uninstall pacote` | `yarn remove pacote` |
| `npm run dev` | `yarn dev` |
| `npx pacote` | `yarn dlx pacote` |

## Referências

- [Yarn Docs](https://yarnpkg.com/getting-started)
- [Plug'n'Play](https://yarnpkg.com/features/pnp)
- [Corepack](https://github.com/nodejs/corepack)
