# Como a internet funciona

## O que é

A internet é uma **rede de redes**: milhões de redes (de casas, empresas, universidades e provedores) conectadas entre si e falando a mesma língua, o protocolo **TCP/IP**.

Ela não tem dono nem um computador central. Se um caminho cai, os dados encontram outro.

## Passo a passo: o que acontece quando você manda uma mensagem

1. O dado é quebrado em pedaços pequenos chamados **pacotes**.
2. Cada pacote recebe o **endereço IP** de origem e de destino.
3. O seu roteador envia os pacotes para o **provedor** (ISP).
4. Os pacotes passam por vários **roteadores**, cada um decidindo o próximo salto.
5. Pacotes diferentes podem seguir caminhos diferentes.
6. No destino, os pacotes são remontados na ordem certa.

## Conceitos principais

| Conceito | O que é |
|---|---|
| **IP** | Endereço de cada dispositivo na rede. IPv4: `142.250.79.46`. IPv6: `2800:3f0:4001:80a::200e` |
| **Pacote** | Pedaço de dado com cabeçalho (origem, destino) e conteúdo |
| **Roteador** | Equipamento que encaminha pacotes entre redes |
| **ISP** | Provedor de internet, que liga sua rede ao resto do mundo |
| **Porta** | Número que identifica o programa no destino. HTTP: 80, HTTPS: 443 |

## As camadas do TCP/IP

| Camada | Responsabilidade | Exemplos |
|---|---|---|
| Aplicação | O que o programa quer dizer | HTTP, DNS, SMTP |
| Transporte | Entrega entre programas | TCP, UDP |
| Internet | Endereçamento e rota | IP |
| Enlace | Transmissão física | Wi-Fi, Ethernet, fibra |

## TCP x UDP

- **TCP** garante que tudo chega, na ordem certa. Usado em páginas web, e-mail e downloads.
- **UDP** é mais rápido e não garante entrega. Usado em chamadas de vídeo, jogos e streaming ao vivo.

## Na prática

```bash
ping google.com          # testa se o servidor responde e mede o tempo
traceroute google.com    # mostra os roteadores do caminho (Windows: tracert)
```

## Referências

- [MDN — Como a internet funciona](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work)
- [roadmap.sh — Internet](https://roadmap.sh/frontend)
- [Cloudflare — O que é a internet?](https://www.cloudflare.com/pt-br/learning/network-layer/how-does-the-internet-work/)
