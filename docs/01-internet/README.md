# Módulo 1 — Internet

Leia nesta ordem:

1. [Como a internet funciona](01-how-the-internet-works.md)
2. [HTTP](02-http.md)
3. [Nome de domínio](03-domain-name.md)
4. [Hospedagem](04-hosting.md)
5. [DNS](05-dns.md)
6. [Navegadores](06-browsers.md)

## Exemplos

| Arquivo | Comando |
|---|---|
| Servidor HTTP | `node examples/01-internet/http-server.js` |
| Cliente HTTP | `node examples/01-internet/http-client.js https://example.com` |
| Consulta DNS | `node examples/01-internet/dns-lookup.js github.com` |

## Exercícios

1. Com o servidor rodando, faça um `POST` sem o campo `nome` e explique o status recebido.
2. Acesse `/antigo` com `curl -i` e identifique o redirecionamento.
3. Compare os registros `A` e `MX` de `gmail.com` e `github.com`.
4. Grave o carregamento de um site na aba Performance e encontre as etapas de layout e paint.
