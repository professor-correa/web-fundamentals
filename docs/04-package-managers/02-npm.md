# npm

## O que é

O **npm** (Node Package Manager) é o gerenciador padrão do JavaScript. Ele já vem instalado com o Node.js.

```bash
node -v
npm -v
```

## Passo a passo: criando um projeto

```bash
mkdir meu-projeto && cd meu-projeto
npm init -y                    # cria o package.json
npm install picocolors         # instala uma dependência
npm install -D nodemon         # instala uma dependência de desenvolvimento
```

## package.json

```json
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "picocolors": "^1.1.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.9"
  }
}
```

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala tudo do `package.json` |
| `npm install pacote` | Adiciona uma dependência |
| `npm install -D pacote` | Adiciona uma dependência de desenvolvimento |
| `npm uninstall pacote` | Remove |
| `npm update` | Atualiza dentro das faixas do SemVer |
| `npm outdated` | Lista o que tem versão nova |
| `npm run nome` | Roda um script do `package.json` |
| `npm start` / `npm test` | Atalhos para os scripts `start` e `test` |
| `npm ci` | Instalação limpa e exata a partir do lockfile (ideal para CI) |
| `npm audit` | Procura vulnerabilidades conhecidas |
| `npx pacote` | Executa um pacote sem instalar |

## npx

Executa um pacote direto do registro, sem instalar no projeto. Muito usado para criar projetos:

```bash
npx create-vite@latest meu-app
npx serve .
```

## Referências

- [npm Docs](https://docs.npmjs.com/)
- [npm CLI — Comandos](https://docs.npmjs.com/cli/v11/commands)
- [package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json)
