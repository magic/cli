import log from '@magic/log'
import is from '@magic/types'

import { findLongestString } from './findLongestString.js'

/**
 * Converts an array of environment variable definitions into formatted help text.
 *
 * @param {Array<[string[], string, string]>} env - Array of tuples:
 *   [command aliases, variable name, value description].
 * @returns {string} A formatted help text block for environment variables.
 */
export const envToHelp = env => {
  if (!env || !is.array(env)) {
    return ''
  }

  const envStrings = env.map(env => env[0])

  const longest = findLongestString(envStrings)

  return env
    .map(e => {
      const [cmds, name, value] = e
      const [sw, ...aliases] = cmds
      const swc = log.paint('yellow', sw)

      const dist = longest.length - sw.length
      const placeholder = Array(dist + 1).join(' ')

      const aliasString = aliases.map(a => log.paint('yellow', a)).join('", "')

      return `${swc}:${placeholder} set process.${name} to ${value} - alias: ["${aliasString}"]`
    })
    .join('\n')
}
