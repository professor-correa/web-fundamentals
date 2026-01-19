# O que é controle de versão

## O problema

Sem controle de versão, um projeto costuma ficar assim:

```
projeto-final.zip
projeto-final-v2.zip
projeto-final-agora-vai.zip
projeto-final-corrigido-do-joao.zip
```

Não dá para saber o que mudou, quem mudou, nem voltar com segurança para uma versão que funcionava.

## A solução

Um **sistema de controle de versão** (VCS) registra cada mudança do projeto como um ponto na história. Com ele você consegue:

- ver **o que** mudou, **quem** mudou e **quando**
- voltar para qualquer versão anterior
- trabalhar em várias funcionalidades ao mesmo tempo, sem uma atrapalhar a outra
- juntar o trabalho de várias pessoas no mesmo projeto

## Centralizado x distribuído

| | Centralizado (SVN) | Distribuído (Git) |
|---|---|---|
| Onde fica o histórico | Só no servidor | Em cada computador |
| Funciona offline | Não | Sim |
| Se o servidor cair | Ninguém trabalha | Cada cópia tem tudo |

## Git

O **Git** é o VCS mais usado no mundo. Foi criado por Linus Torvalds em 2005 para desenvolver o kernel do Linux.

Git é a ferramenta que roda no seu computador. GitHub e GitLab são serviços que hospedam repositórios Git, e eles aparecem no [módulo 3](../03-vcs-hosting/README.md).

## Referências

- [Pro Git — Sobre controle de versão](https://git-scm.com/book/pt-br/v2/Come%C3%A7ando-Sobre-Controle-de-Vers%C3%A3o)
- [Atlassian — O que é controle de versão](https://www.atlassian.com/br/git/tutorials/what-is-version-control)
