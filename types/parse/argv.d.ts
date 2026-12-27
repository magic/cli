export type Option = string | string[]
export type ArgMap = Record<string, string | string[]>
export type ParseArgvProps = {
  /**
   * - CLI option names or aliases.
   */
  options?: Option[]
  /**
   * - Arguments to prepend to process.argv.
   */
  prepend?: ArgMap | string[]
  /**
   * - Arguments to append to process.argv.
   */
  append?: ArgMap | string[]
  /**
   * - Default values for options.
   */
  default?: ArgMap
  /**
   * - If true, do not modify process.argv.
   */
  pure?: boolean
}
export type ParseArgvResult = {
  /**
   * - Raw argument key/value map.
   */
  argv: Record<string, string[]>
  /**
   * - Camel-cased argument key/value map.
   */
  args: Record<string, string[]>
}
/**
 * @typedef {string | string[]} Option
 */
/**
 * @typedef {Record<string, string | string[]>} ArgMap
 */
/**
 * @typedef {object} ParseArgvProps
 * @property {Option[]} [options] - CLI option names or aliases.
 * @property {ArgMap | string[]} [prepend] - Arguments to prepend to process.argv.
 * @property {ArgMap | string[]} [append] - Arguments to append to process.argv.
 * @property {ArgMap} [default] - Default values for options.
 * @property {boolean} [pure=false] - If true, do not modify process.argv.
 */
/**
 * @typedef {object} ParseArgvResult
 * @property {Record<string, string[]>} argv - Raw argument key/value map.
 * @property {Record<string, string[]>} args - Camel-cased argument key/value map.
 */
/**
 * Parses process.argv according to provided options, defaults, prepend/append arguments.
 *
 * @param {ParseArgvProps} props
 * @returns {ParseArgvResult}
 */
export declare const parseArgv: (props?: ParseArgvProps) => ParseArgvResult
