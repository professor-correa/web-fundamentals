# Como os LLMs funcionam

## O que é um LLM

Um **LLM** (Large Language Model, ou grande modelo de linguagem) é um programa treinado com uma quantidade enorme de texto para fazer uma coisa só: **prever a próxima palavra**.

Fazendo isso bilhões de vezes, ele aprende gramática, fatos, estilos de escrita e padrões de código. Ferramentas como ChatGPT, Claude, Gemini e Grok são construídas em cima de LLMs.

## Passo a passo: como uma resposta é gerada

1. **Tokenização**: o texto é quebrado em **tokens**, pedaços de palavras. `"programação"` pode virar `"program"` + `"ação"`.
2. **Contexto**: o modelo recebe todos os tokens da conversa até agora.
3. **Previsão**: ele calcula a probabilidade de cada token possível ser o próximo.
4. **Escolha**: um token é sorteado entre os mais prováveis.
5. **Repetição**: o token escolhido entra no contexto e o processo recomeça, até a resposta terminar.

```
"O céu é"  →  azul (62%)  |  lindo (9%)  |  cinza (7%)  | ...
```

## Como ele é treinado

| Etapa | O que acontece |
|---|---|
| **Pré-treinamento** | Lê trilhões de tokens da internet, livros e código, aprendendo a prever o próximo |
| **Ajuste fino** | Treina com exemplos de perguntas e boas respostas, para virar um assistente |
| **Feedback humano (RLHF)** | Pessoas avaliam respostas, e o modelo aprende a preferir as mais úteis e seguras |

## Conceitos importantes

| Conceito | O que é |
|---|---|
| **Token** | Unidade de texto que o modelo lê. Em português, uma palavra tem em média 1 a 2 tokens |
| **Janela de contexto** | Quantos tokens o modelo consegue considerar de uma vez |
| **Temperatura** | Quanto de aleatoriedade na escolha. Baixa: respostas previsíveis. Alta: mais criativas |
| **Data de corte** | Até quando vão os dados de treino. O modelo não sabe o que aconteceu depois |
| **Alucinação** | Quando o modelo inventa algo com confiança, como uma função ou biblioteca que não existe |

## Por que isso importa para quem programa

- O modelo não "sabe" se o código funciona, ele gera o que é **provável**. Sempre teste.
- Ele pode sugerir APIs desatualizadas por causa da data de corte. Confira na documentação.
- Quanto melhor o contexto que você dá, melhor a previsão.

## Na prática

O exemplo [`next-word.js`](../../examples/07-ai-in-development/next-word.js) é um modelo de linguagem minúsculo: conta quais palavras vêm depois de quais num texto e gera frases novas a partir disso. Um LLM faz a mesma ideia, mas com bilhões de parâmetros e uma rede neural no lugar da contagem.

```bash
node examples/07-ai-in-development/next-word.js
```

## Referências

- [3Blue1Brown — Large Language Models explained briefly (vídeo)](https://www.youtube.com/watch?v=LPZh9BOjkQs)
- [Andrej Karpathy — Intro to Large Language Models (vídeo)](https://www.youtube.com/watch?v=zjkBMFhNj_g)
- [OpenAI Tokenizer](https://platform.openai.com/tokenizer)
- [roadmap.sh — AI Engineer](https://roadmap.sh/ai-engineer)
