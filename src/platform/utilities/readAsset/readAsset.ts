/**
 * The address of an image. They are served from public/ as they are, rather
 * than bundled, so the address has to carry the base URL for a deployment
 * under a sub-path to find it.
 * @param {string} name - the file name, including the extension.
 * @returns {string} the address to put in a src attribute.
 */
const readAsset = (name: string): string => `${import.meta.env.BASE_URL}images/${name}`;

export default readAsset;
