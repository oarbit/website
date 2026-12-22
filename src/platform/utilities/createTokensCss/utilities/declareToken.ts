/**
 * One custom property declaration, with the token's usage note beside it.
 * @param {string} name - the property name, without the leading dashes.
 * @param {string} value - the value.
 * @param {string} [usage] - what the token is for, written as a trailing comment.
 * @returns {string} an indented declaration.
 */
const declareToken = (name: string, value: string, usage?: string): string =>
  `  --${name}: ${value};${usage ? ` /* ${usage} */` : ''}`;

export default declareToken;
