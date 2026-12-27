# Módulo 2 — Controle de versão (Git)

Leia nesta ordem:

1. [O que é controle de versão](01-what-is-version-control.md)
2. [Instalação e configuração](02-setup.md)
3. [Fluxo básico](03-basic-workflow.md)
4. [Branches e merge](04-branches-and-merge.md)
5. [Desfazendo mudanças](05-undoing-changes.md)
6. [Bons commits](06-good-commits.md)

## Exemplo

O script cria um repositório de treino e percorre o fluxo básico, branches, merge e revert:

```bash
bash examples/02-version-control/practice.sh /tmp/git-practice
```

## Exercícios

1. Crie um repositório, faça 3 commits seguindo o Conventional Commits e mostre o `git log --oneline`.
2. Crie duas branches que alteram a mesma linha, faça o merge e resolva o conflito.
3. Use `git stash` para trocar de branch no meio de uma alteração.
4. Complete os níveis "Introduction Sequence" do [Learn Git Branching](https://learngitbranching.js.org/?locale=pt_BR).
