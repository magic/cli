/**
 * Prompts the user for input or confirmation.
 * @param {string|string[]} [msg=''] - Message to display in the prompt.
 * @param {object} [options={}] - Prompt options.
 * @param {boolean} [options.yesNo=false] - Whether to treat the input as a yes/no confirmation.
 * @param {boolean} [options.yesDefault=false] - If true, defaults to "yes" on empty input.
 * @param {NodeJS.Process} [options.std=process] - Standard input/output streams.
 * @returns {Promise<string|boolean>} Resolves with the user input (string) or boolean for yes/no prompts.
 */
export declare const prompt: (
  msg?: string | string[],
  options?: {
    yesNo?: boolean
    yesDefault?: boolean
    std?: NodeJS.Process
  },
) => Promise<string | boolean>
