// types
import type { ValueToken } from '@/platform/types';

// utilities
import declareToken from './declareToken';

/**
 * Declares a whole group of plain value tokens, such as the spacing scale.
 * @param {ValueToken[]} tokens - the tokens to declare.
 * @returns {string[]} one declaration per token.
 */
const declareValueTokens = (tokens: ValueToken[]): string[] =>
  tokens.map(({ name, usage, value }) => declareToken(name, value, usage));

export default declareValueTokens;
