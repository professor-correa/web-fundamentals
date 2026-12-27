# Vue.js

## O que é

Framework criado por Evan You em 2014. É conhecido por ser fácil de aprender. Usa **Single File Components** (`.vue`): template, script e estilo no mesmo arquivo.

## Criando um projeto

```bash
npm create vue@latest meu-app
cd meu-app
npm install
npm run dev
```

## Conceitos

| Conceito | Em Vue |
|---|---|
| Estado | `const count = ref(0)` |
| Evento | `@click="count++"` |
| Derivado | `const double = computed(() => count.value * 2)` |
| Condicional | `<p v-if="count >= 10">...</p>` |
| Lista | `<li v-for="item in items" :key="item.id">{{ item.name }}</li>` |

No `<script>`, o valor do `ref` é acessado com `.value`. No template, o Vue faz isso sozinho.

## Exemplo

[`examples/06-frameworks/vue/Counter.vue`](../../examples/06-frameworks/vue/Counter.vue)

## Ecossistema

- **Nuxt**: framework com rotas e renderização no servidor
- **Pinia**: gerenciamento de estado global
- **Vue Router**: rotas

## Referências

- [Vue.js — Guia](https://vuejs.org/guide/introduction.html)
- [Vue — Tutorial interativo](https://vuejs.org/tutorial/)
