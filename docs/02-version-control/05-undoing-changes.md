# Desfazendo mudanças

## Qual comando usar

| Situação | Comando |
|---|---|
| Descartar mudanças de um arquivo que não foi para a staging | `git restore arquivo` |
| Tirar um arquivo da staging, mantendo as mudanças | `git restore --staged arquivo` |
| Corrigir a mensagem ou incluir algo no último commit | `git commit --amend` |
| Desfazer um commit que já foi enviado | `git revert <hash>` |
| Voltar o último commit, mantendo as mudanças nos arquivos | `git reset --soft HEAD~1` |
| Guardar mudanças para depois, sem commitar | `git stash` |

## revert x reset

- **`git revert`** cria um **novo commit** que desfaz o anterior. A história continua intacta. É o seguro para commits que já estão no GitHub.
- **`git reset`** **apaga** commits da história. Use só em commits que ainda não foram enviados.

## stash

Útil quando você está no meio de algo e precisa trocar de branch:

```bash
git stash          # guarda as mudanças
git switch main    # resolve outra coisa
git switch -       # volta para a branch anterior
git stash pop      # traz as mudanças de volta
```

## Cuidado

`git reset --hard` e `git push --force` apagam trabalho de forma permanente. Antes de usar, confirme com `git status` e `git log` o que vai ser perdido.

## Referências

- [Pro Git — Desfazendo coisas](https://git-scm.com/book/pt-br/v2/Fundamentos-de-Git-Desfazendo-coisas)
- [Atlassian — Desfazendo mudanças](https://www.atlassian.com/br/git/tutorials/undoing-changes)
