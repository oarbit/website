/**
 * The id a dropdown pane is given, and what its trigger points at with
 * aria-controls.
 * @param {string} label - the section's label, such as "Products".
 * @returns {string} the element id for that section's pane.
 */
const toSectionId = (label: string): string => `menu-${label.toLowerCase()}`;

export default toSectionId;
