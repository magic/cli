export type EnvTuple = [string | string[], string, string]
export type ParseEnvProps = {
  /**
   * - Environment variables to parse.
   */
  env: EnvTuple[]
  /**
   * - If true, do not modify process.env.
   */
  pure?: boolean
}
/**
 * @typedef {[string|string[], string, string]} EnvTuple
 *   Tuple of: [CLI switches], environment variable name, value].
 *
 * @typedef {object} ParseEnvProps
 * @property {EnvTuple[]} env - Environment variables to parse.
 * @property {boolean} [pure=false] - If true, do not modify process.env.
 */
/**
 * Parses environment switches from process.argv.
 *
 * @param {ParseEnvProps} props
 * @returns {Record<string, string>} - Environment variables set.
 */
export declare const parseEnv: ({ env, pure }: ParseEnvProps) => Record<string, string>
