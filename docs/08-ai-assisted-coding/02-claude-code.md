# Claude Code

## O que é

Agente de programação da **Anthropic**. Ele entende o projeto inteiro, edita arquivos, roda comandos, executa testes e trabalha com Git, a partir de pedidos em linguagem natural.

## Instalação

```bash
# macOS, Linux e WSL
curl -fsSL https://claude.ai/install.sh | bash
```

Depois, entre na pasta do projeto e inicie:

```bash
cd meu-projeto
claude
```

Também está disponível como extensão do VS Code e do JetBrains, no app desktop e na web.

## Passo a passo: primeiro uso

1. Rode `claude` na pasta do projeto.
2. Use `/init` para gerar um `CLAUDE.md` com a descrição do projeto, os comandos e os padrões.
3. Peça algo pequeno: *"explique a estrutura deste projeto"*.
4. Depois uma tarefa: *"adicione validação de e-mail no formulário de cadastro e crie um teste"*.
5. Revise as mudanças que ele propõe antes de aprovar.

## Recursos

| Recurso | O que é |
|---|---|
| `CLAUDE.md` | Instruções do projeto que ele lê em toda sessão |
| Permissões | Pede autorização antes de editar arquivos ou rodar comandos |
| Comandos `/` | Atalhos como `/init`, `/clear` e `/help` |
| Modo de planejamento | Planeja a tarefa antes de alterar qualquer arquivo |

## Referências

- [Claude Code — Documentação](https://docs.claude.com/en/docs/claude-code/overview)
- [Claude Code — Boas práticas](https://www.anthropic.com/engineering/claude-code-best-practices)
