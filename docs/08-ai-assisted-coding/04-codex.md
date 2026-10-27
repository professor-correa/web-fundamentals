# Codex

## O que é

Agente de programação da **OpenAI**. Funciona no terminal (Codex CLI), como extensão de IDE e na nuvem, onde executa tarefas em paralelo e devolve as mudanças como Pull Request.

## Instalação

```bash
npm install -g @openai/codex
cd meu-projeto
codex
```

## Passo a passo: primeiro uso

1. Rode `codex` na pasta do projeto e faça login com a conta da OpenAI.
2. Crie um `AGENTS.md` na raiz com a descrição do projeto, os comandos e os padrões.
3. Peça uma tarefa: *"crie testes para as funções de src/utils"*.
4. Revise as alterações antes de aprovar.

## Recursos

| Recurso | O que é |
|---|---|
| `AGENTS.md` | Instruções do projeto, um padrão aberto lido por várias ferramentas |
| Modos de aprovação | Define o que ele pode fazer sem perguntar |
| Codex na nuvem | Tarefas rodando em paralelo, conectadas ao GitHub |

## Referências

- [Codex — Documentação](https://developers.openai.com/codex)
- [Codex CLI no GitHub](https://github.com/openai/codex)
- [AGENTS.md](https://agents.md)
