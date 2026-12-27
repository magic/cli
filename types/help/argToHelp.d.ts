/**
 * Converts an array of CLI argument definitions into a formatted help string.
 *
 * @param {(string | string[])[]} arr - Array of argument names or alias arrays.
 * @param {Record<string, string>} [help={}] - Optional help descriptions keyed by argument name.
 * @param {Record<string, any>} [defaults={}] - Default values for each argument.
 * @returns {string} A formatted help text block.
 * @throws {Error} If `arr` is not a valid array.
 */
export declare const argToHelp: (
  arr: (string | string[])[],
  help?: Record<string, string>,
  defaults?: Record<string, any>,
) => string
