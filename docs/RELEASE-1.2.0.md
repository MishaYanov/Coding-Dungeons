# Coding Dungeons 1.2.0

## Coding Puzzles

Open **Challenges → Coding Puzzles** in World 2 (TypeScript) or World 4 (Rust). On a phone, open the three-dot menu first. Trials are still available in the same drawer.

Each world has 100 puzzles across five difficulties, from Easy to Legendary. Pick one of four similar lines at each step, or reconstruct the program from shuffled lines. Edit freely until you submit. Both formats work offline without a compiler.

- **Practice** gives unlimited attempts and one diamond on your first clear.
- **Risk** gives three puzzle hearts and two diamonds on your first clear. Campaign HP stays safe, including in One Life.
- **Hints** cost one diamond. A hint marks the wrong positions in the last failed submission. It stays attached to that attempt as you edit.
- **Walkthroughs** unlock on success. Read the solution, reasoning, complexity and counterexamples, then replay either format. The character sheet tracks first clears and hint use.

## Ask the Rust GM

The panel at the bottom of the Rust GM tab searches selected Rust 1.99.1 standard library references locally. Try `Vec::retain` or ask how to remove empty strings from a vector. Looking up documentation keeps your Hard Mode clear eligible. Opening the full external documentation requires a connection.

## Installation

When a release includes installers, open **Assets** on GitHub. Windows uses the setup `.exe` and Android uses the `.apk`. GitHub also lists source archives for developers. Only install files from a source you trust.

The Android edition without the experimental Rust compiler still supports all five books, both puzzle libraries, Rust reference lookup and drafts. It runs JavaScript, TypeScript and Go submissions. Rust Workbench tests and Rust goblin code grading require the private build. See [build instructions and distribution limits](../README.md#android-app).

## Saves and upgrades

Back up your heroes before updating. Existing saves start with an empty puzzle history. New saves include puzzle drafts, hearts, purchased reviews and rewards. Keep the new backup separate if you may return to an older version.

## For contributors

Run `npm run test:puzzles` to verify both libraries. The checks cover 1,521 selectable lines, all 4,563 individual alternatives and 253 additional accepted arrangements. They also test combinations of mistakes. Longer programs have too many combinations for exhaustive testing.

This release adds project role guides in `agent-kit/` and updates the Windows build dependencies. See [the build checks](CI.md) for the remaining moderate installer-tool advisory, [the puzzle guide](CODING-PUZZLES.md) for authoring, and [the mobile Rust notes](MOBILE-RUST.md) for compiler limits.
