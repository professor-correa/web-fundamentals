# Módulo 3 — Hospedagem de repositórios (GitHub e GitLab)

Leia nesta ordem:

1. [O que é hospedagem de repositórios](01-what-is-vcs-hosting.md)
2. [Repositórios remotos](02-remote-repositories.md)
3. [GitHub](03-github.md)
4. [GitLab](04-gitlab.md)
5. [GitHub x GitLab](05-github-vs-gitlab.md)

## Exemplos

- [`.github/workflows/check.yml`](../../.github/workflows/check.yml) — CI deste repositório no GitHub Actions
- [`examples/03-vcs-hosting/gitlab-ci.yml`](../../examples/03-vcs-hosting/gitlab-ci.yml) — a mesma CI no GitLab

## Exercícios

1. Crie uma chave SSH e conecte-a ao GitHub e ao GitLab.
2. Suba um projeto local para o GitHub usando `git remote add` e `git push`.
3. Faça um fork deste repositório, corrija algo e abra um Pull Request.
4. Suba o mesmo projeto no GitLab e faça a pipeline do `gitlab-ci.yml` rodar.
