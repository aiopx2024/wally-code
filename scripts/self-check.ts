import { spawnSync } from 'node:child_process'

type Step = {
  name: string
  args: string[]
}

const steps: Step[] = [
  {
    name: 'Runtime',
    args: ['run', './src/dev-entry.ts', '--version'],
  },
  {
    name: 'Auth',
    args: ['run', './src/dev-entry.ts', 'auth', 'status', '--text'],
  },
]

function runStep(step: Step): void {
  console.log(`\n==> ${step.name}`)

  const result = spawnSync(process.execPath, step.args, {
    stdio: 'inherit',
    env: process.env,
  })

  if (result.error) {
    console.error(`\n${step.name} failed:`, result.error.message)
    process.exit(1)
  }

  if (result.status !== 0) {
    console.error(`\n${step.name} failed with exit code ${result.status}`)
    process.exit(result.status ?? 1)
  }
}

console.log('Claude Code restored workspace self-check')
console.log(`bun: ${process.execPath}`)

for (const step of steps) {
  runStep(step)
}

console.log('\nSelf-check passed.')
