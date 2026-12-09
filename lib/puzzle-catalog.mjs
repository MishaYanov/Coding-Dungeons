import {puzzleDifficulties, puzzleError, puzzleSummary, puzzleView, supportsPuzzles} from './puzzles.mjs';

const catalogs = new Map();

export async function puzzleCatalog(world) {
  if (!supportsPuzzles(world)) return new Map();
  if (catalogs.has(world)) return catalogs.get(world);
  const {default: items} = world === 'rust'
    ? await import('../data/puzzles/rust.mjs')
    : await import('../data/puzzles/typescript.mjs');
  const sorted = [...items].sort((a, b) => puzzleDifficulties.indexOf(a.difficulty) - puzzleDifficulties.indexOf(b.difficulty));
  const catalog = new Map(sorted.map(item => [item.id, item]));
  catalogs.set(world, catalog);
  return catalog;
}

export async function puzzleRoute(world, path, method) {
  const match = path.match(/^\/api\/puzzles(?:\/([a-z0-9-]{1,64})(?:\/(start|draft|submit|hint|restart))?)?$/);
  if (!match || !supportsPuzzles(world) || method !== (match[2] ? 'POST' : 'GET')) {
    throw puzzleError('Puzzle not found in this world.', 404);
  }
  const catalog = await puzzleCatalog(world);
  const puzzle = catalog.get(match[1]);
  if (match[1] && !puzzle) throw puzzleError('Puzzle not found in this world.', 404);
  return {catalog, puzzle, action: match[2]};
}

export function puzzleResponse({catalog, puzzle}, states, merchant) {
  if (!puzzle) {
    const puzzles = Array.from(catalog.values(), item => puzzleSummary(item, states[item.id]));
    return {puzzles, merchant};
  }
  const state = states[puzzle.id];
  if (state && state.revision !== puzzle.revision) throw puzzleError('This save requires a different puzzle edition.');
  return {puzzle: puzzleView(puzzle, state), merchant};
}
