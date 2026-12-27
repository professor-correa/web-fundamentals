# O que é um gerenciador de pacotes

## O problema

Quase todo projeto usa código de outras pessoas: um framework, uma biblioteca de datas, um formatador. Baixar cada um na mão, controlar as versões e atualizar tudo seria impraticável.

## A solução

Um **gerenciador de pacotes** baixa, instala, atualiza e remove essas dependências por você. No JavaScript, os pacotes ficam no **registro do npm** ([npmjs.com](https://www.npmjs.com)), com mais de 3 milhões de pacotes.

## Peças principais

| Peça | O que é |
|---|---|
| **package.json** | A "identidade" do projeto: nome, scripts e dependências |
| **node_modules/** | Pasta onde os pacotes são instalados. Nunca vai para o Git |
| **Lockfile** | Registra a versão **exata** de cada pacote instalado |
| **Registro** | O servidor de onde os pacotes são baixados |

## dependencies x devDependencies

| | `dependencies` | `devDependencies` |
|---|---|---|
| Para que | O app precisa para rodar | Só para desenvolver |
| Exemplos | `react`, `express` | `vite`, `eslint`, `typescript` |
| Instalar | `npm install react` | `npm install -D vite` |

## Versionamento semântico (SemVer)

Toda versão segue o formato `MAJOR.MINOR.PATCH`:

```
  2  .  4  .  1
  │     │     └── PATCH: correção de bug, compatível
  │     └──────── MINOR: novidade, compatível
  └────────────── MAJOR: mudança que pode quebrar seu código
```

No `package.json`, os símbolos dizem quais atualizações são aceitas:

| Escrito | Aceita | Exemplo para `2.4.1` |
|---|---|---|
| `2.4.1` | Só essa versão | `2.4.1` |
| `~2.4.1` | Novos PATCH | até `2.4.x` |
| `^2.4.1` | Novos MINOR e PATCH | até `2.x.x` |

## Por que o lockfile importa

O `^2.4.1` pode instalar `2.4.1` hoje e `2.9.0` daqui a um mês. O lockfile trava a versão exata, para que todo mundo da equipe e o servidor instalem **exatamente** a mesma coisa. Por isso ele **sempre** vai para o Git.

## Os quatro principais

| | Lançamento | Lockfile |
|---|---|---|
| **npm** | 2010 | `package-lock.json` |
| **Yarn** | 2016 | `yarn.lock` |
| **pnpm** | 2017 | `pnpm-lock.yaml` |
| **Bun** | 2022 | `bun.lock` |

## Referências

- [npm Docs — O que é o npm](https://docs.npmjs.com/about-npm)
- [Semantic Versioning](https://semver.org/lang/pt-BR/)
- [npm SemVer Calculator](https://semver.npmjs.com/)
