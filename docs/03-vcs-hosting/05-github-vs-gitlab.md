# GitHub x GitLab

| | GitHub | GitLab |
|---|---|---|
| Revisão de código | Pull Request | Merge Request |
| CI/CD | GitHub Actions (`.github/workflows/*.yml`) | GitLab CI (`.gitlab-ci.yml`) |
| Hospedagem de sites | GitHub Pages | GitLab Pages |
| Instalar no próprio servidor | GitHub Enterprise Server (pago) | GitLab Community Edition (grátis) |
| Comunidade open source | A maior | Menor |
| CLI | `gh` | `glab` |

## Qual escolher

- **GitHub**: portfólio, open source e projetos pessoais. É onde recrutadores e a comunidade estão.
- **GitLab**: empresas que querem tudo num lugar só (código, CI/CD, registry) ou precisam rodar no próprio servidor.

O Git é o mesmo nos dois. Trocar de um para o outro é só mudar o remoto:

```bash
git remote set-url origin git@gitlab.com:usuario/projeto.git
git push -u origin --all
```

## Referências

- [GitHub Docs](https://docs.github.com/pt)
- [GitLab Docs](https://docs.gitlab.com/)
