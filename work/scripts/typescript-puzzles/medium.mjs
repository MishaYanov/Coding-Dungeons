import {puzzle, swaps} from './author.mjs';

const sequences = [[4, 2, 4, -1, 0], [], [0], [1], [1,2], [2,1,3], [-3,-2,-4], [0,0], [1,1,2,2,1], [7,3,5,8,6], [5,-5,5], [-2,0,3], [3,3,3]];
const texts = ['aabbbc', '', 'a', 'aa', 'abca', 'baa', 'aaab', 'abba', 'abcd', 'baabcab', 'abcabc', 'zzzyyyxx'];
export default [
puzzle('rank-loot','Medal Table','Sorting, Ties',
  'Copy scores, sort numerically from highest to lowest, remove duplicates, take the first two distinct scores and report their gap. Return zero if there is no runner-up.',
  'After sorting, a Set preserves the ranking of first appearances. Subtract the next distinct score from the champion.',
  'O(n log n) with a comparison sort, O(n) space.',
  `function solve(scores: readonly number[]): number {
  const copy = «scores.slice()¦scores.slice(1)¦scores.slice(0, 2)¦scores.filter(Boolean)»; ~ Include every score, including zero.
  copy.sort(«(a,b) => b - a¦(a,b) => a - b¦(a,b) => String(b).localeCompare(String(a))¦(a,b) => Math.abs(b) - Math.abs(a)»); ~ Numeric descending order places the champion first.
  const ranks = «[...new Set(copy)]¦copy¦copy.filter(n => n > 0)¦copy.filter(n => copy.indexOf(n) === copy.lastIndexOf(n))»; ~ Keep one occurrence of every distinct score, including tied winners.
  const top = «ranks.slice(0, 2)¦ranks.slice(1, 3)¦ranks.slice(0, 1)¦ranks.slice(-2)»; ~ Only the first two ranks determine the medal gap.
  return «top.length < 2 ? 0 : top[0] - top[1]¦top.length < 2 ? 0 : top[1] + top[0]¦top.length < 2 ? 0 : top[0]¦top.length < 2 ? -1 : top[0] - top[1]»; ~ Subtract only when both ranks exist.
}`, [...sequences,[12,2,10],[3,0],[10,10,4]].map(xs=>{const [a,b]=[...new Set(xs)].sort((a,b)=>b-a);return [xs,b===undefined?0:a-b]})),
puzzle('gate-window','The Last Valid Tick','Time, Intervals',
  'A gate opens at integer tick start and stays open for duration ticks, possibly zero. If the gate is open at now, return the number of open ticks left, including now. Return -1 outside that interval.',
  'Check both ends of the half-open interval before interpreting time remaining. At the final admitted tick there is still one tick to use.',
  'O(1) time and space.',
  `function solve([start, duration, now]: number[]): number {
  const end = «start + duration¦duration¦start - duration¦start + 2 * duration»; ~ Measure duration relative to opening.
  const started = «now >= start¦now > start¦now < start¦now === start»; ~ Include the opening tick.
  const active = «started && now < end¦started && now <= end¦started || now < end¦started && now !== end»; ~ Require both bounds.
  const remaining = «end - now¦duration¦end - now - 1¦now - start»; ~ The exclusive end minus now counts available ticks.
  return «active ? remaining : -1¦active ? -1 : remaining¦active ? remaining : 0¦started ? remaining : -1»; ~ Use the sentinel on either side of the interval.
}`, [[5,2,5],[5,2,7],[5,2,6],[5,2,4],[5,0,5],[5,2,9],[1,8,3]].map(x=>[x,x[2]>=x[0]&&x[2]<x[0]+x[1]?x[0]+x[1]-x[2]:-1]), [[1,0,2,3,4],[0,1,3,2,4],[0,3,1,2,4],[1,0,3,2,4]]),
puzzle('permission-mask','Permission Runes','Bit masks, Strings',
  'Given unsigned bytes granted and required, compute the overlap, then the required-only mask. Render it as two uppercase hexadecimal digits prefixed with 0x, using an intermediate unpadded string and a padded string.',
  'XOR clears the granted subset from the required mask. Padding comes before the prefix.',
  'O(1) time and space for bytes.',
  `function solve([granted, required]: number[]): string {
  const overlap = «granted & required¦granted | required¦granted ^ required¦granted && required»; ~ Intersect each bit independently.
  const missing = «required ^ overlap¦granted & overlap¦required | overlap¦required + overlap»; ~ Toggle exactly the common bits off.
  const digits = «missing.toString(16)¦String(missing)¦missing.toString(8)¦missing.toString(2)»; ~ Hexadecimal uses radix sixteen.
  const padded = «digits.padStart(2, "0")¦digits.padEnd(2, "0")¦digits.padStart(3, "0")¦digits»; ~ Add a leading zero to one-digit masks.
  return «"0x" + padded.toUpperCase()¦"0x" + padded¦"0X" + padded.toUpperCase()¦"0x" + digits.toUpperCase()»; ~ Uppercase only the digits.
}`, [[[3,5],'0x04'],[[0,175],'0xAF'],[[255,2],'0x00'],[[5,20],'0x10']]),
puzzle('first-repeat','Echo Detector','Sets, Streaming',
  'Scan integers in arrival order. Return the index of the first repeated value and the number of distinct values before it. Use index -1 if nothing repeats. Capture the distinct count before testing membership.',
  'Test membership before inserting. At the first collision the set contains every distinct earlier value.',
  'Expected O(n) time and O(n) space.',
  `function solve(xs: number[]): number[] {
  const seen = «new Set<number>()¦new Set(xs)¦new Set([0])¦new Set(xs.slice(0, 1))»; ~ Initially nothing has arrived.
  for (const [i, x] of xs.entries()) {
    const count = «seen.size¦seen.size + 1¦xs.length¦Number(seen.size > 0)»; ~ Count only prior distinct values.
    if («seen.has(x)¦!seen.has(x)¦seen.has(i)¦seen.size > 1») return [i, count]; ~ An existing key is the collision, including a repeat of zero.
    seen.add(«x¦i¦Math.abs(x)¦x + 1»); ~ Remember the actual value for later comparisons.
  }
  return «[-1, seen.size]¦[0, seen.size]¦[-1, 0]¦[seen.size, -1]»; ~ Missing collisions still report the final distinct count.
}`,[...sequences,[-2,2],[-3,-3]].map(xs=>{const i=xs.findIndex((x,j)=>xs.indexOf(x)<j);return [xs,[i,i<0?xs.length:i]]})),
puzzle('run-count','Repeated Signals','Strings, State machines',
  'Count maximal runs of equal lowercase ASCII letters. Return both run count and final letter, using an empty string for an empty input.',
  'A letter starts a run exactly when it differs from its predecessor. An impossible initial character makes the first letter start a run.',
  'O(n) time and O(1) space.',
  `function solve(s: string): [number, string] {
  let count = «0¦1¦s.length¦2»; ~ No letters means no runs.
  let last = «""¦"a"¦s[0] ?? ""¦"?"»; ~ The empty sentinel is outside the alphabet.
  for (const ch of s) {
    count += «Number(ch !== last)¦Number(ch === last)¦Number(last !== "")¦Number(ch !== s[0])»; ~ A change begins exactly one run.
    last = «ch¦last || ch¦ch.toUpperCase()¦s.at(-1) ?? ""»; ~ The next iteration needs the current letter.
  }
  return «[count,last]¦[count + 1,last]¦[count,s[0] ?? ""]¦[s.length,last]»; ~ Report the accumulated transitions and last observed letter.
}`,texts.map(s=>[s,[[...s].filter((x,i)=>x!==s[i-1]).length,s.at(-1)??'']]),swaps(5,0)),
puzzle('running-peak','Deepest Drawdown','Streaming, Prefix sums',
  'A wallet starts at zero and receives a sequence of signed integer changes. Return the largest drop from any earlier balance to a later balance. If the balance never falls, return zero.',
  'Only the largest balance seen so far can maximize the loss ending at the current tick.',
  'O(n) time and O(1) space.',
  `function solve(xs: number[]): number {
  let balance = 0;
  let peak = «0¦Infinity¦1¦xs.length»; ~ Include the opening zero balance as a possible high.
  let drop = «0¦1¦-1¦xs.length»; ~ No loss has occurred at the beginning.
  for (const x of xs) {
    balance «+= x¦-= x¦= x¦+= Math.abs(x)»; ~ Deltas accumulate with their signs.
    peak = «Math.max(peak,balance)¦Math.min(peak,balance)¦balance¦Math.max(0,balance)»; ~ Preserve the greatest balance across the full prefix.
    drop = «Math.max(drop,peak-balance)¦peak-balance¦Math.max(drop,balance+peak)¦drop+peak-balance»; ~ Keep the worst single decline, even after recovery.
  }
  return drop;
}`,[...sequences,[4,5,-2,-3,1],[-4,3,-2]].map(xs=>{const balances=[0];for(const x of xs)balances.push(balances.at(-1)+x);return [xs,Math.max(...balances.map((x,i)=>Math.max(...balances.slice(0,i+1))-x))]}), [[1,0,2,3,4],[0,1,2,4,3],[0,1,3,2,4],[1,0,2,4,3],[1,0,3,2,4]]),
puzzle('bracket-check','Gate Nesting','Stacks, Parsing',
  'Validate a sequence made only of parentheses and square brackets. Scan left to right, push opening brackets, then check the matching opener on each close.',
  'A stack remembers the most recent unclosed bracket. Every closer must match it, and nothing can remain at the end.',
  'O(n) time and O(n) space.',
  `function solve(s: string): boolean {
  const stack: string[] = [];
  for (const ch of s) {
    if («ch === "(" || ch === "["¦ch !== ")"¦ch === "("¦ch === "["») { ~ Both opener kinds start nested scopes.
      stack.push(«ch¦"("¦"["¦s[0]»); ~ Store the actual opener for this position.
    } else {
      const expected = «ch === ")" ? "(" : "["¦ch === ")" ? "[" : "("¦"("¦"["»; ~ Translate each closer to its own opener.
      if («stack.pop() !== expected¦stack.shift() !== expected¦stack.at(-1) !== expected¦stack.pop() === expected») return false; ~ Consume the newest opener and reject absence or mismatch.
    }
  }
  return «stack.length === 0¦stack.length <= 1¦stack.length !== 0¦true»; ~ Unclosed scopes invalidate the input.
}`,[['([])',true],['([)]',false],['()',true],['[]',true],['(',false],['',true],[']',false],['[()',false],['[[]]',true]]),
puzzle('relative-id','Last Matching ID','Arrays, Indexing',
  'Given an integer array and an integer target, use a reverse copy to find the last strict match in the original. Report its zero-based position and the number of later items, or [-1,-1].',
  'The first reverse hit is exactly its distance from the end. Translate that offset back to a forward index.',
  'O(n) time and space.',
  `function solve([xs, target]: [number[], number]): number[] {
  const reversed = «xs.slice().reverse()¦xs.slice()¦xs.slice(1).reverse()¦xs.slice(0,-1).reverse()»; ~ Reverse the complete sequence, including both endpoints.
  const gap = «reversed.indexOf(target)¦reversed.lastIndexOf(target)¦reversed.indexOf(target + 1)¦reversed.indexOf(Math.abs(target))»; ~ The first exact hit from the right identifies the final forward match.
  if («gap < 0¦gap <= 0¦gap > 0¦gap === 1») return [-1,-1]; ~ Zero is a valid gap when the target is last.
  const index = «xs.length - 1 - gap¦xs.length - gap¦gap¦xs.length - 1 + gap»; ~ The final index is length minus one, then step back by the gap.
  return «[index,gap]¦[gap,gap]¦[index,gap + 1]¦[index,xs.length]»; ~ The requested order is position followed by distance from the end.
}`, [...sequences,[-2,3,-2]].flatMap(xs=>[...new Set([...xs,9])].map(x=>{const i=xs.lastIndexOf(x);return [[xs,x],[i,i<0?-1:xs.length-i-1]]})).reverse(), swaps(5,2)),
puzzle('group-width','Batch Count','Arrays, Partitioning',
  'Partition a list into consecutive blocks of positive fixed width, including a short final block. Report each block sum. Start with offset zero and calculate its exclusive end before slicing.',
  'Take a width-sized step after each output. Slice clamps the last end to the available length.',
  'O(n) time and O(n) space including results.',
  `function solve([xs, width]: [number[],number]): number[] {
  const out: number[] = [];
  for (let i = «0¦1¦width¦xs.length % width»; i < xs.length; i += width) { ~ The first block begins at index zero.
    const end = «i + width¦i + width - 1¦width¦i + width + 1»; ~ A full block ends exactly one width after its start.
    const group = «xs.slice(i,end)¦xs.slice(0,end)¦xs.slice(i + 1,end)¦xs.slice(i)»; ~ Use both boundaries of this block.
    const sum = group.reduce((a,x) => «a + x¦a + Math.abs(x)¦a - x¦a + 1»,0); ~ Sum signed values with zero as identity.
    out.push(«sum¦sum + 1¦Math.abs(sum)¦sum * width»); ~ Emit the total directly for every block.
  }
  return out;
}`,sequences.flatMap(xs=>[2,1,3].map(w=>[[xs,w],Array.from({length:Math.ceil(xs.length/w)},(_,i)=>xs.slice(i*w,(i+1)*w).reduce((a,b)=>a+b,0))]))),
puzzle('median','Median of the Vault','Sorting, Arithmetic',
  'Compute the median of a nonempty integer array. Sort a copy numerically, then locate the two middle indices, read their sum and divide it by two. Either index may be computed first.',
  'For odd lengths the two indices coincide, so the same formula covers both parities.',
  'O(n log n) with a comparison sort, O(n) space.',
  `function solve(xs: number[]): number {
  const sorted = «[...xs].sort((a,b)=>a-b)¦[...xs].sort()¦[...xs]¦[...xs].sort((a,b)=>Math.abs(a)-Math.abs(b))»; ~ Numeric comparisons put negatives and multi-digit entries in value order.
  const left = «Math.floor((sorted.length-1)/2)¦Math.floor(sorted.length/2)¦0¦Math.floor((sorted.length-2)/2)»; ~ The lower middle index rounds down after subtracting one.
  const right = «Math.floor(sorted.length/2)¦Math.floor(sorted.length/3)¦sorted.length-1¦Math.ceil(sorted.length/2)»; ~ The upper middle index rounds down from half the length.
  const total = «sorted[left]+sorted[right]¦left+right¦sorted[left]*sorted[right]¦sorted[right]-sorted[left]»; ~ Average the values at these positions.
  return «total/2¦Math.floor(total/2)¦total¦Math.abs(total/2)»; ~ Division by two retains half-integer medians.
}`,[...sequences,[10,2,3],[4,9],[-1,-4]].filter(x=>x.length).map(xs=>{const a=xs.slice().sort((a,b)=>a-b);return [xs,(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2]}),swaps(5,1)),
puzzle('packet-narrow','The Unknown Packet','Type guards, Narrowing',
  'Read unknown JSON. Accept a non-array object with an own amount field containing a positive safe integer. Return that amount or null on rejection.',
  'Narrow one property at a time. The in check narrows the object type, and the own-property test excludes inherited fields.',
  'O(1) time and space for a fixed field name on ordinary JSON.',
  `function solve(value: unknown): number | null {
  if («typeof value !== "object" || !value || Array.isArray(value)¦@TS18047:typeof value !== "object"¦@TS2638:!value¦typeof value !== "object" || !value || !Array.isArray(value)») return null; ~ Null has object type, so reject it explicitly along with arrays and primitives.
  if («!("amount" in value) || !Object.hasOwn(value, "amount")¦@TS2339:!Object.hasOwn(value, "amount")¦!("amount" in value) || Object.hasOwn(value, "amount")¦!("amount" in value) || !("total" in value)») return null; ~ Require the field on the object itself and narrow its shape for the compiler.
  const n = value.amount;
  if («typeof n !== "number"¦@TS2322:typeof n === "number"¦@TS2322:!n¦typeof n !== "number" || n === 1») return null; ~ Only primitive numbers can cross this boundary.
  if («!Number.isSafeInteger(n)¦!Number.isInteger(n)¦!Number.isFinite(n)¦Number.isSafeInteger(n)») return null; ~ Reject fractional or potentially imprecise integer values.
  return «n > 0 ? n : null¦n >= 0 ? n : null¦n > 1 ? n : null¦Math.abs(n)»; ~ The smallest admissible amount is one.
}`,[[{amount:1},1],[{amount:'2'},null],[null,null],[[],null],[{amount:0},null],[{amount:-2},null],[{amount:1.2},null],[{amount:9007199254740992},null],[{amount:8},8]], swaps(5,2)),
puzzle('sorted-insert','Insertion Point','Binary search, Boundaries',
  'Find the first position whose value is at least target in a sorted integer array. Return length when all values are smaller. Use [lo, hi), initialized in either order. Probe index floor((lo + hi) / 2) on each pass.',
  'The insertion point stays between the two bounds, inclusive. An equal midpoint can still have equal predecessors, so retain its index as the upper bound.',
  'O(log n) time and O(1) space.',
  `function solve([xs, target]: [number[], number]): number {
  let lo = «0¦1¦xs.length¦Math.min(1,xs.length)»; ~ The insertion point may precede the first item.
  let hi = «xs.length¦xs.length-1¦Math.floor(xs.length/2)¦Math.min(1,xs.length)»; ~ The exclusive end allows insertion after every item.
  while (lo < hi) {
    const mid = lo + Math.floor((hi-lo)/2);
    if («xs[mid] < target¦xs[mid] <= target¦xs[mid] > target¦xs[mid] === target») lo = mid + 1; ~ Discard the midpoint only when its value is strictly smaller.
    else hi = «mid¦mid-1¦lo¦Math.max(lo,mid-1)»; ~ Keep the midpoint as a candidate upper bound.
  }
  return «lo¦lo-1¦Math.min(lo,xs.length-1)¦xs[lo] ?? -1»; ~ The converged lower bound is the insertion index.
}`,sequences.flatMap(list=>[-4,0,1,3,4,9].map(t=>{const xs=list.slice().sort((a,b)=>a-b);return [[xs,t],xs.filter(x=>x<t).length]})),swaps(5,0)),
puzzle('bucket-tally','Letter Census','Maps, Counting',
  'Count lowercase ASCII letters. Return sorted [letter,count] pairs ordered by ascending letter. Read the previous count before writing its successor, then materialize entries before sorting.',
  'A missing key has zero prior observations. Sort the unique keys after counting.',
  'Expected O(n + k log k) time and O(k) space for k distinct letters with comparison sorting.',
  `function solve(text: string): [string,number][] {
  const counts = «new Map<string,number>()¦new Map([["a",0]])¦new Map([["z",1]])¦new Map([["a",2]])»; ~ Start with no observed symbols.
  for (const c of text) {
    const prior = «counts.get(c) ?? 0¦counts.get(c) ?? 1¦counts.size¦counts.get(text[0]) ?? 0»; ~ Missing symbols have zero prior occurrences.
    counts.set(c, «prior+1¦prior¦1¦prior+2»); ~ One new sighting increments exactly one bucket.
  }
  const pairs = «[...counts]¦[...counts].slice(1)¦[...counts].filter(x=>x[1]>1)¦[...counts].slice(0,2)»; ~ Materialize every unique symbol and its final count.
  return «pairs.sort(([a],[b])=>a < b ? -1 : 1)¦pairs.reverse()¦pairs¦pairs.sort((a,b)=>b[1]-a[1])»; ~ Sort by ascending letter regardless of frequency.
}`,texts.map(s=>[s,[...new Set(s)].sort().map(c=>[c,[...s].filter(x=>x===c).length])])),
puzzle('stale-read','Latest Revision','Records, State machines',
  'Given [revision,value] events with nonnegative integer revisions, return the value of the first event at the highest revision, or null for an empty stream.',
  'Require strictly newer revisions. The first event at any revision wins ties.',
  'O(n) time and O(1) space.',
  `function solve(events: number[][]): number | null {
  let latest = «-1¦0¦1¦events.length»; ~ The sentinel must precede revision zero.
  let value: number | null = «null¦0¦-1¦events.length»; ~ No observed event has a value yet.
  for (const [rev, next] of events) {
    if («rev <= latest¦rev < latest¦rev >= latest¦rev === latest») continue; ~ Skip equal revisions as well as older revisions.
    latest = «rev¦next¦latest+1¦rev+2»; ~ Remember the revision of this accepted event.
    value = «next¦rev¦value ?? next¦next || null»; ~ Store even a zero payload unchanged.
  }
  return value;
}`,[[[[1,8],[1,9]],8],[[],null],[[[0,0]],0],[[[4,10],[2,3]],10],[[[0,8],[1,9]],9],[[[9,-4],[8,2]],-4]], swaps(5,0,3)),
puzzle('nested-total','Only Successful Jobs','Discriminated unions, Reduction',
  'Each job is either a success with units or a retry with delay. Sum strictly positive units from successes, cap the final sum at ten, and report remaining capacity. Narrow first, then clamp after the loop.',
  'The discriminant unlocks units. Saturate once after summing accepted work.',
  'O(n) time and O(1) space.',
  `type Job = {kind:"ok", units:number} | {kind:"retry", delay:number};
function solve(jobs: Job[]): number {
  let total = «0¦1¦-1¦jobs.length»; ~ Start with no units consumed.
  for (const job of jobs) {
    if («job.kind !== "ok"¦@TS2339:job.kind === "ok"¦@TS2339:"units" in job¦job.kind !== "ok" || job.units === 1») continue; ~ Narrow to the success variant before reading units.
    total += «Math.max(0,job.units)¦job.units¦Math.abs(job.units)¦Number(job.units > 0)»; ~ Ignore negative units and preserve positive magnitudes.
  }
  const used = «Math.min(10,total)¦Math.max(10,total)¦total¦Math.min(9,total)»; ~ Apply the ceiling after accumulating.
  return «10-used¦used¦10-total¦10+used»; ~ Subtract used units from the available capacity.
}`,sequences.map(xs=>[[{kind:'retry',delay:2},...xs.map(units=>({kind:'ok',units}))],Math.max(0,10-xs.reduce((s,x)=>s+Math.max(0,x),0))])),
puzzle('shared-prefix','Common Entrance','Strings, Search',
  'Find the longest shared prefix of two ASCII strings. Return an empty string if they share no initial characters.',
  'Every position before the counter has matched. One mismatch rules out all longer prefixes.',
  'O(min(n,m)) time and O(1) auxiliary space excluding output.',
  `function solve([a,b]: string[]): string {
  const limit = «Math.min(a.length,b.length)¦Math.min(a.length,b.length)-1¦Number(a.length>0)¦Math.floor(Math.min(a.length,b.length)/2)»; ~ Stop at the shorter length.
  let count = «0¦1¦-2¦limit»; ~ No characters have matched before scanning.
  for (let i = 0; i < limit; i++) {
    if («a[i] !== b[i]¦a[i] === b[i]¦a[i] !== b[0]¦a[0] !== b[0]») break; ~ Compare corresponding characters and stop at the first mismatch.
    count «+= 1¦= i¦+= 2¦= 1»; ~ Each consecutive match extends the prefix once.
  }
  return «a.slice(0,count)¦a.slice(count)¦a.slice(0,count*2)¦a.slice(1,count)»; ~ The exclusive endpoint equals the number of matches.
}`,[[['castle','cast'],'cast'],[['aby','abz'],'ab'],[['','a'],''],[['a','b'],''],[['aaa','aa'],'aa'],[['aba','aca'],'a']], swaps(5,0)),
puzzle('unpack-tags','Message Tags','FlatMap, Sets',
  'Flatten batches of tags, trim them, discard blanks, deduplicate case-sensitively in first-seen order and keep the final two unique tags. Follow that sequence.',
  'Trimming precedes deduplication because whitespace can disguise duplicate tags.',
  'Expected O(n) time and space in total input size.',
  `function solve(batches: string[][]): string[] {
  const flat = «batches.flat()¦batches[0] ?? []¦batches.flat().reverse()¦batches.flatMap(b=>b.slice(1))»; ~ Flatten exactly one batch level without reordering.
  const trimmed = flat.map(s=>«s.trim()¦s.trimStart()¦s.trimEnd()¦s.trim().toLowerCase()»); ~ Remove only surrounding whitespace.
  const valid = trimmed.filter(s=>«s.length > 0¦s.length > 1¦s !== "0"¦s.length === 0»); ~ Keep every nonempty string including a single character.
  const unique = «[...new Set(valid)]¦valid¦[...new Set(valid)].sort()¦valid.filter((x,i)=>valid.lastIndexOf(x)===i)»; ~ Set iteration preserves first appearances.
  return «unique.slice(-2)¦unique.slice(0,2)¦unique.slice(-1)¦unique.slice(1)»; ~ A suffix of length two also works on short inputs.
}`,[[[[' A ','b'],[' A','c']],['b','c']],[[],[]],[[['0',' ']],['0']],[[['z','x','z']],['z','x']],[[[' A ']],['A']]]),
puzzle('safe-path','Checkpoint Path','Nullish values, Optional chaining',
  'Find the first checkpoint with the requested ID. Read its optional nested reading, substitute -1 if missing or null, cap readings at 100, and return missing or the decimal reading. Supplied readings are nonnegative integers.',
  'Optional chaining propagates absence. A negative sentinel lies outside the valid range, so zero remains a legitimate reading.',
  'O(n) time and O(1) space for bounded identifiers.',
  `type Point = {id:number, data?:{reading?:number|null}};
function solve([points,id]: [Point[],number]): string {
  const point = «points.find(p=>p.id===id)¦points.find(p=>p.id!==id)¦points[0]¦points.filter(p=>p.id===id).at(-1)»; ~ Stop at the first record with the requested identifier.
  const reading = «point?.data?.reading¦@TS18048:point.data?.reading¦@TS18048:point?.data.reading¦point?.id»; ~ Both the checkpoint and its data may be absent.
  const n = «reading ?? -1¦reading || -1¦reading ?? 0¦reading ?? 1»; ~ Only null and undefined select the sentinel.
  const capped = «Math.min(100,n)¦Math.max(100,n)¦n¦Math.min(99,n)»; ~ Cap high readings while preserving negative absence.
  return «capped < 0 ? "missing" : String(capped)¦capped <= 0 ? "missing" : String(capped)¦String(capped)¦capped < 0 ? "missing" : String(n)»; ~ Zero is present and a negative value means missing.
}`,[[[[{id:2,data:{reading:0}}],2],'0'],[[[],1],'missing'],[[[{id:1},{id:2,data:{reading:120}},{id:2}],2],'100'],[[[{id:1,data:{reading:null}}],1],'missing']]),
puzzle('rolling-pairs','Adjacent Differences','Iteration, Arrays',
  'Produce the signed difference next minus previous for every adjacent pair. Take the tail, pair each item with its predecessor, compute differences, keep only increases and return the largest increase or zero.',
  'The tail index lines up with the previous position in the original sequence. Seed maximum at zero for a flat or falling signal.',
  'O(n) time and space.',
  `function solve(xs: number[]): number {
  const tail = «xs.slice(1)¦xs.slice(2)¦xs.slice(0,-1)¦xs.slice(1).reverse()»; ~ Skip the first item because it has no predecessor.
  const pairs = tail.map((x,i)=>«[xs[i],x]¦[xs[0],x]¦[xs[i+1],x]¦[i,x]»); ~ The original array at the tail index is the predecessor.
  const differences = pairs.map(([a,b])=>«b-a¦a+b¦Math.abs(b-a)¦b»); ~ Subtract earlier from later to keep direction.
  const gains = differences.filter(d=>«d>0¦d>1¦d<0¦d===1»); ~ Only strictly positive steps count.
  return gains.reduce((best,g)=>«Math.max(best,g)¦best+g¦Math.min(best,g)¦g»,0); ~ Accumulate a maximum with zero as the empty result.
}`,[...sequences,[0,1],[0,6,7]].map(xs=>[xs,Math.max(0,...xs.slice(1).map((x,i)=>x-xs[i]))])),
puzzle('clamp-retry','Retry Schedule','Retries, Exponential backoff',
  'For a zero-based attempt, compute a power-of-two factor, multiply by the positive base delay, cap at maxDelay, add signed jitter, then clamp the result to [0,maxDelay]. Attempts are 0 through 15. All times are small integers.',
  'Cap before applying jitter so a negative adjustment can still shorten a saturated retry. Clamp again to enforce the final deadline bounds.',
  'O(1) time and space.',
  `function solve([attempt,base,maxDelay,jitter]: number[]): number {
  const factor = «2 ** attempt¦2 * attempt¦2 ** (attempt+1)¦attempt+1»; ~ Attempt zero uses a factor of one.
  const raw = «base * factor¦base + factor¦factor¦base ** factor»; ~ Scale the base multiplicatively.
  const capped = «Math.min(maxDelay,raw)¦raw¦Math.max(maxDelay,raw)¦Math.min(maxDelay,base)»; ~ Limit the delay before jitter.
  const adjusted = «capped + jitter¦capped - jitter¦capped¦capped + Math.abs(jitter)»; ~ Add the signed adjustment to the capped delay.
  return «Math.max(0,Math.min(maxDelay,adjusted))¦Math.min(maxDelay,adjusted)¦Math.max(0,adjusted)¦adjusted»; ~ Enforce both lower and upper bounds on the adjusted result.
}`,[[[3,5,30,-3],27],[[0,5,30,-8],0],[[2,3,20,10],20],[[0,3,20,1],4],[[3,2,50,0],16],[[2,3,100,0],12],[[1,4,99,0],8]]),
];
