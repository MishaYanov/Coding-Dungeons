/** Author one executable Rust program. A selectable row surrounds four related
 * expressions with @, separated by ~. The trailing comment explains the invariant.
 * Each case is [argument list, expected Rust Debug output]. Extra probes compare
 * mutants against the independently example-checked reference. */
export function puzzle(name, problem, approach, complexity, cases, source, probes = [], orders = []) {
  const [id, title, ...topics] = name.split('|');
  const lines = source.trim().split('\n').map(line => {
    if (!line.includes('@')) return line;
    const [before, choices, tail, extra] = line.split('@');
    const [after, why] = (tail ?? '').split(' // ');
    const [correct, ...wrong] = choices.split('~');
    if (extra !== undefined || !why || wrong.length !== 3 || !correct || wrong.some(choice => !choice)) {
      throw new Error(id + ': malformed slot ' + line);
    }
    return {before, after, correct, why, alternatives:wrong};
  });
  return {id:'rust-' + id, title, topics, problem, approach, complexity, cases, lines, probes, orders};
}

export const samples = [
  [], [0], [1], [-1], [2, 4], [5, -2], [-1, 0, 1], [2, 2, 2], [1, 3, -1, 4],
  [0, 2, 5, 1], [7, 2, 7, 1, 2], [-4, -1, -8], [8, 1, 0, 8], [3, 1, 2, 3, 1, 2],
].map(values => '&[' + values.join(',') + ']');
export const natural = samples.filter(input => !input.includes('-'));
export function withArgs(inputs, args) {
  return inputs.flatMap(input => args.map(arg => input + ', ' + arg));
}
export const linear = 'O(n) time and O(1) auxiliary space.';
export const constant = 'O(1) time and space.';
export const output = 'O(n) time and O(n) space including the result.';
