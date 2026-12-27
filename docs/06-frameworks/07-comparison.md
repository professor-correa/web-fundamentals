# Comparação

## O mesmo contador nos 5 frameworks

| | React | Vue | Angular | Svelte | Solid |
|---|---|---|---|---|---|
| Estado | `useState(0)` | `ref(0)` | `signal(0)` | `$state(0)` | `createSignal(0)` |
| Derivado | `count * 2` | `computed()` | `computed()` | `$derived()` | `() => count() * 2` |
| Condicional | `&&` | `v-if` | `@if` | `{#if}` | `<Show>` |
| Template | JSX | HTML + diretivas | HTML + diretivas | HTML + blocos | JSX |
| Linguagem padrão | JS ou TS | JS ou TS | TS | JS ou TS | JS ou TS |
| Atualização | Virtual DOM | Virtual DOM | Signals | Compilado | Signals |

Compare os arquivos em [`examples/06-frameworks`](../../examples/06-frameworks): todos fazem a mesma coisa que o [contador em JavaScript puro](../../examples/06-frameworks/vanilla/counter.html).

## Qual aprender primeiro

| Se você quer... | Comece por |
|---|---|
| Mais vagas de emprego | React |
| Aprender rápido | Vue |
| Trabalhar em empresas grandes e sistemas corporativos | Angular |
| Escrever menos código | Svelte |
| Desempenho máximo com sintaxe parecida com React | Solid |

O mais importante é dominar **um** de verdade. Estado, componentes e props funcionam do mesmo jeito em todos.

## Referências

- [State of JavaScript — Frameworks](https://stateofjs.com/)
- [Component Party (comparação lado a lado)](https://component-party.dev/)
