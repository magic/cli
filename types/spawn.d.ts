export function spawn(
  cmd: string,
  args?: string[],
  options?: CLISpawnOptions,
): import('node:child_process').ChildProcess
export type CLISpawnOptions = import('node:child_process').SpawnOptions
