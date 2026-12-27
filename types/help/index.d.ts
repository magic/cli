export type ParsedCLI = {
  /**
   * - Parsed CLI flags or arguments.
   */
  args?: Record<string, any>
  /**
   * - Parsed subcommands.
   */
  commands?: Record<string, any>
  /**
   * - Validation errors or missing required args.
   */
  errors?: Array<string | string[]>
}
export type CLIHelpMeta = {
  /**
   * - CLI name shown in the help header.
   */
  name?: string
  /**
   * - General help text or description.
   */
  text?: string
  /**
   * - Example usage text or lines.
   */
  example?: string | string[]
  /**
   * - Help text for commands.
   */
  commands?: Record<string, string>
  /**
   * - Help text for options/flags.
   */
  options?: Record<string, string>
  /**
   * - Help text for environment variables.
   */
  env?: Record<string, string>
}
export type CLIArgs = {
  /**
   * - Parsed CLI data (from argument parser).
   */
  parsed?: ParsedCLI
  /**
   * - CLI commands or argument definitions.
   */
  commands?: Array<string | string[]>
  /**
   * - CLI option/flag definitions.
   */
  options?: Array<string | string[]>
  /**
   * - Environment variable mappings.
   */
  env?: Array<[string[], string, string]>
  /**
   * - Default values for options or flags.
   */
  default?: Record<string, any>
  /**
   * - Help configuration or raw string help text.
   */
  help?: CLIHelpMeta
}
/**
 * @typedef {object} ParsedCLI
 * @property {Record<string, any>} [args] - Parsed CLI flags or arguments.
 * @property {Record<string, any>} [commands] - Parsed subcommands.
 * @property {Array<string|string[]>} [errors] - Validation errors or missing required args.
 */
/**
 * @typedef {object} CLIHelpMeta
 * @property {string} [name] - CLI name shown in the help header.
 * @property {string} [text] - General help text or description.
 * @property {string|string[]} [example] - Example usage text or lines.
 * @property {Record<string, string>} [commands] - Help text for commands.
 * @property {Record<string, string>} [options] - Help text for options/flags.
 * @property {Record<string, string>} [env] - Help text for environment variables.
 */
/**
 * @typedef {object} CLIArgs
 * @property {ParsedCLI} [parsed] - Parsed CLI data (from argument parser).
 * @property {Array<(string|string[])>} [commands] - CLI commands or argument definitions.
 * @property {Array<(string|string[])>} [options] - CLI option/flag definitions.
 * @property {Array<[string[], string, string]>} [env] - Environment variable mappings.
 * @property {Record<string, any>} [default] - Default values for options or flags.
 * @property {CLIHelpMeta} [help] - Help configuration or raw string help text.
 */
/**
 * Builds and returns formatted help text for a CLI command.
 * Returns `false` if help is not requested and no errors occurred.
 *
 * @param {CLIArgs} args - The CLI arguments/config object.
 * @returns {string|false} The generated help text or `false` if not shown.
 */
export declare const maybeHelp: (args: CLIArgs) => string | false
