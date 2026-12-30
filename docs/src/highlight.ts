/** One colored run of code. Spacing carries the text kind. */
export interface Token {
  readonly kind: TokenKind;
  readonly text: string;
}

export type TokenKind = 'fn' | 'ident' | 'string' | 'number' | 'prop' | 'value' | 'keyword' | 'punct' | 'text';

/** The two kinds of code the hero shows. */
export type CodeLanguage = 'call' | 'query';

// Every pattern is sticky. Each one matches a single run at the reader's position, with nothing to backtrack through.
const STRING = /'[^']*'/y;
const NAME = /[A-Za-z_$][\w$]*/y;
const CALL_PAREN = /\s*\(/y;
const NUMBER = /\d+(?:\.\d+)?/y;
const WORD = /[a-z][\w-]*/y;
const FEATURE_COLON = /\s*:/y;
const NUMBER_WITH_UNIT = /\d+(?:\.\d+)?[a-z]*/y;
const SPACE = /\s+/y;
const KEYWORDS: ReadonlySet<string> = new Set(['and', 'or', 'not', 'only']);

/** Splits a code string into colored runs for the given language. */
export function tokenize(code: string, language: CodeLanguage): Token[] {
  const next = language === 'call' ? nextCallToken : nextQueryToken;
  const read = createReader(code);
  const tokens: Token[] = [];
  while (!read.done()) tokens.push(next(read));
  return tokens;
}

// Helper calls such as between('sm', 'lg'). Names before a parenthesis are calls, quoted arguments are strings.
function nextCallToken(read: Reader): Token {
  const string = read.take(STRING);
  if (string !== undefined) return { kind: 'string', text: string };
  const name = read.take(NAME);
  if (name !== undefined) return { kind: read.peek(CALL_PAREN) ? 'fn' : 'ident', text: name };
  const number = read.take(NUMBER);
  if (number !== undefined) return { kind: 'number', text: number };
  const space = read.take(SPACE);
  if (space !== undefined) return { kind: 'text', text: space };
  return { kind: 'punct', text: read.char() };
}

// Media queries such as (min-width: 768px) and (hover: hover). Features sit before a colon, their values after it.
function nextQueryToken(read: Reader): Token {
  const word = read.take(WORD);
  if (word !== undefined) {
    if (read.peek(FEATURE_COLON)) return { kind: 'prop', text: word };
    return { kind: KEYWORDS.has(word) ? 'keyword' : 'value', text: word };
  }
  const number = read.take(NUMBER_WITH_UNIT);
  if (number !== undefined) return { kind: 'number', text: number };
  const space = read.take(SPACE);
  if (space !== undefined) return { kind: 'text', text: space };
  return { kind: 'punct', text: read.char() };
}

/** Moves through one code string. Sticky patterns match at the current position only. */
interface Reader {
  done(): boolean;
  /** The run the pattern matches at the position, which moves past it. Nothing when the pattern does not match. */
  take(pattern: RegExp): string | undefined;
  /** Whether the pattern matches at the position, which stays put. */
  peek(pattern: RegExp): boolean;
  /** The character at the position, which moves past it. */
  char(): string;
}

function createReader(code: string): Reader {
  let index = 0;
  const matchAt = (pattern: RegExp): string | undefined => {
    pattern.lastIndex = index;
    const text = pattern.exec(code)?.[0];
    return text === undefined || text.length === 0 ? undefined : text;
  };
  return {
    done: () => index >= code.length,
    take: pattern => {
      const text = matchAt(pattern);
      if (text !== undefined) index += text.length;
      return text;
    },
    peek: pattern => matchAt(pattern) !== undefined,
    char: () => code.charAt(index++),
  };
}
