import dns from 'node:dns/promises'

const domain = process.argv[2] ?? 'github.com'

async function lookup(type, resolver) {
  try {
    const records = await resolver(domain)
    console.log(`${type.padEnd(5)} ${JSON.stringify(records)}`)
  } catch {
    console.log(`${type.padEnd(5)} nenhum registro`)
  }
}

console.log(`Registros DNS de ${domain}\n`)

await lookup('A', dns.resolve4)
await lookup('AAAA', dns.resolve6)
await lookup('MX', dns.resolveMx)
await lookup('NS', dns.resolveNs)
await lookup('TXT', dns.resolveTxt)
