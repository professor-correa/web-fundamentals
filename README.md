# Web Fundamentals

Fundamentos que todo desenvolvedor web precisa conhecer antes do primeiro framework: como a internet funciona, controle de versão com Git, GitHub e GitLab, e gerenciadores de pacotes.

O conteúdo segue a ordem do [roadmap de Front-end do roadmap.sh](https://roadmap.sh/frontend).

## Trilha

| Módulo | Tópicos |
|---|---|
| [1. Internet](docs/01-internet/README.md) | Como a internet funciona, HTTP, domínio, hospedagem, DNS, navegadores |
| [2. Controle de versão](docs/02-version-control/README.md) | Git: configuração, fluxo básico, branches, desfazer mudanças, bons commits |
| [3. Hospedagem de repositórios](docs/03-vcs-hosting/README.md) | Remotos, SSH, GitHub, GitLab, Pull/Merge Requests, CI/CD |
| [4. Gerenciadores de pacotes](docs/04-package-managers/README.md) | SemVer, lockfiles, npm, Yarn, pnpm, Bun |

Cada tópico explica **o que é**, mostra **passo a passo** como usar e termina com **referências** para aprofundar. Cada módulo fecha com exercícios.

## Pré-requisitos

- [Node.js](https://nodejs.org) 20 ou superior
- [Git](https://git-scm.com)
- Um terminal (no Windows, o Git Bash)

## Exemplos executáveis

```bash
git clone https://github.com/professor-correa/web-fundamentals.git
cd web-fundamentals

node examples/01-internet/http-server.js            # servidor HTTP
node examples/01-internet/http-client.js            # requisição e cabeçalhos
node examples/01-internet/dns-lookup.js github.com  # consulta DNS
bash examples/02-version-control/practice.sh        # treino de Git
```

## Estrutura

```
docs/
  01-internet/
  02-version-control/
  03-vcs-hosting/
  04-package-managers/
examples/
  01-internet/
  02-version-control/
  03-vcs-hosting/
  04-package-managers/
.github/workflows/check.yml   ← CI que confere os exemplos
```

## Contribuindo

Encontrou um erro ou quer sugerir um tópico? Abra uma issue ou um Pull Request seguindo o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/).
