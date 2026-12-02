import assert from 'node:assert/strict'
import { calc } from './before.js'
import { calculateResults } from './after.js'

const students = [
  { nome: 'Ana', n: [8, 9, 10] },
  { nome: 'Bruno', n: [5, 6, 5] },
  { nome: 'Carla', n: [3, 4, 2] },
  { nome: 'Davi', n: [7, 7, 7] },
]

assert.deepEqual(calculateResults(students), calc(students))

console.table(calculateResults(students))
console.log('Os dois códigos retornam o mesmo resultado.')
