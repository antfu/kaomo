import { Mojis } from './kaomoji'

const args = process.argv.slice(2)

if (args[0] === '-h') {
  process.stdout.write(`Avaliable Categories:\n\n  ${Object.keys(Mojis).join('\n  ')}\n\n`)
  process.exit(0)
}

let category: string | undefined
let count = 1

for (const arg of args) {
  if (/^\d+$/.test(arg))
    count = Math.min(Number(arg), 100)
  else
    category = arg
}

if (category && !Mojis[category]) {
  process.stderr.write(`Unknown category ${category}\n`)
  process.exit(1)
}

const moji = category ? Mojis[category] : Object.values(Mojis).flatMap(i => i)

const output = Array.from({ length: count }, () => moji[Math.floor(Math.random() * moji.length)])
process.stdout.write(`${output.join('\n')}\n`)
