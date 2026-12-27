/**
 * Converts an array of environment variable definitions into formatted help text.
 *
 * @param {Array<[string[], string, string]>} env - Array of tuples:
 *   [command aliases, variable name, value description].
 * @returns {string} A formatted help text block for environment variables.
 */
export declare const envToHelp: (env: Array<[string[], string, string]>) => string
