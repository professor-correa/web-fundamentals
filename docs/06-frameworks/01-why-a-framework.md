# Por que usar um framework

## O problema

Com JavaScript puro, cada mudança de dado exige atualizar a tela na mão:

```js
let count = 0

button.addEventListener('click', () => {
  count++
  display.textContent = count          // atualiza o número
  double.textContent = count * 2       // atualiza o dobro
  message.hidden = count < 10          // mostra ou esconde a mensagem
})
```

Numa aplicação real são centenas de dados e elementos. Esquecer uma atualização gera tela desatualizada e bugs difíceis de achar.

## A solução

Um framework deixa você descrever **como a tela deve ser para cada estado**. Quando o dado muda, ele atualiza a tela sozinho. Isso se chama **programação declarativa** e **reatividade**.

## Conceitos em comum

| Conceito | O que é |
|---|---|
| **Componente** | Pedaço reutilizável da interface, com HTML, lógica e estilo |
| **Estado** | Dados que, quando mudam, atualizam a tela |
| **Props** | Dados que um componente pai passa para o filho |
| **Eventos** | Reações a cliques, digitação e outras ações |
| **Estado derivado** | Valor calculado a partir de outro estado |
| **Renderização condicional** | Mostrar algo só em certas condições |
| **Listas** | Repetir um elemento para cada item de um array |

## Passo a passo para aprender

1. Domine JavaScript primeiro: funções, arrays, objetos, `map`, `filter`, módulos e `async/await`.
2. Escolha **um** framework e faça projetos pequenos com ele.
3. Aprenda roteamento, formulários e consumo de API.
4. Só depois experimente outros frameworks: os conceitos se repetem.

## Referências

- [MDN — Introdução aos frameworks](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Frameworks_libraries/Introduction)
- [roadmap.sh — Learn a Framework](https://roadmap.sh/frontend)
