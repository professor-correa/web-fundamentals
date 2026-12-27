# GitLab

## Principais recursos

| Recurso | O que é |
|---|---|
| **Project** | O equivalente ao repositório do GitHub |
| **Group** | Agrupa projetos de uma equipe ou empresa |
| **Issues** | Tarefas e bugs, com quadros (boards) |
| **Merge Request (MR)** | O equivalente ao Pull Request |
| **CI/CD** | Pipelines definidos no `.gitlab-ci.yml` |
| **Container Registry** | Guarda imagens Docker do projeto |
| **Self-managed** | Pode ser instalado no servidor da própria empresa |

## Passo a passo: fluxo com Merge Request

1. Crie uma branch: `git switch -c feat/contato`
2. Faça os commits.
3. Envie a branch: `git push -u origin feat/contato`
4. O GitLab mostra um link no terminal para criar o MR. Abra-o.
5. Preencha título, descrição e revisores.
6. A pipeline de CI roda automaticamente.
7. Depois da aprovação, clique em **Merge**.

## GitLab CI/CD

O arquivo `.gitlab-ci.yml` fica na raiz do projeto. Veja o exemplo completo em [`examples/03-vcs-hosting/gitlab-ci.yml`](../../examples/03-vcs-hosting/gitlab-ci.yml).

```yaml
stages:
  - check

check-examples:
  stage: check
  image: node:22
  script:
    - node --check examples/01-internet/http-server.js
```

- **stages**: etapas, executadas em ordem
- **jobs**: tarefas dentro de cada etapa (aqui, `check-examples`)
- **image**: a imagem Docker em que o job roda

## GitLab CLI

```bash
glab auth login
glab mr create --title "feat: add contact page"
glab mr list
glab ci status
```

## Referências

- [GitLab Docs](https://docs.gitlab.com/)
- [GitLab CI/CD — Início rápido](https://docs.gitlab.com/ci/quick_start/)
- [GitLab CLI (glab)](https://gitlab.com/gitlab-org/cli)
