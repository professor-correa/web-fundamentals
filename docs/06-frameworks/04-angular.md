# Angular

## O que é

Framework completo mantido pelo Google. Já vem com rotas, formulários, requisições HTTP e testes. Usa **TypeScript** por padrão e é muito comum em empresas e sistemas grandes.

## Criando um projeto

```bash
npm install -g @angular/cli
ng new meu-app
cd meu-app
ng serve
```

## Conceitos

| Conceito | Em Angular |
|---|---|
| Estado | `count = signal(0)` |
| Evento | `(click)="increment()"` |
| Derivado | `double = computed(() => this.count() * 2)` |
| Condicional | `@if (count() >= 10) { <p>...</p> }` |
| Lista | `@for (item of items(); track item.id) { <li>{{ item.name }}</li> }` |

Para ler um signal, chame-o como função: `count()`. Para alterar: `count.set(0)` ou `count.update((v) => v + 1)`.

## Exemplo

[`examples/06-frameworks/angular/counter.component.ts`](../../examples/06-frameworks/angular/counter.component.ts)

Veja também o repositório [angular-blank](https://github.com/professor-correa/angular-blank), com um projeto criado do zero.

## Referências

- [angular.dev](https://angular.dev/overview)
- [Signals](https://angular.dev/guide/signals)
- [Control flow (@if, @for)](https://angular.dev/guide/templates/control-flow)
