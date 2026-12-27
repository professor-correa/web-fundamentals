const text = `
o aluno escreve o código e o professor revisa o código
o professor explica o conceito e o aluno pratica o conceito
o aluno testa o código e o código funciona
`

function train(corpus) {
  const words = corpus.trim().split(/\s+/)
  const model = {}

  for (let i = 0; i < words.length - 1; i++) {
    const current = words[i]
    const next = words[i + 1]

    model[current] ??= {}
    model[current][next] = (model[current][next] ?? 0) + 1
  }

  return model
}

function probabilities(model, word) {
  const options = model[word] ?? {}
  const total = Object.values(options).reduce((sum, count) => sum + count, 0)

  return Object.entries(options)
    .map(([next, count]) => ({ next, chance: count / total }))
    .sort((a, b) => b.chance - a.chance)
}

function pickNext(model, word) {
  let random = Math.random()

  for (const { next, chance } of probabilities(model, word)) {
    random -= chance
    if (random <= 0) return next
  }

  return null
}

function generate(model, start, length = 8) {
  const result = [start]
  let current = start

  for (let i = 0; i < length; i++) {
    current = pickNext(model, current)
    if (!current) break
    result.push(current)
  }

  return result.join(' ')
}

const model = train(text)

console.log('Depois de "o", as próximas palavras possíveis são:')
for (const { next, chance } of probabilities(model, 'o')) {
  console.log(`  ${next.padEnd(10)} ${(chance * 100).toFixed(0)}%`)
}

console.log('\nFrases geradas:')
for (let i = 0; i < 3; i++) {
  console.log(`  ${generate(model, 'o')}`)
}
