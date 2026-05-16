# O que são CSS frameworks

## O problema

Escrever todo o CSS de um projeto do zero é lento e repetitivo: grid, botões, formulários, espaçamentos, responsividade. E em equipe cada pessoa acaba criando o próprio padrão.

## A solução

Um **CSS framework** entrega estilos prontos e padronizados. Existem dois estilos principais:

| | Baseado em componentes | Utility-first |
|---|---|---|
| Ideia | Classes prontas para cada componente | Classes pequenas, uma para cada propriedade |
| Exemplo de classe | `btn btn-primary` | `px-4 py-2 rounded-lg bg-blue-600 text-white` |
| Visual | Parecido em todos os sites | Totalmente seu |
| Exemplos | Bootstrap, Bulma, Foundation | Tailwind CSS, UnoCSS |

## O mesmo botão nos dois estilos

```html
<!-- Bootstrap -->
<button class="btn btn-primary">Salvar</button>

<!-- Tailwind -->
<button class="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
  Salvar
</button>
```

No Bootstrap, o visual vem pronto. No Tailwind, você monta o visual combinando classes.

## Vantagens e cuidados

- Mais velocidade e consistência no projeto.
- Responsividade e acessibilidade básicas já resolvidas.
- Mas é preciso **saber CSS** antes: o framework não substitui entender `flex`, `grid` e o box model.

## Referências

- [MDN — CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [roadmap.sh — CSS Frameworks](https://roadmap.sh/frontend)
