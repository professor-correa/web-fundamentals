# Projeto de exemplo

Um projeto pequeno com uma dependência ([picocolors](https://github.com/alexeyraspopov/picocolors)) para testar cada gerenciador.

## Teste com cada um

```bash
cd examples/04-package-managers/demo-project

npm install && npm start
yarn && yarn start
pnpm install && pnpm start
bun install && bun run start
```

O script mostra qual gerenciador está rodando ele.

Depois de cada teste, veja qual lockfile foi criado e apague `node_modules` e o lockfile antes de testar o próximo:

```bash
rm -rf node_modules package-lock.json yarn.lock pnpm-lock.yaml bun.lock
```
