# 0.7.3-fork.0 / unreleased

- Fork of cookie 0.7.2 (jshttp/cookie, by Roman Shtylman, Douglas
  Christopher Wilson and contributors) at abedmurrar/cookie, with the same
  results, the same errors and the same option reads
- Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js`
  (`module.exports` is `{ parse, serialize }`, as in 0.7.2, with no
  `__esModule` marker), and a hand-written `index.d.ts` with the names and
  shapes of `@types/cookie` 0.6.0
- `var` is `const` and `let`. 0.7.2's global `isFinite` is
  `Number.isFinite` (its argument is always a number), and its global
  `isNaN` is `Number.isNaN` on `+value`, which converts the same way
- Requires Node.js 22 or newer
- Tests: 0.7.2's mocha suite on `node:test`, with `Buffer` from
  `node:buffer` in place of `safe-buffer`, plus a property test against
  cookie 0.7.2
- CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
  types, and a tinybench benchmark against 0.7.2 (on upstream's top-sites
  input)
- Tooling: Biome, TypeScript 7; mocha, nyc, eslint, `benchmark` and the
  top-sites update script are gone

0.7.2 and earlier: see https://github.com/jshttp/cookie/releases
