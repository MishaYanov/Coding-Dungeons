# Coding Puzzles

Open **Challenges → Coding Puzzles** in World 2 (TypeScript) or World 4 (Rust). On a phone, open the three-dot menu first. Trials are in the same drawer. All five difficulties are available immediately. Filter by topic, difficulty or progress. The character sheet records your first clears and whether you used a hint.

## Play a puzzle

Read the contract and examples. Pick a format for your first clear.

* **Assemble the Code** gives you four similar options for each selectable line. Choose one, then move on. Select an earlier position to edit it.
* **Reconstruct the Code** gives you the correct lines in a shuffled pool. Place each once. Use the position controls, tap a line or drag it. Independent steps may have several accepted orders.

The game supplies fixed lines such as the signature and braces. Your choices save as you play. Nothing is graded until you submit a complete program. A miss reveals no positions, score or compiler output.

| Stakes | On a miss | First clear |
| --- | --- | --- |
| Practice | Keep trying | 1 diamond |
| Risk | Lose one of three puzzle hearts | 2 diamonds |

Puzzle hearts are separate from campaign HP, including in One Life. At zero, review the last submission, restart Risk with a fresh shuffle, or switch that puzzle to Practice. Switching locks in the Practice reward. A fallen campaign hero can review progress.

**One diamond** marks all wrong positions in the most recent failed submission. For reconstruction the game compares against the closest accepted order by number of mismatches, breaking ties in author order. The review belongs to that submission. You can revisit it after editing, until a new submission or restart replaces it. It never checks new edits for free. Hints use the same per-hero balance as the Merchant.

A first clear unlocks the walkthrough, including the full solution, reasoning, complexity and counterexamples for the wrong choices. Both formats are then available for repeat Practice. You earn the reward once across both formats. Puzzles do not grant Forge marks or replace book checkpoints.

## How grading works

The game compares selected option IDs against authored answers locally. It needs no compiler, network, model or free-text input during play. Reconstruction accepts the canonical order and explicitly registered alternatives. A different program that happens to behave equivalently can only be recognized if its arrangement was authored. Report an ambiguous puzzle with its world, title and selected lines.

Desktop stores progress in the world's SQLite save. Mobile uses the hero's IndexedDB record. Backup and restore include drafts, shuffles, paid reviews, hearts and first clears. Older saves begin with an empty library history. Each write carries the puzzle revision, current save version and a request ID. The wallet and puzzle update together. Retrying the last request is safe, and stale writes cannot spend or earn twice.

The normal reader response hides explanations, the shuffle key and incorrect positions until unlocked. Offline assets and local backups can be inspected by their owner. This is a learning game, with no trusted competitive ranking.

## Author and verify

Work in `work/scripts/typescript-puzzles/` or `work/scripts/rust-puzzles/`. Keep each published ID stable. A change to line order, choices or accepted arrangements can change what stored picks mean. Plan a save migration before changing such a published puzzle or bumping its revision.

| Tier | Selectable lines | Problems per world |
| --- | ---: | ---: |
| Easy | 3–5 | 20 |
| Medium | 5–8 | 20 |
| Hard | 7–12 | 20 |
| Expert | 10–16 | 20 |
| Legendary | 12–20 | 20 |

1. Write an explicit contract, bounds, examples with expected results, topics, approach and complexity. Include edge cases that separate plausible solutions.
2. Split the reference into fixed strings and selectable lines. For each selection explain the correct line and provide three nearby mistakes. Prefer changes to a condition, ownership choice, index, ordering rule or state transition. Avoid spelling giveaways.
3. Check independent operations. Declare each additional valid order as a permutation of zero-based selectable positions. Keep fixed lines in place. If many arrangements work, simplify the exercise or clarify a real ordering constraint.
4. Regenerate the relevant catalog, inspect the examples and explanations in `data/puzzles/`, then validate both catalogs.

```powershell
node work/scripts/validate-typescript-puzzles.mjs --write
node work/scripts/validate-rust-puzzles.mjs --write
npm run test:puzzles
```

Run author scripts only on trusted project code. They compile and execute fixtures on the development machine. The game ships the resulting lesson data. The checks exercise accepted arrangements and individual wrong substitutions. Tests are finite, so review combinations that could cancel each other's mistakes and orders that might be interchangeable. Run the reader, mobile and package tests when changing gameplay or packaging. See [Build & Test](CI.md).
