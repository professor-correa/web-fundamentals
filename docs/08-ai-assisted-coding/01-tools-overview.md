# Ferramentas de programação com IA

## Três formas de ajudar

| Tipo | Como funciona | Exemplo de uso |
|---|---|---|
| **Autocompletar** | Sugere a próxima linha enquanto você digita | Completar uma função |
| **Chat** | Você pergunta e a IA responde com o seu código como contexto | "Por que este teste falha?" |
| **Agente** | Recebe uma tarefa e executa sozinho: lê arquivos, edita, roda comandos e testes | "Adicione paginação na lista de produtos" |

O agente é o mais poderoso e o que exige mais atenção: ele altera arquivos e executa comandos no seu projeto.

## As ferramentas deste módulo

| Ferramenta | Empresa | Onde roda |
|---|---|---|
| [Claude Code](02-claude-code.md) | Anthropic | Terminal, IDEs, desktop e web |
| [Grok Build](03-grok-build.md) | xAI | Terminal |
| [Codex](04-codex.md) | OpenAI | Terminal, IDEs e nuvem |
| [GitHub Copilot](05-copilot.md) | GitHub (Microsoft) | IDEs e GitHub |

## Boas práticas com qualquer ferramenta

1. **Trabalhe numa branch**: se o resultado não ficar bom, é só descartar.
2. **Peça um plano antes**: em tarefas grandes, peça para a IA explicar o que vai fazer antes de alterar arquivos.
3. **Tarefas pequenas**: "crie o formulário de login" funciona melhor que "crie o sistema inteiro".
4. **Revise o diff**: leia cada mudança antes do commit, com `git diff`.
5. **Rode os testes**: não confie em "pronto, está funcionando".
6. **Instruções do projeto**: mantenha o arquivo de instruções atualizado (veja o [módulo 7](../07-ai-in-development/03-prompting-techniques.md#engenharia-de-contexto)).

## Referências

- [roadmap.sh — AI Assisted Coding](https://roadmap.sh/frontend)
