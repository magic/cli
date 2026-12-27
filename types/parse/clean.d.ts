export type CleanProps = {
  /**
   * - List of single-value argument keys to clean.
   */
  single?: string[]
  /**
   * - Default values for arguments.
   */
  default?: Record<string, any>
}
/**
 * @typedef {object} CleanProps
 * @property {string[]} [single] - List of single-value argument keys to clean.
 * @property {Record<string, any>} [default] - Default values for arguments.
 */
/**
 * Cleans CLI parsed arguments for single-value keys, applying defaults.
 *
 * @param {import('../index.js').ParsedCLI} cli
 * @param {CleanProps} [props={}]
 * @returns {import('../index.js').ParsedCLI}
 */
export declare const clean: (
  cli: import('../index.js').ParsedCLI,
  props?: CleanProps,
) => import('../index.js').ParsedCLI
