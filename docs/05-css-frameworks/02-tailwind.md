# Tailwind CSS

## O que é

O **Tailwind** é um framework **utility-first**: cada classe aplica uma única propriedade de CSS. Em vez de criar `.card` num arquivo separado, você estiliza direto no HTML.

```html
<div class="rounded-xl bg-white p-6 shadow-sm">
  <h2 class="text-xl font-semibold">Título</h2>
  <p class="mt-2 text-slate-600">Descrição do card.</p>
</div>
```

## Por que tanta gente usa

- Não precisa inventar nomes de classe.
- O CSS final só tem as classes que você usou, então fica pequeno.
- Um sistema de design pronto: espaçamentos, cores e tamanhos seguem a mesma escala.
- Responsividade e estados no próprio HTML: `md:grid-cols-2`, `hover:bg-blue-700`, `dark:bg-slate-900`.

## Passo a passo: instalando com Vite (Tailwind v4)

```bash
npm create vite@latest meu-app -- --template vanilla
cd meu-app
npm install -D tailwindcss @tailwindcss/vite
```

`vite.config.js`:

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

`style.css`:

```css
@import "tailwindcss";
```

```bash
npm run dev
```

## Escala de espaçamento

Cada unidade vale `0.25rem` (4px):

| Classe | Valor |
|---|---|
| `p-1` | 4px |
| `p-2` | 8px |
| `p-4` | 16px |
| `p-6` | 24px |
| `p-8` | 32px |

## Personalizando o tema

No Tailwind v4, o tema é configurado no próprio CSS:

```css
@import "tailwindcss";

@theme {
  --color-brand: #dd0031;
  --font-display: "Poppins", sans-serif;
}
```

Isso cria classes como `bg-brand` e `font-display`.

## Aprofundando

Veja o repositório [tailwind-basics](https://github.com/professor-correa/tailwind-basics), com cards responsivos e modo escuro.

## Referências

- [Tailwind CSS — Documentação](https://tailwindcss.com/docs)
- [Tailwind com Vite](https://tailwindcss.com/docs/installation/using-vite)
- [Tailwind Play (testar no navegador)](https://play.tailwindcss.com)
