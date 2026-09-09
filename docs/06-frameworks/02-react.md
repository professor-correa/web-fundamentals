# React

## O que é

Biblioteca criada pelo Facebook (hoje Meta) em 2013. É a mais usada do mercado. Componentes são **funções** que retornam **JSX**, uma sintaxe parecida com HTML dentro do JavaScript.

## Criando um projeto

```bash
npm create vite@latest meu-app -- --template react
cd meu-app
npm install
npm run dev
```

## Conceitos

| Conceito | Em React |
|---|---|
| Estado | `const [count, setCount] = useState(0)` |
| Evento | `onClick={() => setCount(count + 1)}` |
| Derivado | Uma variável comum: `const double = count * 2` |
| Condicional | `{count >= 10 && <p>...</p>}` |
| Lista | `{items.map((item) => <li key={item.id}>{item.name}</li>)}` |

A cada mudança de estado, o React executa a função do componente de novo e atualiza só o que mudou na tela (Virtual DOM).

## Exemplo

[`examples/06-frameworks/react/Counter.jsx`](../../examples/06-frameworks/react/Counter.jsx)

## Ecossistema

- **Next.js**: framework com rotas, renderização no servidor e API
- **React Router**: rotas em aplicações de página única
- **React Native**: apps mobile com React

## Referências

- [react.dev](https://pt-br.react.dev/learn)
- [Pensando em React](https://pt-br.react.dev/learn/thinking-in-react)
