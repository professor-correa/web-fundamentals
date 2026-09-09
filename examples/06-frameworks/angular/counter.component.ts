import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <h1>Contador: {{ count() }}</h1>
    <p>Dobro: {{ double() }}</p>

    <button (click)="decrement()">-</button>
    <button (click)="increment()">+</button>
    <button (click)="reset()">Zerar</button>

    @if (count() >= 10) {
      <p>Você chegou a 10!</p>
    }
  `,
})
export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);

  increment() {
    this.count.update((value) => value + 1);
  }

  decrement() {
    this.count.update((value) => value - 1);
  }

  reset() {
    this.count.set(0);
  }
}
