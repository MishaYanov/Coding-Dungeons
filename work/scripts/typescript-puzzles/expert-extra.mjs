import {puzzle, swaps} from './author.mjs';

// Preserve all legal interleavings of short independent updates. The canonical
// order is already included by the player, so only publish the alternatives.
function permutations(indices) {
  if (!indices.length) return [[]];
  return indices.flatMap(index => permutations(indices.filter(i => i !== index)).map(rest => [index,...rest]));
}

function alternatives(...blocks) {
  return blocks.reduce((prefixes, block) =>
    prefixes.flatMap(prefix => block.map(order => [...prefix,...order])), [[]]).slice(1);
}

export default [
puzzle('settled-manifest','The Broken Courier Fleet','Promises, Narrowing, Partial failure',
  'Deliver numbered parcels concurrently. A negative weight rejects with its positive magnitude. Other weights resolve to double their value. Return [delivered weight, rejected weight, failed indices] in request order, even with mixed outcomes. Build the jobs before awaiting, then process each result by status. Use signed integer inputs small enough for exact sums.',
  'Each settled result has a literal status that narrows its payload. The aggregate preserves input order regardless of completion order, so the loop index identifies the original parcel.',
  'O(n) work and space for n requests, including the jobs and their settled records.',
  `async function solve(weights: number[]): Promise<[number, number, number[]]> {
  const jobs = weights.map(async w => {
    if («w < 0¦w <= 0¦w > 0¦w < -1») { ~ Zero still counts as a delivery.
      throw «-w¦w¦1¦-w * 2»; ~ Throwing inside an async function rejects its promise with the original magnitude.
    }
    return «w * 2¦w¦w + 2¦Math.max(w, 2)»; ~ Successful couriers deliver twice the original weight.
  });
  const results = await Promise.«allSettled(jobs)¦allSettled(jobs.concat(jobs))¦allSettled(jobs.slice().reverse())¦allSettled([...jobs, jobs[0]])»; ~ Preserve every outcome and its original index, including rejections.
  let delivered = 0, rejected = 0;
  const failed: number[] = [];
  for (const [i, result] of results.entries()) {
    if (result.status === «"fulfilled"¦@TS2339:"rejected"¦@TS2339:results[i].status¦@TS2339:results[0].status») { ~ Narrow the exact object you are about to read.
      delivered «+= result.value¦= result.value¦+= weights[i]¦+= result.value + 1»; ~ Add every fulfilled payload once.
    } else {
      const weight: number = «result.reason¦Math.abs(result.reason) + 1¦@TS2339:result.value¦weights[i]»; ~ Only this local producer is known to reject with a number.
      rejected «+= weight¦= weight¦+= 1¦+= weight * 2»; ~ Rejections contribute their original magnitude even when consecutive parcels fail.
      failed.«push(i)¦unshift(i)¦push(i + 1)¦push(weight)»; ~ Append the zero-based request index in traversal order.
    }
  }
  return «[delivered, rejected, failed]¦[rejected, delivered, failed]¦[delivered, rejected, failed.slice(1)]¦[delivered + rejected, rejected, failed]»; ~ Keep the two totals separate and preserve the complete list of failures.
}`, [[2,-3,0,-1],[],[-1],[-3,-5,1,8],[0,1,2],[5,-2,7,-9,3]].map(xs => [xs,[
    xs.reduce((s,x)=>s+2*Math.max(0,x),0), xs.reduce((s,x)=>s+Math.max(0,-x),0),
    xs.flatMap((x,i)=>x<0?[i]:[]),
  ]]), alternatives([[0,1,2,3,4,5]], [[6,7,8],[6,8,7],[8,6,7]], [[9]])),

puzzle('arrival-budget','The Bell Tower Watermark','Streaming, Event time, Boundaries',
  'Events arrive as [timestamp, signed value] in arbitrary order. Timestamps are nonnegative integer ticks. Track the largest timestamp seen, then subtract the allowed lag to form a watermark. Accept events exactly on or above it. Return [accepted total, rejected indices, final watermark], using null for an empty stream. Update the maximum before checking each event. Record rejection before skipping the addition. All arithmetic fits safe integers.',
  'A delayed event may trail the current maximum. Keep the maximum monotone so a late packet cannot reopen older time. The acceptance boundary is inclusive.',
  'O(n) time and O(r) space for the r rejected positions, with constant extra state.',
  `function solve([lag, events]: [number, number[][]]): [number,number[],number|null] {
  let peak = «0¦1¦lag + 1¦events.length»; ~ Zero is a safe initial floor for nonnegative timestamps.
  let watermark: number|null = «null¦0¦-lag¦peak»; ~ With no arrivals there is no observed watermark.
  const rejected: number[] = [];
  let total = 0;
  for (const [i, event] of events.entries()) {
    const time = «event[0]¦event[1]¦i¦events[0][0]»; ~ Read event time independently of arrival position.
    peak = «Math.max(peak, time)¦time¦Math.min(peak, time)¦Math.max(peak + 1, time)»; ~ An out-of-order timestamp cannot lower the high-water mark.
    watermark = «peak - lag¦time - lag¦peak + lag¦Math.max(0, peak - lag)»; ~ A negative watermark is valid at the beginning of a stream.
    const late = «time < watermark¦time <= watermark¦time < peak¦time > watermark»; ~ The exact boundary still belongs to the accepted interval.
    if (late) {
      rejected.«push(i)¦push(time)¦unshift(i)¦push(i+1)»; ~ Clients need original positions in arrival order.
      «continue¦break¦total += event[1]¦total = 0»; ~ Discard just this event and keep scanning.
    }
    total «+= event[1]¦= event[1]¦+= Math.abs(event[1])¦+= time»; ~ Preserve negative adjustments in the aggregate.
  }
  return «[total,rejected,watermark]¦[total,rejected,peak]¦[total,rejected.slice(1),watermark]¦[total-rejected.length,rejected,watermark]»; ~ Report the final threshold even when the last event was discarded.
}`, [
  [[2,[[7,3],[5,-1],[4,9],[6,2]]],[4,[2],5]],
  [[1,[]],[0,[],null]], [[1,[[4,2],[10,3]]],[5,[],9]],
  [[4,[[0,3]]],[3,[],-4]],
  [[0,[[0,1],[0,3],[4,2],[1,5],[0,-1],[4,1]]],[7,[3,4],4]],
  [[2,[[10,-3],[1,4],[2,5],[9,2],[11,6],[8,3]]],[5,[1,2,5],9]],
], swaps(10,0)),
puzzle('generic-ledger','The Typed Ledger','Generics, Indexed access, Joins',
  'Build a reusable index for any row type T and chosen key K. Each bucket must retain every row in input order. Use it to return one list of signed amounts per requested guild, preserving repeated requests and returning an empty list for a missing guild. Build the index once before mapping requests. Build a fresh bucket only as needed and write it back after appending the row.',
  'K extends keyof T ties each lookup key to the chosen property. A Map handles arbitrary guild names, including names shared with built-in object properties. Arrays retain duplicate rows.',
  'Expected O(n + q + m) time and O(n + q + m) space for n rows, q requests and m returned amounts.',
  `function indexBy<T, K extends «keyof T¦@TS2536:string¦@TS2536:unknown¦@TS2345:never»>(rows: readonly T[], key: K) { ~ Only a property name of T is safe to read on every row.
  const result = new Map<«T[K], T[]¦@TS2345:K, T[]¦@TS2345:string, T[]¦@TS2345:T[K], T»>(); ~ Bucket keys are property values, while each bucket contains whole rows.
  for (const row of rows) {
    const id = «row[key]¦rows[0][key]¦@TS2345:key¦@TS2345:row»; ~ Read the selected property on the current row.
    const bucket = «result.get(id) ?? []¦result.get(id)?.slice(1) ?? []¦result.get(id) ?? [row]¦result.get(rows[0][key]) ?? []»; ~ Preserve previous entries for this exact key and allocate an empty array on a miss.
    bucket.«push(row)¦unshift(row)¦push(rows[0])¦push(row,row)»; ~ Appending once retains arrival order within a guild.
    result.set(«id,bucket¦id,bucket.slice(-1)¦rows[0][key],bucket¦id,[...bucket,row]»); ~ Register new buckets and keep the full updated group.
  }
  return result;
}
type Entry = { guild: string, amount: number };
function solve([rows, requests]: [Entry[], string[]]): number[][] {
  const index = indexBy(«rows,"guild"¦rows.slice(1),"guild"¦@TS2345:rows,"amount"¦rows.filter(row => row.amount > 0),"guild"»); ~ Choosing guild gives a Map with string keys and Entry arrays.
  return «requests¦[...new Set(requests)]¦requests.slice().sort()¦[...index.keys()]».map(name => { ~ One output per request preserves duplicate requests and their order.
    const matches = «index.get(name) ?? []¦index.get(name) ?? rows¦index.get(requests[0]) ?? []¦index.get(name)?.slice(0,1) ?? []»; ~ Missing guilds contribute empty lists.
    return matches.map(row => «row.amount¦Math.abs(row.amount)¦row.guild.length¦rows[0].amount»); ~ Project the original signed amount from each matching row.
  });
}`, [
  [[[{guild:'b',amount:-4},{guild:'a',amount:7},{guild:'b',amount:0}],['b','lost','a','b']],[[-4,0],[],[7],[-4,0]]],
  [[[],['lost']],[[]]],
  [[[{guild:'__proto__',amount:3},{guild:'__proto__',amount:5}],['__proto__']],[[3,5]]],
  [[[{guild:'a',amount:-1},{guild:'b',amount:7}],[]],[]],
]),

puzzle('escrow-events','Escrow by Exhaustion','Discriminated unions, Event sourcing, Exhaustiveness',
  'Replay valid escrow events. A hold reserves a positive amount, a release frees it, and a capture moves it from held to paid. Releases and captures never exceed the held amount. Count captures. Return [held, paid, capture count]. Make the default branch prove at compile time that every variant was handled. Apply all three capture updates before the next event. All amounts and totals are safe integers.',
  'The tag narrows the union to the matching payload. Once every case exits the switch, the default receives never. Adding a new variant will force an explicit decision about its effect.',
  'O(n) time and O(1) auxiliary space.',
  `type Change = {kind:"hold", amount:number} | {kind:"release", refund:number}
  | {kind:"capture", charge:number};
function solve(events: Change[]): number[] {
  let held = «0¦events.length¦1¦-1», paid = 0, captures = 0; ~ Escrow begins empty regardless of the number of events.
  for (const e of «events¦events.slice(1)¦events.slice(0,-1)¦events.concat(events)») { ~ Each event contributes exactly once.
    switch («e.kind¦@TS2339:events[0].kind¦@TS2339:String(e.kind)¦@TS2339:e.kind.toLowerCase()») { ~ Switching on this literal discriminant narrows the corresponding object.
      case "hold":
        held «+= e.amount¦= e.amount¦+= 1¦-= e.amount»; ~ Multiple holds accumulate.
        break;
      case "release":
        held «-= e.refund¦+= e.refund¦= e.refund¦-= 1»; ~ Released funds leave escrow without becoming payments.
        break;
      case "capture":
        held «-= e.charge¦+= e.charge¦= e.charge¦-= 1»; ~ A capture consumes the charged portion of the hold.
        paid «+= e.charge¦= e.charge¦+= held¦+= 1»; ~ Preserve all prior payments.
        captures «+= 1¦+= e.charge¦= 1¦+= paid»; ~ Count capture events independently of their amounts.
        break;
      default: {
        const exhaustive: never = «e¦@TS2322:e.kind¦@TS2322:events[0]¦@TS2322:undefined»; ~ Assigning the remaining variant to never turns missing cases into type errors.
        return exhaustive;
      }
    }
  }
  return «[held,paid,captures]¦[paid,held,captures]¦[held+paid,paid,captures]¦[held,captures,paid]»; ~ Expose the remaining reserve, cumulative payments and event count in the agreed order.
}`, [
  [[{kind:'hold',amount:10},{kind:'capture',charge:4},{kind:'release',refund:2}],[4,4,1]],
  [[],[0,0,0]],
  [[{kind:'hold',amount:6},{kind:'hold',amount:8},{kind:'capture',charge:5},{kind:'capture',charge:6}],[3,11,2]],
  [[{kind:'hold',amount:4},{kind:'release',refund:4},{kind:'hold',amount:7}],[7,0,0]],
], alternatives([[0,1,2,3,4]], permutations([5,6,7]), [[8,9]])),
puzzle('shared-flight','One Flight per Rune','Promises, Memoization, Concurrency',
  'Launch one asynchronous lookup per distinct rune, keyed case-sensitively within a batch. A lookup returns the rune’s UTF-16 length plus its one-based launch number. Pass the same pending promise to repeat callers, then await the batch in request order. Return [launch count, results]. Keep the counter and cache local. Define the loader before mapping requests.',
  'The first caller puts its promise in the map synchronously, before the next callback can observe a miss. Promise.all preserves request order and reports duplicate requests separately. This cache lives for one batch.',
  'Expected O(n) work and O(n) space for n requests, assuming constant-time key operations. There are k launches for k distinct runes.',
  `async function solve(keys: string[]): Promise<[number, number[]]> {
  let launches = «0¦1¦keys.length¦-1»; ~ Each batch starts with zero actual launches.
  const cache = new Map<string, «Promise<number>¦@TS2345:number¦@TS2345:Promise<string>¦@TS2345:Promise<Promise<number>>»>(); ~ Share pending numeric results so every caller observes the same operation.
  async function load(key: string) {
    const ticket = «++launches¦launches++¦launches += key.length¦launches += 2»; ~ Allocate a one-based ordinal only when load really starts.
    return «ticket + key.length¦ticket¦launches * key.length¦ticket + [...key].length»; ~ JavaScript string length counts UTF-16 code units.
  }
  const jobs = keys.map(key => {
    const prior = cache.get(«key¦key.toLowerCase()¦keys[0]¦String(key.length)»); ~ Reuse exactly the same rune, respecting case.
    if (prior) return «prior¦load(key)¦Promise.resolve(launches)¦Promise.resolve(key.length)»; ~ Return the stored promise before launching any duplicate work.
    const pending = load(«key¦keys[0]¦key.trim()¦String(launches)»); ~ Supply the unmodified key to the first lookup.
    cache.set(«key,pending¦keys[0],pending¦key,Promise.resolve(launches)¦String(key.length),pending»); ~ Publish the pending result under the original key before the callback returns.
    return pending;
  });
  const values = await Promise.all(«jobs¦jobs.slice().reverse()¦[...cache.values()]¦jobs.slice(1)»); ~ Resolve one entry per request in its input position.
  return «[launches,values]¦[keys.length,values]¦[launches,values.slice(1)]¦[launches,[...new Set(values)]]»; ~ Report actual launches alongside every delivered value.
}`, [
  [['aa','b','aa','b'],[2,[3,3,3,3]]],
  [[],[0,[]]],
  [['A','a','A','a','xyz'],[3,[2,3,2,3,6]]],
  [['','🚪',' x ','','🚪'],[3,[1,4,6,1,4]]],
  [['foo','x','foo','foo','z','x'],[3,[4,3,4,4,4,3]]],
], swaps(10,0)),

puzzle('critical-forge','Critical Forge Schedule','Graphs, Dynamic programming, Scheduling',
  'Jobs arrive in topological order as [positive duration, distinct prerequisite indices]. Unlimited workers start a job as soon as its prerequisites finish. Return [last finish, number of prerequisite chains achieving it], counting a source by itself as one chain. For no jobs return [0,0]. Process predecessors in input order, record the finish before its count, then update the overall result. All arithmetic fits safe integers.',
  'A job starts at the latest predecessor finish. Replace the accumulated count on a later finish and add counts on a tie. With positive durations the source baseline of zero cannot tie a real predecessor. Apply the same rule to the final finish across jobs.',
  'O(n + e) time and O(n) auxiliary space for n jobs and e prerequisite links.',
  `function solve(jobs: [number,number[]][]): [number,number] {
  const end: number[] = [], ways: number[] = [];
  let latest = 0, count = 0;
  for (const [duration, deps] of jobs) {
    let start = 0, paths = «1¦0¦deps.length¦ways.length»; ~ A source contributes one chain consisting of itself.
    for (const i of «deps¦deps.slice(1)¦deps.slice(0,1)¦deps.concat(deps)») { ~ Inspect each prerequisite exactly once.
      if («end[i] > start¦end[i] >= start¦end[i] < start¦end[i] > latest») { ~ A strictly later finish supersedes all prior candidate chains.
        start = «end[i]¦duration¦latest¦start + end[i]»; ~ This predecessor becomes the blocking time.
        paths = «ways[i]¦1¦paths + ways[i]¦deps.length»; ~ Replace the count with the number of chains reaching this new blocker.
      } else if (end[i] === start) {
        paths «+= ways[i]¦+= 1¦= ways[i]¦+= paths»; ~ Tied predecessors supply disjoint chain endings.
      }
    }
    const finish = «start + duration¦Math.max(start,duration)¦latest + duration¦duration»; ~ Each job consumes its full duration after its own dependencies complete.
    end.push(finish);
    ways.push(«paths¦count¦1¦deps.length»); ~ Future dependents need this job’s entire chain multiplicity.
    if (finish > latest) {
      latest = finish;
      count = «paths¦count + paths¦1¦ways.length»; ~ An improved global finish discards earlier candidates.
    } else if (finish === latest) {
      count «+= paths¦+= 1¦= paths¦+= count»; ~ Different terminal jobs can finish together with unequal numbers of chains.
    }
  }
  return [latest,count];
}`, [
  [[[2,[]],[2,[]],[3,[0,1]]],[5,2]],
  [[],[0,0]],
  [[[1,[]],[2,[]],[2,[]],[1,[0,1,2]],[1,[1]],[2,[3,4]]],[5,3]],
  [[[4,[]],[2,[]],[2,[1]],[1,[0,2]],[1,[0]]],[5,3]],
  [[[2,[]],[2,[]],[1,[0,1]],[3,[]],[2,[3,2]],[5,[]]],[5,4]],
  [[[1,[]],[1,[]],[1,[0,1]],[1,[0,1]],[1,[2,3]]],[3,4]],
  [[[1,[]],[1,[]],[2,[]],[1,[0,1]]],[2,3]],
  [[[1,[]],[2,[]],[3,[]],[1,[0,1,2]]],[4,1]],
  [[[2,[]],[2,[]],[3,[]],[1,[0,1,2]]],[4,1]],
], swaps(10,3)),
puzzle('customs-parser','Customs at the Unknown Gate','Unknown, Narrowing, Validation',
  'Read an array of arbitrary JSON values. Keep only non-array objects with a string id that is nonempty after trimming, and an integer quantity from 0 through 99. Return [trimmed id, quantity] pairs in arrival order, retaining duplicates. Reject coercions. Check shape before casting. Finish validating the id before reading the quantity.',
  'The input type forces a sequence of runtime checks. A record with unknown values permits field lookup while retaining the obligation to validate each field. JSON objects here have ordinary unmodified prototypes. The id and quantity names are absent from those prototypes.',
  'O(n + s) time for n records and s inspected string code units. The result and trimmed strings require O(n + s) space.',
  `function solve(items: unknown[]): [string,number][] {
  const out: [string,number][] = [];
  for (const raw of «items¦items.slice(1)¦items.filter(Boolean).slice(1)¦items.slice(0,2)») { ~ Keep every input position in arrival order.
    if («typeof raw !== "object" || raw === null || Array.isArray(raw)¦typeof raw !== "object" || Array.isArray(raw)¦@TS2352:typeof raw !== "object" || raw === null || !Array.isArray(raw)¦typeof raw !== "object" || raw === null || Array.isArray(raw) || Object.keys(raw).length > 1») continue; ~ Null passes the typeof object test. Exclude it before reading any fields.
    const row = raw as «Record<string,unknown>¦@TS2339:object¦@TS18046:unknown¦@TS2339:Record<"name",unknown>»; ~ Describe a readable dictionary while leaving every field unknown.
    const id = «row.id¦row.name¦row.quantity¦String(row.id)»; ~ Read the identifier without coercing numbers or missing values.
    if (typeof id !== "string") continue;
    const name = «id.trim()¦id.trimStart()¦id.trimEnd()¦id.trim().toLowerCase()»; ~ Remove surrounding whitespace while preserving case and interior spacing.
    if («!name¦!id¦name.length < 2¦name.includes(" ")») continue; ~ Reject identifiers that become empty after trimming.
    const quantity = «row.quantity¦Number(row.quantity)¦row.count¦row.id»; ~ Preserve the original JSON type until validation.
    if (typeof quantity !== "number" || !Number.«isInteger(quantity)¦isFinite(quantity)¦isNaN(quantity)¦isInteger(Math.round(quantity))») continue; ~ Finite fractions still violate the integer contract.
    if («quantity < 0 || quantity > 99¦quantity <= 0 || quantity > 99¦quantity < 0 || quantity >= 99¦quantity < 0 && quantity > 99») continue; ~ Both endpoints are valid.
    out.«push([name,quantity])¦push([id,quantity])¦unshift([name,quantity])¦push([name,Math.max(1,quantity)])»; ~ Pair the normalized identifier with the validated quantity and retain duplicates.
  }
  return out;
}`, [
  [[{id:' A ',quantity:0},{id:'B',quantity:'2'},null],[['A',0]]],
  [[{id:'  ',quantity:2},{id:'West Bay',quantity:99}],[['West Bay',99]]],
  [[{},7,[],false,{id:42,quantity:1},{id:'x',quantity:null},{id:'x',quantity:true}],[]],
  [[{id:' X',quantity:5},{id:'Y ',quantity:2},{id:'Y ',quantity:2}],[['X',5],['Y',2],['Y',2]]],
  [[{id:'a',quantity:-1},{id:'b',quantity:100},{id:'c',quantity:3.5}],[]],
]),

puzzle('profile-history','Snapshots of a Shape-Shifter','Partial, Readonly, Null handling',
  'Start with [name, badge, rank] equal to ["guest","plain",0]. Apply a sequence of partial patches and return the whole history, including that initial snapshot. Omitted fields inherit their old values. An explicit null resets only the badge to "plain". Preserve empty strings, case and zero ranks. Compute all three fields before appending each snapshot.',
  'Partial allows omission while the badge union separately models a reset. Nullish coalescing preserves meaningful falsy values. Each transition creates a separate tuple, so later patches leave earlier states intact.',
  'O(n) time and O(n) result space for n patches, sharing immutable strings.',
  `type Fields = {name:string, badge:string|null, rank:number};
type Snapshot = readonly [string,string,number];
function solve(patches: «Partial<Fields>[]¦@TS2339:Partial<Pick<Fields,"badge">>[]¦@TS2339:Partial<Omit<Fields,"name">>[]¦@TS18046:unknown[]»): Snapshot[] { ~ Keep all three typed fields available even when a patch omits some.
  const history: Snapshot[] = [«["guest","plain",0]¦["","plain",0]¦["guest","",0]¦["guest","plain",1]»]; ~ Include a real initial snapshot even when there are no patches.
  for (const p of «patches¦patches.slice(1)¦patches.slice().reverse()¦patches.filter(p => p.name !== undefined)») { ~ Every patch contributes one new history entry.
    const prev = «history[history.length - 1]¦history[0]¦history[Math.max(0,history.length - 2)]¦history[history.length]»; ~ Each transition builds on the immediately preceding snapshot.
    const name = «p.name ?? prev[0]¦p.name || prev[0]¦p.name ?? "guest"¦p.name ?? prev[1]»; ~ An empty string is a deliberate name.
    const reset = «p.badge === null¦p.badge == null¦!p.badge¦p.badge === undefined»; ~ Only explicit null requests a reset.
    const badge = reset ? "plain" : «p.badge ?? prev[1]¦p.badge || prev[1]¦p.badge ?? "plain"¦p.badge ?? prev[0]»; ~ A missing badge inherits the previous badge, even an empty one.
    const rank = «p.rank ?? prev[2]¦p.rank || prev[2]¦p.rank ?? 0¦p.rank ?? history.length»; ~ Preserve a supplied zero and inherit only on omission.
    history.push(«[name,badge,rank]¦[badge,name,rank]¦[name,badge,prev[2]]¦[name,prev[1],rank]»); ~ Store all three newly computed values together.
  }
  return «history¦history.slice(1)¦history.slice(-1)¦history.reverse()»; ~ Keep every snapshot in chronological order.
}`, [
  [[{badge:'oak',rank:4},{name:'Ada'},{badge:null,rank:0}],[['guest','plain',0],['guest','oak',4],['Ada','oak',4],['Ada','plain',0]]],
  [[],[['guest','plain',0]]],
  [[{name:'',badge:'',rank:1},{}],[['guest','plain',0],['','',1],['','',1]]],
  [[{name:'Aria',badge:'gold',rank:8},{badge:''},{name:'',rank:0},{badge:null}],
    [['guest','plain',0],['Aria','gold',8],['Aria','',8],['','',0],['','plain',0]]],
], alternatives([[0,1,2]], permutations([3,4,5,6,7]).filter(order =>
  [4,6,7].every(field => order.indexOf(3) < order.indexOf(field)) && order.indexOf(5) < order.indexOf(6)), [[8,9]])),
puzzle('cooldown-contracts','The Contract Cooldown','Binary search, Dynamic programming, Scheduling',
  'Choose nonoverlapping contracts for one worker. Each [start, end, profit] has integer start < end and positive profit. After earning profit at end, wait a nonnegative cooldown before starting another contract. Equality is allowed. Return the maximum profit, or zero for no work. Sort a copy by finish and initialize the empty prefix before the loop. For each contract, compute the compatible prefix by binary search, then compare taking and skipping each contract. All arithmetic fits safe integers.',
  'The best schedule through a contract either skips it or combines it with an optimal compatible prefix. Sorted finishes let an upper-bound search count all earlier jobs whose cooldown expires in time.',
  'O(n log n) time with a comparison sort and O(n) extra space for the sorted copy and prefix table.',
  `type Contract = [number,number,number];
function solve([gap, jobs]: [number,Contract[]]): number {
  const sorted = «jobs.slice()¦jobs.slice(1)¦jobs.slice(0,-1)¦jobs.filter(j => j[0] > 0)»; ~ Include every candidate while leaving the caller’s array untouched.
  sorted.sort(«(a,b) => a[1]-b[1]¦(a,b) => a[0]-b[0]¦(a,b) => b[1]-a[1]¦(a,b) => a[2]-b[2]»); ~ Finish order makes compatible earlier contracts a prefix.
  const best = [«0¦1¦gap¦jobs.length»]; ~ A prefix of length zero earns nothing.
  for (const [i, job] of sorted.entries()) {
    const deadline = «job[0]-gap¦job[0]+gap¦job[1]-gap¦job[0]»; ~ A prior job must finish early enough to leave the full cooldown.
    let lo = 0, hi = i;
    while (lo < hi) {
      const mid = Math.floor((lo+hi)/2);
      const end = «sorted[mid][1]¦sorted[mid][0]¦sorted[mid][2]¦sorted[lo][1]»; ~ Compare the middle contract’s finish with the deadline.
      if («end <= deadline¦end < deadline¦end >= deadline¦end === deadline») lo = mid+1; ~ Equality permits the prior contract and advances past it.
      else hi = mid;
    }
    const take = «job[2]+best[lo]¦job[2]+best[i]¦job[2]¦job[2]+best[Math.max(0,lo-1)]»; ~ The insertion index counts compatible jobs, matching the prefix table exactly.
    const skip = «best[i]¦best[lo]¦best[0]¦best[Math.max(0,i-1)]»; ~ Skipping preserves the best schedule through every earlier contract.
    best.push(«Math.max(take,skip)¦take+skip¦Math.min(take,skip)¦take»); ~ Taking and skipping are mutually exclusive choices.
  }
  return «best[sorted.length]¦best[0]¦best[Math.max(0,sorted.length-1)]¦best.length»; ~ The final prefix covers every job.
}`, [
  [[1,[[4,5,8],[0,3,6],[0,5,12]]],14],
  [[3,[]],0],
  [[0,[[0,1,10],[1,2,4],[2,3,8],[1,5,30],[4,6,1]]],40],
  [[2,[[0,2,3],[3,4,10],[6,7,7],[9,10,4]]],21],
  [[0,[[1,10,20],[2,3,6],[3,4,7],[4,6,8],[6,8,1]]],22],
  [[1,[[3,9,2],[1,2,11],[1,4,19],[5,6,8],[5,7,6],[8,9,7]]],34],
  [[1,[[0,1,10],[3,4,7],[4,5,20],[5,9,3],[6,8,2]]],32],
], alternatives([[0,1,2],[0,2,1],[2,0,1]], [[3,4,5]], permutations([6,7]), [[8,9]])),

puzzle('retry-transcript','The Retry Transcript','Promises, Error handling, Backoff',
  'Simulate sequential calls with a finite script. A positive integer resolves successfully, a negative integer rejects with its magnitude as the minimum retry delay, and zero throws a permanent error. Return [result or null, attempted start ticks]. Start at tick zero. On transient failure wait the larger of the server minimum and the current local delay. Double only the local delay after scheduling, capping it at cap. The initial delay is 1 and cap is at least 1. Use safe integer arithmetic. Record each tick before awaiting its call.',
  'Await inside the try block to observe rejected promises there. A caught value starts as unknown, so isolate numeric retry requests. A server minimum can exceed the local cap and does not change the local exponential sequence.',
  'O(a) work and result space for a attempted calls. Only one call is outstanding at a time.',
  `async function solve([cap, script]: [number,number[]]): Promise<[number|null,number[]]> {
  async function call(step: number) {
    if (step === 0) throw new Error("permanent");
    if (step < 0) throw «-step¦step¦1¦Math.min(cap,-step)»; ~ Expose the positive server minimum without applying the local cap.
    return step;
  }
  let now = 0, delay = «1¦cap¦2¦0»; ~ The first local interval is one tick regardless of cap.
  const ticks: number[] = [];
  for (const step of «script¦script.slice(1)¦script.filter(Boolean)¦script.slice(0,2)») { ~ Consume the finite script in order until the first terminal outcome.
    ticks.«push(now)¦push(delay)¦unshift(now)¦push(now+delay)»; ~ Record the actual start, including the first attempt at tick zero.
    try {
      const value = «await call(step)¦@TS2322:call(step)¦await call(Math.abs(step))¦await call(script[0])»; ~ Awaiting here sends a rejection to this catch block.
      return «[value,ticks]¦[step+1,ticks]¦[null,ticks]¦[value,ticks.slice(0,-1)]»; ~ The first successful result terminates the sequence.
    } catch (error) {
      if («typeof error !== "number"¦@TS2345:error instanceof Error¦@TS2345:typeof error === "number"¦typeof error !== "number" || error > cap») break; ~ A nonnumeric failure is terminal. The numeric branch can safely perform arithmetic.
      now += «Math.max(delay,error)¦Math.min(delay,error)¦delay + error¦Math.min(cap,Math.max(delay,error))»; ~ Honor both lower bounds even when the server asks for more than the local cap.
      delay = «Math.min(cap,delay*2)¦Math.min(cap,Math.max(delay,error)*2)¦delay*2¦Math.min(cap,delay+1)»; ~ Grow the local sequence independently of the server suggestion.
    }
  }
  return «[null,ticks]¦[0,ticks]¦[null,ticks.slice(1)]¦[null,[...ticks,now]]»; ~ Exhaustion and permanent failure share a null result. No additional call starts.
}`, [
  [[4,[-7,-1,5]],[5,[0,7,9]]],
  [[2,[-1,0,9]],[null,[0,1]]],
  [[3,[]],[null,[]]],
  [[3,[-1,-1,-1,-1,8]],[8,[0,1,3,6,9]]],
  [[8,[-1,-1,-1,-1]],[null,[0,1,3,7]]],
  [[1,[-3,-4,1,0]],[1,[0,3,7]]],
  [[2,[9,-1]],[9,[0]]],
]),
];
