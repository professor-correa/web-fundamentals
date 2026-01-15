const url = process.argv[2] ?? 'https://example.com'

const response = await fetch(url)

console.log(`URL:    ${response.url}`)
console.log(`Status: ${response.status} ${response.statusText}`)
console.log('\nCabeçalhos:')

for (const [name, value] of response.headers) {
  console.log(`  ${name}: ${value}`)
}
