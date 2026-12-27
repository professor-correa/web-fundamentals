import { createSignal, Show } from 'solid-js'

export default function Counter() {
  const [count, setCount] = createSignal(0)
  const double = () => count() * 2

  return (
    <div>
      <h1>Contador: {count()}</h1>
      <p>Dobro: {double()}</p>

      <button onClick={() => setCount(count() - 1)}>-</button>
      <button onClick={() => setCount(count() + 1)}>+</button>
      <button onClick={() => setCount(0)}>Zerar</button>

      <Show when={count() >= 10}>
        <p>Você chegou a 10!</p>
      </Show>
    </div>
  )
}
