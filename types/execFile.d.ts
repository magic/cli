import child_process from 'node:child_process'
export type CLIExecFileOptions = child_process.ExecFileOptions & {
  stderrToStdout?: boolean
}
/** @typedef {child_process.ExecFileOptions & { stderrToStdout?: boolean }} CLIExecFileOptions  */
/**
 * Executes a file using child_process.execFile
 * @param {string} p - Path to the executable file.
 * @param {string[]} [args=[]] - Arguments to pass to the executable.
 * @param {CLIExecFileOptions} [options={}] - Execution options.
 * @returns {Promise<string | Buffer>} Resolves with stdout, rejects with Error.
 */
export declare const execFile: (
  p: string,
  args?: string[],
  options?: CLIExecFileOptions,
) => Promise<string | Buffer>
