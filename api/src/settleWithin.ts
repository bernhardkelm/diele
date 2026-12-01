/**
 * Waits for every run to settle, or for the limit to pass, whichever comes first. A run that
 * outlasts the limit is left going rather than abandoned, and one that fails counts as settled.
 * @param {ReadonlyArray<Promise<unknown>>} runs - What to wait for
 * @param {number} limitMs - Longest to wait
 * @returns {Promise<void>}
 */
export async function settleWithin(
  runs: ReadonlyArray<Promise<unknown>>,
  limitMs: number,
): Promise<void> {
  if (runs.length === 0) {
    return
  }

  let timer: ReturnType<typeof setTimeout> | undefined

  const limit = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, limitMs)
  })

  await Promise.race([Promise.allSettled(runs), limit])
  clearTimeout(timer)
}
