# Instruções do projeto

Modelo de arquivo de instruções para ferramentas de IA. Cada ferramenta lê um nome diferente:

| Ferramenta | Arquivo |
|---|---|
| Claude Code | `CLAUDE.md` |
| Codex | `AGENTS.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |

---

## Sobre o projeto

Landing page de uma escola de programação, feita com React 19, Vite e Tailwind CSS v4.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm test` — testes com Vitest

## Padrões

- Componentes em `src/components`, um por arquivo, em PascalCase
- Commits no padrão Conventional Commits, em inglês
- Textos da interface em português
- Todo componente interativo precisa funcionar pelo teclado

## Não fazer

- Não adicionar dependências sem perguntar
- Não alterar arquivos em `src/legacy`
