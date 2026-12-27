export type ParseCommandsProps = {
  /**
   * - Commands or alias arrays to check.
   */
  commands?: Array<string | string[]>
  /**
   * - If true, do not modify process.argv.
   */
  pure?: boolean
}
/**
 * @typedef {object} ParseCommandsProps
 * @property {Array<string|string[]>} [commands] - Commands or alias arrays to check.
 * @property {boolean} [pure=false] - If true, do not modify process.argv.
 */
/**
 * Parses CLI commands from process.argv.
 *
 * @param {ParseCommandsProps} props
 * @returns {Record<string, boolean>} - Commands found in argv keyed by name.
 */
export declare const parseCommands: (props?: ParseCommandsProps) => Record<string, boolean>
