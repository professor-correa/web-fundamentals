# Módulo 8 — Programação assistida por IA

Leia nesta ordem:

1. [Visão geral das ferramentas](01-tools-overview.md)
2. [Claude Code](02-claude-code.md)
3. [Grok Build](03-grok-build.md)
4. [Codex](04-codex.md)
5. [GitHub Copilot](05-copilot.md)
6. [Code review com IA](06-code-reviews.md)
7. [Refatoração com IA](07-refactoring.md)
8. [Geração de documentação com IA](08-docs-generation.md)

## Exemplos

| Arquivo | O que é |
|---|---|
| [`refactoring/`](../../examples/08-ai-assisted-coding/refactoring) | Código antes e depois da refatoração, com teste de equivalência |
| [`prompts/code-review.md`](../../examples/08-ai-assisted-coding/prompts/code-review.md) | Prompt de code review |
| [`prompts/refactoring.md`](../../examples/08-ai-assisted-coding/prompts/refactoring.md) | Prompt de refatoração |
| [`prompts/docs-generation.md`](../../examples/08-ai-assisted-coding/prompts/docs-generation.md) | Prompts de JSDoc e README |

## Exercícios

1. Use o prompt de refatoração no `before.js` com uma ferramenta de IA e rode o `check.js` com o resultado.
2. Escolha uma tarefa pequena e faça com duas ferramentas diferentes, cada uma numa branch. Compare os diffs.
3. Abra um Pull Request num projeto seu e peça um code review com o prompt do módulo. Quais apontamentos eram reais?
4. Gere o JSDoc do `after.js` e confira se cada descrição bate com o código.
