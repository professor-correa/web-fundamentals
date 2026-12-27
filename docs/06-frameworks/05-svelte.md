# Svelte

## O que é

Criado por Rich Harris em 2016. A diferença é que o Svelte é um **compilador**: transforma seus componentes em JavaScript puro e otimizado no build. Não existe uma biblioteca rodando no navegador, o que deixa as aplicações leves.

## Criando um projeto

```bash
npx sv create meu-app
cd meu-app
npm install
npm run dev
```

## Conceitos (Svelte 5)

| Conceito | Em Svelte |
|---|---|
| Estado | `let count = $state(0)` |
| Evento | `onclick={() => count++}` |
| Derivado | `let double = $derived(count * 2)` |
| Condicional | `{#if count >= 10}<p>...</p>{/if}` |
| Lista | `{#each items as item (item.id)}<li>{item.name}</li>{/each}` |

Os `$state` e `$derived` são as **runes**, a forma do Svelte 5 de declarar reatividade.

## Exemplo

[`examples/06-frameworks/svelte/Counter.svelte`](../../examples/06-frameworks/svelte/Counter.svelte)

## Ecossistema

- **SvelteKit**: framework com rotas e renderização no servidor

## Referências

- [Svelte — Tutorial interativo](https://svelte.dev/tutorial)
- [Svelte — Runes](https://svelte.dev/docs/svelte/what-are-runes)
