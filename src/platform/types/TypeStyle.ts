interface TypeStyle {
  fontSize: string;
  fontWeight: number;
  letterSpacing?: string;
  lineHeight: string;
  name: string;
  sample: string;
  /** The size below bp-sm, where one is documented. Phones get the smaller pair. */
  smallFontSize?: string;
  smallLineHeight?: string;
  usage: string;
}

export default TypeStyle;
