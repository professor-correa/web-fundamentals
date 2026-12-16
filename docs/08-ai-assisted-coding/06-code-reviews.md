# Code review com IA

## O que é

**Code review** é a revisão do código por outra pessoa antes de ele entrar no projeto. A IA pode ser um primeiro revisor: encontra bugs, falhas de segurança e trechos confusos antes da revisão humana.

## Passo a passo

1. Gere o diff do que mudou: `git diff main`
2. Envie para a IA com um prompt de revisão (modelo abaixo).
3. Avalie cada apontamento: a IA também erra e às vezes aponta problemas que não existem.
4. Corrija o que fizer sentido e então peça a revisão humana.

As ferramentas de agente fazem isso direto no projeto. No GitHub, o Copilot pode revisar Pull Requests.

## O que pedir

- Bugs e casos não tratados (valor vazio, nulo, lista vazia)
- Segurança: dados do usuário sem validação, segredos no código
- Nomes confusos e funções grandes demais
- Testes que faltam

## Modelo de prompt

Veja [`prompts/code-review.md`](../../examples/08-ai-assisted-coding/prompts/code-review.md).

## Referências

- [Google — Guia de code review](https://google.github.io/eng-practices/review/)
- [GitHub Copilot code review](https://docs.github.com/pt/copilot/using-github-copilot/code-review/using-copilot-code-review)
