# Hospedagem

## O que é

Para um site estar no ar 24 horas, os arquivos dele precisam ficar num computador sempre ligado e conectado à internet: o **servidor**. **Hospedagem** é o serviço de alugar espaço nesse servidor.

## Tipos de hospedagem

| Tipo | Como funciona | Bom para | Exemplos |
|---|---|---|---|
| **Compartilhada** | Vários sites dividem o mesmo servidor | Sites pequenos, WordPress | Hostinger, HostGator |
| **VPS** | Uma máquina virtual só sua, você administra | Apps com back-end próprio | DigitalOcean, Hostinger VPS |
| **Dedicada** | Um servidor físico inteiro só seu | Sistemas com muito tráfego | Data centers |
| **Cloud** | Recursos sob demanda, paga pelo uso | Apps que precisam escalar | AWS, Google Cloud, Azure |
| **Estática** | Serve só HTML, CSS e JS, sem back-end | Portfólios, landing pages, SPAs | GitHub Pages, Vercel, Netlify |
| **Serverless** | Funções que rodam só quando chamadas | APIs pequenas | AWS Lambda, Vercel Functions |

## Passo a passo: colocando um site no ar

1. Escolha o tipo de hospedagem de acordo com o projeto.
2. Envie os arquivos: por Git, pelo painel da hospedagem ou por FTP.
3. Registre um domínio (ou use o subdomínio grátis da hospedagem).
4. Aponte o DNS do domínio para a hospedagem.
5. Ative o **HTTPS**. A maioria das hospedagens gera o certificado de graça com o Let's Encrypt.

## Exemplo: GitHub Pages

O jeito mais simples de publicar um site estático:

1. Crie um repositório com um `index.html`.
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha a branch `main` e salve.
4. Em alguns minutos o site estará em `https://seu-usuario.github.io/nome-do-repo`.

## Referências

- [MDN — O que é um servidor web?](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server)
- [GitHub Pages — Documentação](https://docs.github.com/pt/pages)
- [Let's Encrypt](https://letsencrypt.org/pt-br/)
