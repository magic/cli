export type ParsedCLI = {
  env: Record<string, string>
  argv: Record<string, any>
  args: Record<string, any>
  commands: Record<string, boolean>
  errors: Array<string | string[]>
}
export type ParseRequiredArgs = {
  parsed?: ParsedCLI
  props?: {
    required?: Array<string | string[]> | string
  }
}
/**
 * @typedef {object} ParsedCLI
 * @property {Record<string, string>} env
 * @property {Record<string, any>} argv
 * @property {Record<string, any>} args
 * @property {Record<string, boolean>} commands
 * @property {Array<string|string[]>} errors
 */
/**
 * @typedef {object} ParseRequiredArgs
 * @property {ParsedCLI} [parsed]
 * @property {object} [props]
 * @property {Array<string|string[]> | string} [props.required]
 */
/**
 * Validates that required CLI arguments exist.
 *
 * @param {ParseRequiredArgs} args
 * @returns {Array<string|string[]>} - List of missing required arguments.
 */
export declare const parseRequired: (args?: ParseRequiredArgs) => Array<string | string[]>
