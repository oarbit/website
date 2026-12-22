/**
 * The address of a brand file. The artwork lives in public/, so it is served
 * as it is rather than bundled, and the address has to carry the base URL for
 * a deployment under a sub-path to find it.
 * @param {string} directory - the directory under public/, such as "logos".
 * @param {string} name - the file name, including the extension.
 * @returns {string} the address to put in a src attribute.
 */
const readAsset = (directory: string, name: string): string => `${import.meta.env.BASE_URL}${directory}/${name}`;

export default readAsset;
