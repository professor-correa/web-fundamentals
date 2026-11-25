# Refatoração com IA

## O que é

**Refatorar** é melhorar a estrutura do código **sem mudar o que ele faz**: nomes melhores, funções menores, menos repetição.

## A regra de ouro

Antes de refatorar, tenha um jeito de provar que o comportamento continua igual: **testes**. Sem eles, a IA pode "melhorar" o código e quebrar algo sem ninguém perceber.

## Passo a passo

1. Garanta que existem testes para o código (peça para a IA criar, se não houver).
2. Rode os testes e confirme que passam.
3. Peça a refatoração com o modelo de prompt.
4. Rode os testes de novo.
5. Revise o diff e faça o commit.

## Exemplo

Em [`examples/08-ai-assisted-coding/refactoring`](../../examples/08-ai-assisted-coding/refactoring):

- `before.js`: calcula o resultado da turma com nomes ruins, repetição e `if` aninhado
- `after.js`: a mesma lógica com nomes claros e funções pequenas
- `check.js`: prova que os dois retornam exatamente o mesmo resultado

```bash
node examples/08-ai-assisted-coding/refactoring/check.js
```

## Modelo de prompt

Veja [`prompts/refactoring.md`](../../examples/08-ai-assisted-coding/prompts/refactoring.md).

## Referências

- [Refactoring Guru](https://refactoring.guru/pt-br/refactoring)
- [Martin Fowler — Refactoring](https://martinfowler.com/books/refactoring.html)
