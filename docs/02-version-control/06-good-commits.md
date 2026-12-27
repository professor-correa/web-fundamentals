# Bons commits

## Commits pequenos

Cada commit deve fazer **uma coisa**. Assim fica fácil entender a história, revisar e desfazer só o que deu errado.

Ruim: um commit "várias alterações" com 40 arquivos.
Bom: um commit para o formulário, outro para a validação, outro para o estilo.

## Conventional Commits

Padrão de mensagem usado na maioria dos projetos:

```
tipo(escopo): descrição curta no imperativo
```

| Tipo | Quando usar |
|---|---|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Só documentação |
| `style` | Formatação, sem mudar lógica |
| `refactor` | Melhoria de código sem mudar comportamento |
| `test` | Testes |
| `chore` | Configuração, dependências, tarefas de manutenção |
| `ci` | Integração contínua |

Exemplos:

```
feat(cart): add remove item button
fix(login): show error when password is empty
docs(readme): add installation steps
chore(deps): update vite to v6
```

## Referências

- [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- [How to Write a Git Commit Message](https://cbea.ms/git-commit/)
