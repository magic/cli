import child_process from 'node:child_process'
export type CLIExecOptions = child_process.ExecOptionsWithStringEncoding & {
  stderrToStdout?: boolean
}
/** @typedef {child_process.ExecOptionsWithStringEncoding & { stderrToStdout?: boolean }} CLIExecOptions  */
/**
 * Executes a shell command using child_process.exec
 * @param {string} cmd - The shell command to execute.
 * @param {CLIExecOptions} [options = {}] - Execution options.
 * @returns {Promise<string>} Resolves with stdout or stderr (if stderrToStdout = true), rejects with Error.
 */
export declare const exec: (cmd: string, options?: CLIExecOptions) => Promise<string>
