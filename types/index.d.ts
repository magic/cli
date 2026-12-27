import { exec as execute } from './exec.js'
import { execFile as executeFile } from './execFile.js'
import { prompt as promptUser } from './prompt.js'
import { spawn as spawner } from './spawn.js'
export type ParseProps = {
  options?: Array<string | string[]>
  prepend?: Record<string, any> | Array<any>
  append?: Record<string, any> | Array<any>
  default?: Record<string, any>
  pure?: boolean
  pureEnv?: boolean
  pureArgv?: boolean
  pureCommands?: boolean
  single?: string[]
  commands?: Array<string | string[]>
  env?: Array<[string[], string, string]>
  required?: Array<string | string[]>
  help?: object
}
export type ParsedCLI = {
  env: Record<string, string>
  argv: Record<string, any>
  args: Record<string, any>
  commands: Record<string, boolean>
  errors: Array<string | string[]>
}
export declare function cli(args?: ParseProps): ParsedCLI
export declare namespace cli {
  export { spawner as spawn }
  export { execute as exec }
  export { promptUser as prompt }
  export { executeFile as execFile }
}
export declare const spawn: typeof spawner
export declare const exec: typeof execute
export declare const prompt: typeof promptUser
export declare const execFile: typeof executeFile
export type CLIExecFileOptions = import('./execFile.js').CLIExecFileOptions
export type CLIExecOptions = import('./exec.js').CLIExecOptions
export type CLISpawnOptions = import('./spawn.js').CLISpawnOptions
/** @typedef {import('./execFile.js').CLIExecFileOptions} CLIExecFileOptions */
/** @typedef {import('./exec.js').CLIExecOptions} CLIExecOptions */
/** @typedef {import('./spawn.js').CLISpawnOptions} CLISpawnOptions */
export default cli
