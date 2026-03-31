import pc from 'picocolors'

const managers = [
  { name: 'npm', lockfile: 'package-lock.json' },
  { name: 'yarn', lockfile: 'yarn.lock' },
  { name: 'pnpm', lockfile: 'pnpm-lock.yaml' },
  { name: 'bun', lockfile: 'bun.lock' },
]

const current = process.env.npm_config_user_agent?.split('/')[0] ?? 'node'

console.log(pc.bold('Gerenciadores de pacotes\n'))

for (const { name, lockfile } of managers) {
  const marker = name === current ? pc.green('●') : pc.dim('○')
  console.log(`${marker} ${name.padEnd(5)} ${pc.dim(lockfile)}`)
}

console.log(`\nRodando com: ${pc.cyan(current)}`)
