'use strict'

// The fork against cookie 0.7.2 on the same calls: operations per second
// for each, and the ratio. Run with `npm run bench`. CI writes the table to
// the job summary. parse-top.json is upstream's benchmark input: the
// cookies of top sites, with their characters replaced.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('cookie-0.7.2')
const top = require('./parse-top.json')

const all = Object.values(top).join('; ')
const cases = {
  'parse, one cookie': ['parse', ['foo=bar']],
  'parse, top sites joined': ['parse', [all]],
  'parse, encoded values': ['parse', ['a=%20b; c=%E2%82%AC; d="quoted"']],
  'serialize, name and value': ['serialize', ['foo', 'bar']],
  'serialize, every attribute': [
    'serialize',
    [
      'sid',
      'a b',
      {
        maxAge: 3600,
        domain: 'example.com',
        path: '/',
        expires: new Date(1e12),
        httpOnly: true,
        secure: true,
        partitioned: true,
        priority: 'high',
        sameSite: 'lax'
      }
    ]
  ]
}

async function main() {
  for (const [fn, args] of Object.values(cases)) {
    if (JSON.stringify(fork[fn](...args)) !== JSON.stringify(reference[fn](...args))) {
      throw new Error('different results for ' + fn)
    }
  }

  const rows = []
  for (const [name, [fn, args]] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('0.7.2', () => reference[fn](...args))
    bench.add('fork', () => fork[fn](...args))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 0.7.2 (ops/s) | fork (ops/s) | fork / 0.7.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
