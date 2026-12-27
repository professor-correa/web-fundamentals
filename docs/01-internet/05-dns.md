# DNS

## O que é

O **DNS** (Domain Name System) é a "agenda de contatos" da internet: transforma um nome de domínio em endereço IP.

## Passo a passo: o que acontece quando você digita `www.exemplo.com.br`

1. O navegador procura o IP no próprio **cache**.
2. Se não achar, pergunta ao sistema operacional, que também tem cache.
3. Se ninguém souber, a pergunta vai para o **resolvedor recursivo** (do provedor, ou públicos como `8.8.8.8` do Google e `1.1.1.1` da Cloudflare).
4. O resolvedor pergunta a um **servidor raiz**: "quem cuida do `.br`?"
5. O servidor do **TLD** `.br` responde: "quem cuida do `exemplo.com.br` é tal servidor".
6. O **servidor autoritativo** do domínio responde com o IP.
7. O resolvedor guarda a resposta em cache e devolve o IP para o navegador.

```
Navegador → Resolvedor → Raiz (.) → TLD (.br) → Autoritativo → IP
```

## Tipos de registro

| Registro | Para que serve | Exemplo |
|---|---|---|
| `A` | Domínio → IPv4 | `exemplo.com.br → 203.0.113.10` |
| `AAAA` | Domínio → IPv6 | `exemplo.com.br → 2001:db8::1` |
| `CNAME` | Apelido para outro domínio | `www → exemplo.com.br` |
| `MX` | Servidor de e-mail | `exemplo.com.br → mail.exemplo.com.br` |
| `TXT` | Texto livre, usado em verificações | `v=spf1 include:_spf.google.com ~all` |
| `NS` | Quais servidores respondem pelo domínio | `ns1.hospedagem.com` |

## TTL

Cada registro tem um **TTL** (Time To Live): por quantos segundos ele pode ficar em cache. Por isso uma mudança de DNS pode levar de minutos a horas para aparecer para todo mundo: é o tempo de os caches expirarem, a chamada **propagação**.

## Na prática

```bash
nslookup github.com
dig github.com A +short
dig github.com MX +short
```

Ou rode o exemplo deste repositório:

```bash
node examples/01-internet/dns-lookup.js github.com
```

## Referências

- [MDN — O que é DNS?](https://developer.mozilla.org/pt-BR/docs/Glossary/DNS)
- [Cloudflare — O que é DNS?](https://www.cloudflare.com/pt-br/learning/dns/what-is-dns/)
- [How DNS Works (quadrinho)](https://howdns.works/)
- [RFC 1034 — Domain Names](https://www.rfc-editor.org/rfc/rfc1034)
