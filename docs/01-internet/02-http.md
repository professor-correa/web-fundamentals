# HTTP

## O que é

**HTTP** (HyperText Transfer Protocol) é o protocolo que o navegador e o servidor usam para conversar. Funciona no modelo **requisição e resposta**: o cliente pede, o servidor responde.

O HTTP é **sem estado**: cada requisição é independente. Para lembrar quem é o usuário, usamos cookies, sessões ou tokens.

## Anatomia de uma requisição

```http
GET /cursos?nivel=iniciante HTTP/1.1
Host: www.exemplo.com.br
Accept: text/html
User-Agent: Mozilla/5.0
```

- **Método**: o que fazer (`GET`)
- **Caminho**: qual recurso (`/cursos?nivel=iniciante`)
- **Cabeçalhos**: informações extras (`Host`, `Accept`)
- **Corpo**: dados enviados (em `POST`, `PUT` e `PATCH`)

## Anatomia de uma resposta

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 1532

<!DOCTYPE html>...
```

## Métodos

| Método | Uso | Exemplo |
|---|---|---|
| `GET` | Buscar dados | Listar cursos |
| `POST` | Criar | Cadastrar aluno |
| `PUT` | Substituir por completo | Atualizar o cadastro inteiro |
| `PATCH` | Alterar parte | Mudar só o e-mail |
| `DELETE` | Remover | Excluir matrícula |

## Códigos de status

| Faixa | Significado | Mais comuns |
|---|---|---|
| 1xx | Informação | `101 Switching Protocols` |
| 2xx | Sucesso | `200 OK`, `201 Created`, `204 No Content` |
| 3xx | Redirecionamento | `301 Moved Permanently`, `304 Not Modified` |
| 4xx | Erro do cliente | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found` |
| 5xx | Erro do servidor | `500 Internal Server Error`, `503 Service Unavailable` |

## HTTPS

É o HTTP dentro de uma conexão criptografada com **TLS**. Ninguém no caminho consegue ler ou alterar os dados. O cadeado no navegador indica que o certificado do site é válido.

## Versões

| Versão | Novidade |
|---|---|
| HTTP/1.1 | Conexões reaproveitáveis |
| HTTP/2 | Várias requisições ao mesmo tempo na mesma conexão |
| HTTP/3 | Roda sobre QUIC (UDP), mais rápido em redes instáveis |

## Na prática

Rode o servidor de exemplo e teste com o `curl`:

```bash
node examples/01-internet/http-server.js
curl -i http://localhost:3000/
curl -i http://localhost:3000/cursos
curl -i -X POST http://localhost:3000/cursos -H "Content-Type: application/json" -d '{"nome":"Git"}'
curl -i http://localhost:3000/nao-existe
```

Ou veja os cabeçalhos de um site real:

```bash
node examples/01-internet/http-client.js https://developer.mozilla.org
```

## Referências

- [MDN — Visão geral do HTTP](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Overview)
- [MDN — Códigos de status](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status)
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110)
