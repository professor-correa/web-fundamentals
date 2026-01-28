# Branches e merge

## O que é uma branch

Uma **branch** é uma linha de desenvolvimento independente. Você cria uma branch para cada funcionalidade ou correção, trabalha nela e, quando está pronta, junta com a `main`.

```
main     ●───●───────────●   ← merge
              \         /
feat/login     ●───●───●
```

## Passo a passo

```bash
git switch -c feat/login      # cria a branch e entra nela
# ... edita arquivos ...
git add .
git commit -m "feat(login): add login form"

git switch main               # volta para a main
git merge feat/login          # traz as mudanças da branch
git branch -d feat/login      # apaga a branch que já foi juntada
```

## Comandos

| Comando | O que faz |
|---|---|
| `git branch` | Lista as branches |
| `git switch nome` | Muda de branch |
| `git switch -c nome` | Cria e muda para a branch |
| `git merge nome` | Junta a branch na atual |
| `git branch -d nome` | Apaga a branch |

## Conflitos

Quando duas branches mudam a mesma linha, o Git não sabe qual escolher e marca o arquivo:

```
<<<<<<< HEAD
<h1>Bem-vindo</h1>
=======
<h1>Olá, aluno</h1>
>>>>>>> feat/titulo
```

Para resolver:

1. Abra o arquivo e escolha o que fica (ou combine os dois).
2. Apague as marcações `<<<<<<<`, `=======` e `>>>>>>>`.
3. `git add arquivo`
4. `git commit`

## Nomes de branch

Um padrão comum é `tipo/descricao`:

- `feat/carrinho-de-compras`
- `fix/erro-no-login`
- `docs/readme-instalacao`

## Referências

- [Pro Git — Branches em poucas palavras](https://git-scm.com/book/pt-br/v2/Branches-no-Git-Branches-em-poucas-palavras)
- [Learn Git Branching (interativo)](https://learngitbranching.js.org/?locale=pt_BR)
