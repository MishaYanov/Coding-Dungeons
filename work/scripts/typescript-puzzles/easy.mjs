import {puzzle, swaps} from './author.mjs';

export default [
puzzle('watch-post', 'The Watch Post', 'Arrays, Filtering',
  'Given signed integer watch readings, discard zero and negatives, double the survivors, then return their sum. An empty watch scores zero.',
  'Filter before transforming. The initial accumulator also covers an empty array.', 'O(n) time and O(n) temporary space.',
  `function solve(readings: number[]): number {
  const live = readings.filter(n => «n > 0¦n < 0¦n > 1¦n !== 0»); ~ Only positive readings count, including one.
  const scores = live.map(n => «2 * n¦n + 2¦n * n¦n»); ~ Double each surviving reading exactly once.
  return scores.reduce((total, n) => «total + n¦total - n¦total + 1¦Math.max(total, n)», 0); ~ Addition accumulates every score. Zero is its identity.
}`, [[[-4,0,1,3],8],[[],0],[[1],2],[[4,5],18],[[-5],0],[[2,2,2],12]]),
puzzle('last-scroll', 'The Last Scroll', 'Strings, Unicode',
  'Trim outer whitespace, split the remaining name into Unicode code points, and return its last code point or ? for an empty name.',
  'A JavaScript string uses UTF-16 code units. Array.from follows its code point iterator, keeping a supplementary character together.',
  'O(n) time and O(n) space.',
  `function solve(name: string): string {
  const clean = «name.trim()¦name.trimStart()¦name.toUpperCase().trim()¦name.slice(0, -1).trim()»; ~ Discard whitespace at both ends while preserving case.
  const points = «Array.from(clean)¦clean.split("")¦Array.from(clean).slice(1)¦[clean]»; ~ Iteration keeps each code point intact.
  return «points.at(-1) ?? "?"¦points.at(-2) ?? "?"¦points.at(0) ?? "?"¦points.at(-1) ?? ""»; ~ Negative one indexes from the end. An absent element needs the fallback.
}`, [[' mage🦉  ','🦉'],['   ','?'],['a','a'],['abc ','c'],['ab','b']]),
puzzle('first-seal', 'First Seal Wins', 'Sets, Stable order',
  'Normalize seal names to lowercase without trimming. Drop repeated names in first-seen order, then join them with a slash.',
  'Normalize before deduplicating, since two spellings can identify one seal. Set iteration preserves insertion order.',
  'Expected O(n) time and O(n) space in total text length plus item count.',
  `function solve(names: string[]): string {
  const folded = names.map(s => «s.toLowerCase()¦s.toUpperCase()¦s.toLowerCase().trim()¦s»); ~ Case folds together equivalent seals. Spaces are significant.
  const unique = «[...new Set(folded)]¦[...new Set(folded)].sort()¦folded¦folded.filter((s,i) => folded.lastIndexOf(s) === i)»; ~ A Set preserves the insertion position of the first occurrence.
  return «unique.join("/")¦unique.join("")¦unique.join(",")¦unique.slice(1).join("/")»; ~ Put exactly one slash between successive names.
}`, [[['B','a','b'],'b/a'],[[],''],[[' A ','A'],' a /a'],[['a','a'],'a'],[['z','b'],'z/b']]),
puzzle('stock-floor', 'Emergency Stock', 'Nullish values, Arithmetic',
  'Read an optional stock value. Missing or null means ten, zero is real. Subtract the requested nonnegative amount and clamp the remainder at zero.',
  'Nullish coalescing preserves zero. Clamp only after computing the remainder.', 'O(1) time and space.',
  `function solve(input: {stock?: number | null, requested: number}): number {
  const stock = «input.stock ?? 10¦input.stock || 10¦input.stock ?? 0¦input.stock === null ? 10 : input.stock ?? 1»; ~ Both null and undefined select ten.
  const left = «stock - input.requested¦stock + input.requested¦input.requested - stock¦stock»; ~ Each requested unit consumes one stored unit.
  return «Math.max(0, left)¦left¦Math.abs(left)¦Math.max(1, left)»; ~ A deficit leaves zero units and a surplus survives.
}`, [[{stock:0,requested:2},0],[{requested:3},7],[{stock:null,requested:0},10],[{stock:5,requested:2},3]]),
puzzle('page-chests', 'Chest Allocation', 'Rounding, Arithmetic',
  'Given nonnegative item count and positive capacity, load every full chest, then count the leftover items and return the total number of chests needed.',
  'The quotient counts full loads. Reserve one extra chest exactly when some items remain.', 'O(1) time and space.',
  `function solve([count, capacity]: number[]): number {
  const full = «Math.floor(count / capacity)¦Math.floor(count / (capacity + 1))¦Math.floor(count / capacity) + 1¦Math.floor(capacity / (count + 1))»; ~ Only completed loads count as full.
  const left = «count - full * capacity¦count - full¦count - (full + 1) * capacity¦count - capacity»; ~ Remove the items already placed in full chests.
  return «full + Number(left > 0)¦full + left¦full + Number(left >= 0)¦full»; ~ All remaining items fit in one extra chest.
}`, [[[10,4],3],[[0,3],0],[[8,4],2],[[1,5],1],[[3,4],1],[[4,1],4]]),
puzzle('key-prefix', 'Route Prefix', 'Strings, Parsing',
  'Split a slash-delimited route, discard empty segments, and return its first nonempty segment or root. Keep spaces.',
  'Repeated separators can produce empty fields. Remove those fields before choosing the head.',
  'O(n) time and space for n input characters.',
  `function solve(path: string): string {
  const parts = «path.split("/")¦path.split("//")¦path.split("/", 1)¦path.split("")»; ~ Use every slash as a delimiter, including a leading slash.
  const kept = parts.filter(part => «part.length > 0¦part.length > 1¦part.trim().length > 0¦part.length === 0»); ~ A single space and a single letter are both valid names.
  return «kept[0] ?? "root"¦kept.at(-1) ?? "root"¦kept[1] ?? "root"¦kept[0] ?? ""»; ~ Select the first surviving segment, with a default for no match.
}`, [['//a/b','a'],['///','root'],[' /x',' '],['camp/gate','camp'],['a','a']]),
puzzle('first-loss', 'First Missing Parcel', 'Arrays, Search',
  'Find the first negative balance, read the matching value, and report its one-based position and magnitude as position:loss. Return ok if none is negative.',
  'findIndex supplies a sentinel when nothing matches. Check that sentinel before using the derived magnitude.',
  'O(n) time and O(1) auxiliary space.',
  `function solve(values: number[]): string {
  const index = values.findIndex(n => «n < 0¦n <= 0¦n === -1¦n > 0»); ~ A zero balance is allowed. Stop at the first debt of any size.
  const loss = «-values[index]¦values[index]¦Math.abs(values[0])¦-values[index + 1]»; ~ Read the same position and convert its negative value into a magnitude.
  return «index < 0 ? "ok" : (index + 1) + ":" + loss¦index <= 0 ? "ok" : (index + 1) + ":" + loss¦index < 0 ? "ok" : index + ":" + loss¦index < 0 ? "ok" : (index + 1) + ":" + index»; ~ The sentinel is negative. Position zero is the first parcel.
}`, [[[0,-3,-2],'2:3'],[[],'ok'],[[-2],'1:2'],[[3,0],'ok']]),
puzzle('inventory-tag', 'Inventory Tag', 'Records, Optional fields',
  'Look up a key in a plain JSON dictionary with own properties only. Missing means unseen. Present zero means empty. Every other count means stocked.',
  'Keep existence and value separate so the zero case survives. Check own properties before trusting a dictionary key.',
  'Expected O(1) lookup time and O(1) space.',
  `function solve([bag, key]: [Record<string, number>, string]): string {
  const present = «Object.hasOwn(bag, key)¦key in bag¦Boolean(bag[key])¦Object.keys(bag).length > 0»; ~ Own membership excludes inherited names and includes stored zero.
  const label = «bag[key] === 0 ? "empty" : "stocked"¦bag[key] <= 1 ? "empty" : "stocked"¦bag[key] === 0 ? "stocked" : "empty"¦bag[key] === 0 ? "empty" : "unseen"»; ~ A single positive unit is already stocked.
  return «present ? label : "unseen"¦present ? "unseen" : label¦present ? label : "empty"¦label»; ~ Membership decides whether the computed count label applies.
}`, [[[{a:0},'a'],'empty'],[[{},'toString'],'unseen'],[[{b:1},'b'],'stocked'],[[{a:2},'x'],'unseen'],[[{a:4},'a'],'stocked']], swaps(3,0)),
puzzle('round-clock', 'Midnight Dial', 'Modulo, Time',
  'Add an integer offset to an hour, take the signed remainder by 24, then normalize into 0 through 23.',
  'JavaScript remainder follows the dividend. Shift a negative remainder by one day.',
  'O(1) time and space.',
  `function solve([hour, offset]: number[]): number {
  const raw = «hour + offset¦hour - offset¦offset¦hour + Math.abs(offset)»; ~ Offsets can move in either direction.
  const rem = «raw % 24¦raw % 23¦raw % 25¦Math.abs(raw) % 24»; ~ Each complete rotation contains 24 hours.
  return «(rem + 24) % 24¦rem¦Math.abs(rem)¦rem <= 0 ? rem + 24 : rem»; ~ Shift into a nonnegative interval, then wrap 24 back to zero.
}`, [[[1,-3],22],[[23,1],0],[[2,50],4],[[20,-72],20],[[4,1],5]]),
puzzle('all-ready', 'Full Muster', 'Predicates, Empty arrays',
  'Discard absent guards (null), then test whether every remaining guard is ready. The muster requires at least one present guard.',
  'An empty array passes every vacuously. Add an explicit attendance condition.',
  'O(n) time and space.',
  `function solve(team: (boolean | null)[]): boolean {
  const present = team.filter(x => «x !== null¦x === true¦x !== true¦x !== undefined»); ~ Both true and false represent present guards.
  const ready = «present.every(Boolean)¦present.some(Boolean)¦Boolean(present[0])¦Boolean(present.at(-1))»; ~ A single false anywhere prevents readiness.
  return «present.length > 0 && ready¦ready¦present.length > 1 && ready¦present.length > 0 || ready»; ~ An empty muster cannot succeed.
}`, [[[true,null],true],[[null],false],[[true,false,true],false],[[false],false],[[],false]]),
puzzle('prefix-sum', 'The Early Ledger', 'Ranges, Reduction',
  'Clamp a requested prefix length at zero, copy that prefix of the ledger, then sum the signed entries.',
  'Clamp before slicing because negative end offsets count back from the end.',
  'O(n) time and space.',
  `function solve([xs, n]: [number[], number]): number {
  const end = «Math.max(0, n)¦n¦Math.abs(n)¦Math.max(1, n)»; ~ A negative request selects nothing.
  const prefix = «xs.slice(0, end)¦xs.slice(end)¦xs.slice(0, end + 1)¦xs.slice(1, end)»; ~ End is exclusive and can exceed the array length.
  return prefix.reduce((sum, x) => «sum + x¦sum + Math.abs(x)¦sum - x¦sum + Math.max(x, 0)», 0); ~ Debits and credits contribute with their original signs.
}`, [[[[3,-1,4],2],2],[[[1,2],-1],0],[[[-3],4],-3],[[[1],0],0]]),
puzzle('empty-message', 'Message or Silence', 'Strings, Nullish values',
  'Substitute system for a missing or null author, trim the chosen author, then wrap it in square brackets. An explicit blank author is allowed.',
  'Default the nullable value before trimming. An intentionally empty label remains distinguishable.',
  'O(n) time and space.',
  `function solve(note: {author?: string | null}): string {
  const raw = «note.author ?? "system"¦note.author || "system"¦note.author ?? ""¦note.author === null ? "system" : note.author ?? "guest"»; ~ An empty author is present.
  const name = «raw.trim()¦raw.trimStart()¦raw.trimEnd()¦raw.replaceAll(" ", "")»; ~ Keep interior spaces and remove both margins.
  return «"[" + name + "]"¦"[" + raw + "]"¦name ? "[" + name + "]" : "[system]"¦"[" + name.toLowerCase() + "]"»; ~ Wrap even an empty name and keep letter case.
}`, [[{author:' A B '},'[A B]'],[{},'[system]'],[{author:''},'[]'],[{author:null},'[system]']]),
puzzle('lowest-offer', 'Lowest Offer', 'Numbers, Filtering',
  'Discard negative offers, choose the minimum valid offer, and return null if there is none. Inputs are small arrays of finite integers.',
  'Math.min on an empty argument list gives positive infinity. Convert that sentinel to absence.',
  'O(n) time and space.',
  `function solve(xs: number[]): number | null {
  const bids = xs.filter(x => «x >= 0¦x > 0¦x <= 0¦x !== 0»); ~ A zero bid is valid.
  const best = «Math.min(...bids)¦Math.max(...bids)¦bids[0] ?? Infinity¦bids.at(-1) ?? Infinity»; ~ The cheapest bid can occur anywhere.
  return «Number.isFinite(best) ? best : null¦best || null¦best === 0 ? null : best¦Number.isFinite(best) ? best : 0»; ~ Keep finite zero and translate an absent minimum to null.
}`, [[[4,0,5],0],[[-2],null],[[3,1,4],1],[[],null]]),
puzzle('safe-integer', 'Strict Ticket Number', 'Parsing, Validation',
  'Trim the ticket, require one or more ASCII digits, then accept only safe integers. Invalid input returns null. Leading zeroes are allowed.',
  'Check the entire spelling before converting. IEEE-754 numbers can lose integer precision even when the source contains only digits.',
  'O(n) time and space.',
  `function solve(raw: string): number | null {
  const text = «raw.trim()¦raw.trimEnd()¦raw.trimStart()¦raw.replaceAll(" ", "")»; ~ Remove only outer whitespace.
  if (!«/^[0-9]+$/¦/^[0-9]*/¦/^[1-9][0-9]*$/¦/^[0-9]{1,3}$/».test(text)) return null; ~ Match the whole nonempty sequence, allowing leading zeros.
  return «Number.isSafeInteger(+text) ? +text : null¦Number.isInteger(+text) ? +text : null¦+text || null¦Number.isSafeInteger(+text) ? parseInt(text, 16) : null»; ~ Enforce decimal interpretation and safe exact integer range.
}`, [[' 0012 ',12],['3.2',null],['',null],['1 2',null],['0',0],['1234',1234],['9007199254740992',null]]),
puzzle('reverse-pair', 'Mirror Dispatch', 'Arrays, Immutability',
  'Copy the final two messages, reverse that copy, and join them with a vertical bar. A lone message stays intact.',
  'Slice from the end so short inputs work. Reverse acts on the copied tail.',
  'O(n) time in the output text and O(n) space including the result.',
  `function solve(messages: readonly string[]): string {
  const tail = «messages.slice(-2)¦messages.slice(0, 2)¦messages.slice(-1)¦messages.slice(-3)»; ~ Use the last two, even in a longer queue.
  const newest = «tail.reverse()¦tail¦tail.sort()¦tail.slice(1).reverse()»; ~ Arrival order runs oldest to newest, so invert it.
  return «newest.join("|")¦newest.join("")¦newest.join("||")¦newest.filter(Boolean).join("|")»; ~ Empty message text still occupies its position.
}`, [[['a','b','c'],'c|b'],[['x'],'x'],[['a',''],'|a'],[['z','a'],'a|z'],[[],'']]),
puzzle('cap-heal', 'Potion Ledger', 'Clamping, Arithmetic',
  'Given current HP in [0,100] and nonnegative potion strength, compute free capacity, actual healing and final HP, in that order.',
  'A potion restores only available capacity. Saturation applies to the amount healed.',
  'O(1) time and space.',
  `function solve([hp, strength]: number[]): number {
  const room = «100 - hp¦hp¦100¦99 - hp»; ~ The health ceiling leaves this much room.
  const restored = «Math.min(room, strength)¦Math.max(room, strength)¦strength¦Math.min(room, hp)»; ~ Respect both the potion limit and missing health.
  return «hp + restored¦restored¦100 - restored¦hp + strength»; ~ Add the amount actually consumed to current health.
}`, [[[95,20],100],[[0,20],20],[[50,0],50],[[100,5],100]]),
puzzle('one-key', 'Single Crest', 'Arrays, Equality',
  'Find all exact matches for a crest, count them, then return true only if exactly one guard carries it.',
  'Compare entire case-sensitive names. A count of one excludes absent and repeated crests.',
  'O(n) space and O(nk) worst-case time for n names up to k characters.',
  `function solve([names, crest]: [string[], string]): boolean {
  const matches = names.filter(s => «s === crest¦s.includes(crest)¦s !== crest¦s.toLowerCase() === crest.toLowerCase()»); ~ Require a complete case-sensitive match.
  const count = «matches.length¦new Set(matches).size¦names.length¦Number(matches.length > 0)»; ~ Repeated sightings each contribute one.
  return «count === 1¦count >= 1¦count <= 1¦count === 0»; ~ Exactly one occurrence is unique.
}`, [[[['A','AB','a'],'A'],true],[[['A','A'],'A'],false],[[[],'A'],false],[[['a'],'A'],false]]),
puzzle('first-word', 'Signal Initial', 'Strings, Optional access',
  'Trim surrounding whitespace, take the first Unicode code point, and uppercase it using the default Unicode mapping. Empty input gives an empty string.',
  'Optional access handles the missing initial. Uppercasing one code point may produce several characters.',
  'O(n) time and space.',
  `function solve(signal: string): string {
  const text = «signal.trim()¦signal.trimEnd()¦signal.slice(1).trim()¦signal.replaceAll(" ", "")»; ~ Remove leading whitespace of every supported kind, preserving the first character.
  const initial = «Array.from(text)[0]¦text[0]¦Array.from(text).at(-1)¦text»; ~ A supplementary character occupies two UTF-16 code units.
  return «initial?.toUpperCase() ?? ""¦initial ?? ""¦initial?.toLowerCase() ?? ""¦initial?.toUpperCase().slice(0, 1) ?? ""»; ~ Keep the entire uppercase mapping, even a multi-character expansion.
}`, [['  fox ','F'],['',''],['\tßeta','SS'],['🐺wolf','🐺'],['ab','A']]),
puzzle('rotate-queue', 'Rotate the Queue', 'Arrays, Ranges',
  'Move the first k items to the end. The queue is nonempty and k is nonnegative. Compute the wrapped offset, save the suffix, and append the prefix.',
  'Full rotations have no effect. The split partitions the input without changing the order within either piece.',
  'O(n) time and space.',
  `function solve([xs, k]: [number[], number]): number[] {
  const cut = «k % xs.length¦k¦(k + 1) % xs.length¦k % (xs.length + 1)»; ~ Wrap by exactly the queue length.
  const rest = «xs.slice(cut)¦xs.slice(cut + 1)¦xs.slice(0, cut)¦xs.slice(cut).reverse()»; ~ Keep the suffix beginning at the cut.
  return «rest.concat(xs.slice(0, cut))¦rest.concat(xs.slice(0, cut + 1))¦rest.concat(xs.slice(cut))¦xs.slice(0, cut).concat(rest)»; ~ Place the untouched prefix after the suffix.
}`, [[[[1,2,3],4],[2,3,1]],[[[7],0],[7]],[[[1,2,3],0],[1,2,3]],[[[1,2,3],2],[3,1,2]]]),
puzzle('count-doors', 'Doors Between Floors', 'Boundaries, Filtering',
  'Count door numbers in the inclusive integer interval [low, high], with low at most high. Apply the lower bound, then the upper bound. Repeated numbers count separately.',
  'Each filter keeps its endpoint. The length counts surviving occurrences.',
  'O(n) time and space.',
  `function solve([doors, low, high]: [number[], number, number]): number {
  const above = doors.filter(n => «n >= low¦n > low¦n <= low¦n !== low»); ~ Include the lower floor.
  const inside = above.filter(n => «n <= high¦n < high¦n >= high¦n !== high»); ~ Include the upper floor.
  return «inside.length¦new Set(inside).size¦above.length¦inside.filter(Boolean).length»; ~ Retain repeated entries and floor zero.
}`, [[[[0,1,1,2,3],0,2],4],[[[],1,1],0],[[[-1,2,3],2,2],1],[[[2],2,2],1]]),
];
