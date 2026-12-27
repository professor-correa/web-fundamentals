# Repositórios remotos

## Comandos

| Comando | O que faz |
|---|---|
| `git clone <url>` | Baixa um repositório remoto inteiro |
| `git remote -v` | Lista os remotos configurados |
| `git remote add origin <url>` | Liga o repositório local a um remoto |
| `git push -u origin main` | Envia a branch `main` e passa a acompanhá-la |
| `git push` | Envia os commits novos |
| `git fetch` | Baixa as novidades sem alterar seus arquivos |
| `git pull` | `fetch` + `merge`: baixa e aplica as novidades |

## Passo a passo: enviando um projeto local

```bash
git init -b main
git add .
git commit -m "chore: initial commit"
git remote add origin git@github.com:seu-usuario/meu-projeto.git
git push -u origin main
```

## HTTPS ou SSH

| | HTTPS | SSH |
|---|---|---|
| URL | `https://github.com/user/repo.git` | `git@github.com:user/repo.git` |
| Autenticação | Token de acesso | Chave SSH |
| Configuração | Nenhuma | Uma vez por computador |

## Criando uma chave SSH

```bash
ssh-keygen -t ed25519 -C "seu@email.com"   # aperte Enter em tudo
cat ~/.ssh/id_ed25519.pub                  # copie o conteúdo
```

Cole a chave em:

- **GitHub**: Settings → SSH and GPG keys → New SSH key
- **GitLab**: Preferences → SSH Keys → Add new key

Teste a conexão:

```bash
ssh -T git@github.com
ssh -T git@gitlab.com
```

## Referências

- [Pro Git — Trabalhando com remotos](https://git-scm.com/book/pt-br/v2/Fundamentos-de-Git-Trabalhando-de-Forma-Remota)
- [GitHub Docs — Conectar com SSH](https://docs.github.com/pt/authentication/connecting-to-github-with-ssh)
- [GitLab Docs — SSH keys](https://docs.gitlab.com/user/ssh/)
