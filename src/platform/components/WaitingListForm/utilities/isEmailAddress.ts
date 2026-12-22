/**
 * Enough of a check to catch a typed mistake. The address is only ever proved
 * by sending to it, so this is deliberately forgiving.
 */
const isEmailAddress = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export default isEmailAddress;
