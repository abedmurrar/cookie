// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other.
import cookie = require('..')
import implementation = require('../src/index')

const parse1: typeof implementation.parse = cookie.parse
const parse2: typeof cookie.parse = implementation.parse
const serialize1: typeof implementation.serialize = cookie.serialize
const serialize2: typeof cookie.serialize = implementation.serialize
void [parse1, parse2, serialize1, serialize2]

const s1: implementation.CookieSerializeOptions = {} as cookie.CookieSerializeOptions
const s2: cookie.CookieSerializeOptions = {} as implementation.CookieSerializeOptions
const p1: implementation.CookieParseOptions = {} as cookie.CookieParseOptions
const p2: cookie.CookieParseOptions = {} as implementation.CookieParseOptions
void [s1, s2, p1, p2]

// what code typed against @types/cookie 0.6 writes (Express among it)
import type { CookieSerializeOptions } from '..'
const options: CookieSerializeOptions = { httpOnly: true, sameSite: 'lax', maxAge: 3600, priority: 'high' }
const header: string = cookie.serialize('sid', 'abc', options)
const all: Record<string, string> = cookie.parse('a=b; c=d', { decode: (v) => v })
const first: string | undefined = all.a
void [header, first]

// @ts-expect-error the value is a string
cookie.serialize('a', 1)
// @ts-expect-error sameSite is one of the listed values
cookie.serialize('a', 'b', { sameSite: 'loose' })
// @ts-expect-error parse takes a string
cookie.parse({ cookie: 'a=b' })
