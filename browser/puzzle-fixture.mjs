// Smoke-test both packaged clients through the same visible controls. These
// puzzles must work without launching the optional Workbench compilers.
export async function clearPackagedPuzzle(page, world) {
  const {default:cards} = world === 'rust'
    ? await import('../data/puzzles/rust.mjs')
    : await import('../data/puzzles/typescript.mjs');
  // Exercise a long, multi-function lesson as well as the introductory flow.
  const difficulty = world === 'rust' ? 'legendary' : 'easy';
  const card = cards.find(item => item.difficulty === difficulty);
  await page.getByRole('button', {name:'Challenges', exact:true}).click();
  await page.getByRole('button', {name:'Coding Puzzles', exact:true}).click();
  const dialog = page.getByRole('dialog', {name:'Coding Puzzles', exact:true});
  const button = name => dialog.getByRole('button', {name, exact:true});
  await dialog.getByLabel('Difficulty').selectOption(difficulty);
  await button(card.title).click();
  await dialog.getByLabel('Assemble the Code', {exact:true}).check();
  await button('Start puzzle').click();
  for (const line of card.lines) {
    if (typeof line !== 'string') await button(line.correct.trim()).click();
  }
  await button('Submit solution').click();
  await dialog.getByRole('heading', {name:'Solution walkthrough'}).waitFor();
  await dialog.getByText(card.approach, {exact:true}).waitFor();
  await button('Close coding puzzles').click();
  await dialog.waitFor({state:'hidden'});
}
