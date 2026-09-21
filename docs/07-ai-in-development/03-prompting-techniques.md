# Técnicas de prompt

## O que é um prompt

É a instrução que você dá para a IA. A qualidade da resposta depende muito da qualidade do prompt.

## As técnicas

### 1. Seja específico

| Vago | Específico |
|---|---|
| "Faz um formulário" | "Crie um formulário de cadastro em HTML com nome, e-mail e senha, todos obrigatórios, com labels acessíveis e validação de e-mail" |

### 2. Dê contexto

Diga a tecnologia, a versão e onde o código vai entrar:

> Estou num projeto React 19 com Vite e Tailwind. Preciso de um componente de modal que feche com a tecla Esc.

### 3. Defina o formato da resposta

> Responda só com o código, sem explicação.
> Retorne uma tabela com: nome da função, o que faz e se tem testes.

### 4. Mostre exemplos (few-shot)

> Converta para o padrão Conventional Commits.
> Exemplo: "arrumei o login" → `fix(login): handle empty password`
> Agora: "adicionei botão de sair no menu"

### 5. Peça o raciocínio passo a passo

> Antes de corrigir, explique passo a passo o que este código faz e onde pode estar o erro.

Isso faz a IA "pensar" antes de responder e reduz erros em problemas com lógica.

### 6. Coloque restrições

> Não use bibliotecas externas. Mantenha compatibilidade com Node 20. Não altere a assinatura da função.

### 7. Itere

O primeiro resultado raramente é o final. Peça ajustes:

> Ficou bom, mas extraia a validação para uma função separada e adicione testes.

## Engenharia de contexto

Além do prompt, o que importa é **o que a IA tem à disposição** para responder:

- **Arquivos relevantes**: mostre o código relacionado, não o projeto inteiro.
- **Instruções do projeto**: ferramentas como Claude Code, Codex e Copilot leem um arquivo com as regras do projeto (padrão de commits, comandos de teste, estilo). Veja o modelo em [`project-instructions.md`](../../examples/07-ai-in-development/prompts/project-instructions.md).
- **Mensagens de erro completas**: cole o erro inteiro, não um resumo.
- **Contexto enxuto**: conversa longa demais faz a IA perder o foco. Comece uma nova quando mudar de assunto.

## Modelo de prompt

```
Contexto: [tecnologia, versão, onde o código entra]
Tarefa: [o que precisa ser feito]
Requisitos: [regras e restrições]
Formato: [como quer a resposta]
```

## Referências

- [Anthropic — Prompt engineering](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview)
- [OpenAI — Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)
- [Prompt Engineering Guide](https://www.promptingguide.ai/pt)
