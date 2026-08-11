<script>
  let count = $state(0)
  let double = $derived(count * 2)
</script>

<h1>Contador: {count}</h1>
<p>Dobro: {double}</p>

<button onclick={() => count--}>-</button>
<button onclick={() => count++}>+</button>
<button onclick={() => (count = 0)}>Zerar</button>

{#if count >= 10}
  <p>Você chegou a 10!</p>
{/if}
