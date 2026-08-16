# SolidJS

## O que é

Criado por Ryan Carniato. Usa **JSX** como o React, mas funciona de outro jeito: o componente roda **uma vez só**, e apenas os trechos da tela que dependem de um sinal são atualizados. Não há Virtual DOM. Está entre os frameworks mais rápidos nos benchmarks.

## Criando um projeto

```bash
npx degit solidjs/templates/js meu-app
cd meu-app
npm install
npm run dev
```

## Conceitos

| Conceito | Em Solid |
|---|---|
| Estado | `const [count, setCount] = createSignal(0)` |
| Evento | `onClick={() => setCount(count() + 1)}` |
| Derivado | `const double = () => count() * 2` |
| Condicional | `<Show when={count() >= 10}><p>...</p></Show>` |
| Lista | `<For each={items()}>{(item) => <li>{item.name}</li>}</For>` |

## Parece React, mas não é

| | React | Solid |
|---|---|---|
| Ler estado | `count` | `count()` |
| O componente roda | A cada mudança | Uma vez |
| Atualização | Virtual DOM | Direto no DOM |

## Exemplo

[`examples/06-frameworks/solid/Counter.jsx`](../../examples/06-frameworks/solid/Counter.jsx)

## Referências

- [SolidJS — Documentação](https://docs.solidjs.com/)
- [SolidJS — Tutorial](https://www.solidjs.com/tutorial/introduction_basics)
