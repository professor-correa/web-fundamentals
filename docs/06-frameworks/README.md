# Módulo 6 — Frameworks

Leia nesta ordem:

1. [Por que usar um framework](01-why-a-framework.md)
2. [React](02-react.md)
3. [Vue.js](03-vue.md)
4. [Angular](04-angular.md)
5. [Svelte](05-svelte.md)
6. [SolidJS](06-solid.md)
7. [Comparação](07-comparison.md)

## Exemplos

O mesmo contador (estado, evento, valor derivado e condicional) em cada abordagem:

| Abordagem | Arquivo |
|---|---|
| JavaScript puro | [`vanilla/counter.html`](../../examples/06-frameworks/vanilla/counter.html) |
| React | [`react/Counter.jsx`](../../examples/06-frameworks/react/Counter.jsx) |
| Vue | [`vue/Counter.vue`](../../examples/06-frameworks/vue/Counter.vue) |
| Angular | [`angular/counter.component.ts`](../../examples/06-frameworks/angular/counter.component.ts) |
| Svelte | [`svelte/Counter.svelte`](../../examples/06-frameworks/svelte/Counter.svelte) |
| Solid | [`solid/Counter.jsx`](../../examples/06-frameworks/solid/Counter.jsx) |

Para rodar um deles, crie o projeto com o comando do guia do framework e cole o componente.

## Exercícios

1. Abra o contador em JavaScript puro e adicione um botão "+5". Depois faça o mesmo no framework que escolheu e compare.
2. Transforme o contador numa lista de tarefas: um campo de texto, um botão de adicionar e a lista renderizada.
3. Passe o valor inicial do contador como **prop** a partir de um componente pai.
4. Compare o mesmo exemplo em dois frameworks no [Component Party](https://component-party.dev/).
