/**
 * Keeps numbers readable inside Arabic text.
 *
 * In a right-to-left paragraph the browser resolves European digits after an
 * Arabic letter as Arabic numbers, and an Arabic number run is laid out
 * right-to-left. A single number survives that fine, but a number built from
 * two runs around a separator does not: "1972-73" renders as "73-1972", and
 * "1,934" as "934,1". A left-to-right mark before the number keeps the whole
 * token as one left-to-right run, so it reads the way it is written.
 *
 * Only numbers that contain a separator get the mark; a plain "1936" renders
 * correctly on its own and is left untouched.
 */
const SEPARATED_NUMBER = /\d+(?:[.,:/−-]\d+)+/g
const LRM = '\u200E'

export function ltrNumbers(text: string): string {
  return text.replace(SEPARATED_NUMBER, (n) => `${LRM}${n}`)
}
