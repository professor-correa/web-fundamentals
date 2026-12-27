# GitHub Copilot

## O que é

Assistente de programação do **GitHub**. Foi a primeira ferramenta popular de IA para código (2021) e hoje tem autocompletar, chat e agentes.

## Instalação

1. No VS Code, instale a extensão **GitHub Copilot**.
2. Entre com a sua conta do GitHub.
3. Existe um plano gratuito com limite de uso. Estudantes e professores verificados podem ter acesso gratuito pelo [GitHub Education](https://education.github.com).

## Modos

| Modo | Como usar |
|---|---|
| **Autocompletar** | Comece a digitar e aperte `Tab` para aceitar a sugestão |
| **Chat** | Abra o painel do Copilot e pergunte sobre o código |
| **Agente** | No chat, escolha o modo agente: ele edita vários arquivos e roda comandos |
| **Coding agent** | No GitHub, atribua uma issue ao Copilot e ele abre um Pull Request |
| **Code review** | Peça a revisão do Copilot num Pull Request |

## Instruções do projeto

Crie `.github/copilot-instructions.md` com os padrões do projeto. O Copilot lê esse arquivo em todas as conversas.

## Dica para o autocompletar

Um comentário ou um nome de função claro já funciona como prompt:

```js
// retorna a média das notas, ignorando valores nulos
function average(grades) {
```

## Referências

- [GitHub Copilot — Documentação](https://docs.github.com/pt/copilot)
- [Copilot no VS Code](https://code.visualstudio.com/docs/copilot/overview)
