export type CLISpawnOptions = import('node:child_process').SpawnOptions
/** @typedef {import('node:child_process').SpawnOptions} CLISpawnOptions*/
/**
 * Spawns a new process.
 * @param {string} cmd - Command to run.
 * @param {string[]} [args=[]] - Arguments for the command.
 * @param {CLISpawnOptions} [options={}] - Spawn options.
 * @returns {import('node:child_process').ChildProcess} The spawned process.
 */
export declare const spawn: (
  cmd: string,
  args?: string[],
  options?: CLISpawnOptions,
) => import('node:child_process').ChildProcess
