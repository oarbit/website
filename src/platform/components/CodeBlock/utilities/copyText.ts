/**
 * The clipboard API needs a secure context and permission, and both can refuse,
 * so the caller is told whether the copy actually happened.
 */
const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);

    return true;
  } catch {
    return false;
  }
};

export default copyText;
