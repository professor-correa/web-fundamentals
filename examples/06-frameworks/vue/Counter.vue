<script setup>
import { ref, computed } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)
</script>

<template>
  <div>
    <h1>Contador: {{ count }}</h1>
    <p>Dobro: {{ double }}</p>

    <button @click="count--">-</button>
    <button @click="count++">+</button>
    <button @click="count = 0">Zerar</button>

    <p v-if="count >= 10">Você chegou a 10!</p>
  </div>
</template>
