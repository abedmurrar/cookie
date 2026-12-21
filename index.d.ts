// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The names and shapes are those of @types/cookie 0.6.0 (DefinitelyTyped,
// MIT), so code typed against @types/cookie compiles unchanged.

export = cookie

declare const cookie: {
  /**
   * Parse an HTTP `Cookie` header string and return an object of all cookie
   * name-value pairs. The first value of a name wins.
   */
  parse(str: string, options?: cookie.CookieParseOptions): Record<string, string>
  /**
   * Serialize a cookie name-value pair into a `Set-Cookie` header string.
   * @throws TypeError when the name, value or an option is invalid.
   */
  serialize(name: string, value: string, options?: cookie.CookieSerializeOptions): string
}

declare namespace cookie {
  /** Options for `serialize()`. */
  interface CookieSerializeOptions {
    /** The `Domain` attribute. */
    domain?: string | undefined
    /** Encodes the value; `encodeURIComponent` by default. */
    encode?(value: string): string
    /** The `Expires` attribute. */
    expires?: Date | undefined
    /** The `HttpOnly` attribute. */
    httpOnly?: boolean | undefined
    /** The `Max-Age` attribute, in seconds (rounded down). */
    maxAge?: number | undefined
    /** The `Partitioned` attribute. */
    partitioned?: boolean | undefined
    /** The `Path` attribute. */
    path?: string | undefined
    /** The `Priority` attribute. */
    priority?: 'low' | 'medium' | 'high' | undefined
    /** The `SameSite` attribute: `true` means `Strict`. */
    sameSite?: true | false | 'lax' | 'strict' | 'none' | undefined
    /** The `Secure` attribute. */
    secure?: boolean | undefined
  }
  /** Options for `parse()`. */
  interface CookieParseOptions {
    /** Decodes each value; `decodeURIComponent` (only when it has a `%`) by default. */
    decode?(value: string): string
  }
}
