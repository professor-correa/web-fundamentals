# Nome de domínio

## O que é

Computadores se encontram por **endereço IP**, mas pessoas não decoram números. O **nome de domínio** é um apelido legível para um IP: digitar `google.com` é bem mais fácil que `142.250.79.46`.

## Partes de um domínio

```
blog.escola.com.br
 │     │     │  └── TLD de país (ccTLD): .br
 │     │     └───── categoria: .com (dentro de .br)
 │     └─────────── nome registrado: escola
 └───────────────── subdomínio: blog
```

| Parte | Exemplo | Quem controla |
|---|---|---|
| **TLD** (Top-Level Domain) | `.com`, `.org`, `.br`, `.dev` | ICANN e os operadores de cada TLD |
| **Domínio** | `escola.com.br` | Quem registrou |
| **Subdomínio** | `blog.escola.com.br` | O dono do domínio cria quantos quiser |

## Tipos de TLD

- **Genéricos (gTLD)**: `.com`, `.net`, `.org`, `.app`, `.dev`
- **De país (ccTLD)**: `.br`, `.pt`, `.us`, `.jp`

## Passo a passo: registrando um domínio

1. Verifique se o nome está livre no **registrador** (registrar).
2. No Brasil, domínios `.br` são registrados no [Registro.br](https://registro.br). Para `.com` e outros, há registradores como Cloudflare, Hostinger e Namecheap.
3. Pague a anuidade. O domínio é **alugado**, não comprado: se não renovar, ele volta a ficar livre.
4. Aponte o domínio para a sua hospedagem configurando o **DNS** (próximo tópico).

## Na prática

Veja quem registrou um domínio e quando ele expira:

```bash
whois registro.br
whois github.com
```

## Referências

- [MDN — O que é um nome de domínio?](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
- [Registro.br](https://registro.br)
- [ICANN — Lista de TLDs](https://www.icann.org/resources/pages/tlds-2012-02-25-en)
