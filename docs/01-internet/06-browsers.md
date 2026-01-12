# Navegadores

## O que é

O **navegador** é o programa que busca páginas na Web e transforma HTML, CSS e JavaScript em algo que você vê e usa.

## Motores

Cada navegador tem um **motor de renderização** (desenha a página) e um **motor de JavaScript** (executa o código):

| Navegador | Renderização | JavaScript |
|---|---|---|
| Chrome, Edge, Opera, Brave | Blink | V8 |
| Firefox | Gecko | SpiderMonkey |
| Safari | WebKit | JavaScriptCore |

Por isso um site pode ficar diferente em navegadores diferentes: são motores diferentes interpretando o mesmo código.

## Passo a passo: do endereço à página na tela

1. **DNS**: descobre o IP do domínio.
2. **Conexão**: abre uma conexão TCP e negocia o TLS (HTTPS).
3. **Requisição**: envia um `GET` e recebe o HTML.
4. **DOM**: lê o HTML e monta a árvore de elementos.
5. **CSSOM**: lê o CSS e monta a árvore de estilos.
6. **JavaScript**: baixa e executa os scripts, que podem alterar o DOM.
7. **Render tree**: junta DOM e CSSOM, só com o que vai aparecer.
8. **Layout**: calcula posição e tamanho de cada elemento.
9. **Paint**: pinta os pixels.
10. **Composite**: junta as camadas na tela.

Esse caminho se chama **Critical Rendering Path**. Quanto menos coisa bloquear esses passos, mais rápido a página aparece.

## Por que isso importa para quem programa

- Um `<script>` no `<head>` sem `defer` **bloqueia** a leitura do HTML. Use `<script defer>` ou coloque-o no fim do `<body>`.
- Mudar o tamanho ou a posição de elementos com JavaScript força um novo **layout**, que é custoso.
- Animar `transform` e `opacity` é mais leve porque só envolve a etapa de composite.

## Na prática

Abra o DevTools (F12):

- **Elements**: o DOM montado
- **Network**: cada requisição, com tempo, status e tamanho
- **Performance**: grave o carregamento e veja as etapas de layout e paint
- **Lighthouse**: nota de desempenho, acessibilidade e SEO

## Referências

- [MDN — Como os navegadores funcionam](https://developer.mozilla.org/pt-BR/docs/Web/Performance/Guides/How_browsers_work)
- [web.dev — Critical Rendering Path](https://web.dev/articles/critical-rendering-path)
- [Inside look at modern web browser (Chrome)](https://developer.chrome.com/blog/inside-browser-part1)
