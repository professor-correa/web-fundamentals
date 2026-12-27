# Instalação e configuração

## Instalando

| Sistema | Como instalar |
|---|---|
| macOS | `xcode-select --install` ou `brew install git` |
| Windows | [git-scm.com/download/win](https://git-scm.com/download/win) (já vem com o Git Bash) |
| Linux (Debian/Ubuntu) | `sudo apt install git` |

Confira a instalação:

```bash
git --version
```

## Configurando sua identidade

Todo commit leva o seu nome e e-mail. Configure uma vez por computador:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

Use o mesmo e-mail da sua conta no GitHub ou GitLab, assim os commits aparecem no seu perfil.

## Outras configurações úteis

```bash
git config --global init.defaultBranch main   # branch inicial se chama main
git config --global core.editor "code --wait" # VS Code como editor
git config --global pull.rebase false         # pull faz merge (padrão mais simples)
```

Veja tudo o que está configurado:

```bash
git config --list
```

## Referências

- [Pro Git — Configuração inicial](https://git-scm.com/book/pt-br/v2/Come%C3%A7ando-Configura%C3%A7%C3%A3o-Inicial-do-Git)
- [Documentação do git config](https://git-scm.com/docs/git-config)
