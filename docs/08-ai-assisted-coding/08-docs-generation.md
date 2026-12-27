# Geração de documentação com IA

## O que dá para gerar

| Documento | Para quem |
|---|---|
| **README** | Quem chega no projeto: o que é, como instalar e rodar |
| **JSDoc / docstrings** | Quem usa as funções: parâmetros, retorno e exemplos |
| **Comentários** | Quem lê o código: só o **porquê** de trechos não óbvios |
| **Changelog** | Quem acompanha as versões: o que mudou |
| **Descrição de Pull Request** | Quem revisa: o que mudou e como testar |

## Passo a passo: documentando funções

1. Envie o arquivo para a IA com o prompt de documentação (modelo abaixo).
2. Confira se a descrição bate com o que o código **realmente** faz. A IA às vezes descreve o que o nome da função sugere, não o que ela faz.
3. Remova comentários óbvios.

## Exemplo de JSDoc

```js
/**
 * Calcula a média e a situação de cada aluno.
 *
 * @param {{ nome: string, n: number[] }[]} students - alunos e suas notas
 * @returns {{ nome: string, media: number, status: string }[]} resultado de cada aluno
 *
 * @example
 * calculateResults([{ nome: 'Ana', n: [8, 9, 10] }])
 * // [{ nome: 'Ana', media: 9, status: 'aprovado' }]
 */
export function calculateResults(students) {
```

O editor mostra essa documentação ao passar o mouse sobre a função, e a ferramenta [JSDoc](https://jsdoc.app) gera um site a partir dela.

## Bom comentário x comentário inútil

```js
// Ruim: repete o código
// soma 1 no contador
count++

// Bom: explica o porquê
// a API conta as páginas a partir de 1
page++
```

## Modelo de prompt

Veja [`prompts/docs-generation.md`](../../examples/08-ai-assisted-coding/prompts/docs-generation.md).

## Referências

- [JSDoc](https://jsdoc.app)
- [Make a README](https://www.makeareadme.com/)
- [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
