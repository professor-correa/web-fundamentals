# GitHub

## Principais recursos

| Recurso | O que é |
|---|---|
| **Repository** | Onde fica o código, com README, issues e histórico |
| **Issues** | Lista de bugs, tarefas e ideias |
| **Pull Request (PR)** | Pedido para juntar uma branch na outra, com revisão |
| **Fork** | Cópia de um repositório de outra pessoa na sua conta |
| **Actions** | Automação (CI/CD) a cada push ou PR |
| **Pages** | Hospedagem grátis de sites estáticos |
| **Projects** | Quadro de tarefas estilo kanban |

## Passo a passo: fluxo com Pull Request

1. Crie uma branch: `git switch -c feat/contato`
2. Faça os commits.
3. Envie a branch: `git push -u origin feat/contato`
4. No GitHub, clique em **Compare & pull request**.
5. Escreva o título e a descrição explicando **o que** e **por que**.
6. Alguém revisa, comenta e aprova.
7. Clique em **Merge pull request**.
8. Atualize sua `main` local: `git switch main && git pull`

## Contribuindo com open source

1. Faça um **fork** do projeto.
2. Clone o seu fork.
3. Crie uma branch, faça a mudança e envie para o seu fork.
4. Abra um PR do seu fork para o repositório original.

## GitHub Actions

Workflows ficam em `.github/workflows/`. Este repositório tem um de verdade em [`.github/workflows/check.yml`](../../.github/workflows/check.yml), que confere a sintaxe dos exemplos a cada push e PR.

```yaml
name: Check
on: [push, pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: node --check examples/01-internet/http-server.js
```

## GitHub CLI

```bash
gh auth login
gh repo create meu-projeto --public --source . --push
gh pr create --title "feat: add contact page" --body "Adiciona a página de contato"
gh pr list
gh pr merge 1 --merge
```

## Referências

- [GitHub Docs](https://docs.github.com/pt)
- [GitHub Flow](https://docs.github.com/pt/get-started/using-github/github-flow)
- [GitHub Actions — Início rápido](https://docs.github.com/pt/actions/writing-workflows/quickstart)
- [GitHub CLI](https://cli.github.com/manual/)
