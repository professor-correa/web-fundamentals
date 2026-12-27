# Fluxo básico

## As três áreas do Git

```
Working directory  →  Staging area  →  Repositório
   (seus arquivos)     (git add)        (git commit)
```

| Área | O que é |
|---|---|
| **Working directory** | Os arquivos como estão no seu editor |
| **Staging area** | O que você escolheu para entrar no próximo commit |
| **Repositório** | A história salva, dentro da pasta `.git` |

## Passo a passo

```bash
mkdir meu-projeto && cd meu-projeto
git init                      # 1. cria o repositório

echo "# Meu projeto" > README.md
git status                    # 2. mostra README.md como "untracked"

git add README.md             # 3. coloca o arquivo na staging area
git commit -m "docs: add readme"   # 4. salva o commit

git log --oneline             # 5. mostra a história
```

## Comandos do dia a dia

| Comando | O que faz |
|---|---|
| `git status` | Mostra o que mudou e o que está na staging |
| `git add arquivo` | Adiciona um arquivo à staging |
| `git add .` | Adiciona tudo da pasta atual |
| `git commit -m "mensagem"` | Cria um commit |
| `git log --oneline --graph` | Mostra a história de forma resumida |
| `git diff` | Mostra o que mudou e ainda não foi para a staging |
| `git diff --staged` | Mostra o que vai entrar no próximo commit |
| `git show <hash>` | Mostra o conteúdo de um commit |

## .gitignore

Arquivo que diz ao Git o que **não** versionar:

```gitignore
node_modules/
dist/
.env
.DS_Store
```

Nunca versione senhas, chaves de API ou o arquivo `.env`. O site [gitignore.io](https://www.toptal.com/developers/gitignore) gera `.gitignore` prontos para cada tecnologia.

## Referências

- [Pro Git — Gravando alterações](https://git-scm.com/book/pt-br/v2/Fundamentos-de-Git-Gravando-Altera%C3%A7%C3%B5es-no-Reposit%C3%B3rio)
- [Documentação do gitignore](https://git-scm.com/docs/gitignore)
