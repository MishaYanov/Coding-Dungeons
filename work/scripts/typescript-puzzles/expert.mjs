import extra from './expert-extra.mjs';
import medium from './medium.mjs';
import {system} from './systems.mjs';
import {swaps} from './author.mjs';

const build = (...args) => system(medium,...args);

export default [
...extra,
build('packet-narrow','revision-inbox','The Revision Inbox','Event sourcing, Deduplication',
  'Metadata is [tenant, revision] with nonnegative integer revisions. Publish only the highest revision for each tenant. Last arrival wins equal revisions. Emit winners in their actual arrival order. Keep a tenant-to-row map, compare the prior revision before updating, then sort the winning row indexes.',
  'A Map replacement preserves the key’s insertion position. Sorting stored indexes restores the arrival order of the winning revisions.',
  'expected O(n log n) time with comparison sorting and O(n) space.',
  `async function solve(rows: [[string,number],Payload][]): Promise<Output> {
  const latest = new Map<string,number>();
  for (const [i,[[tenant,revision]]] of rows.entries()) {
    const prior = «latest.get(tenant)¦latest.get(tenant.toLowerCase())¦latest.get(String(i))¦latest.get(String(revision))»; ~ The tenant identifies the previous winner.
    if (prior !== undefined && «rows[prior][0][1] > revision¦rows[prior][0][1] >= revision¦rows[prior][0][1] < revision¦prior > revision») continue; ~ Strict comparison lets equal revisions replace the earlier row.
    latest.set(tenant, «i¦revision¦0¦prior ?? i»); ~ Store the winning row index so its payload remains available.
  }
  const chosen = «[...latest.values()]¦[...latest.values()].slice(1)¦[...rows.keys()]¦[...latest.keys()].map(Number)»; ~ Values hold the selected indexes, one per tenant.
  const out: Output = [];
  for (const i of chosen.sort(«(a,b)=>a-b¦(a,b)=>b-a¦()=>0¦(a,b)=>rows[a][0][1]-rows[b][0][1]»)) { ~ Index order reconstructs arrival order after replacements.
    out.push([i,await evaluate(rows[i][1])]);
  }
  return out;
}`,['a',1],[[[['A',4],['b',1],['A',4],['A',2]],[1,2]],[[['u',0],['v',0],['u',1]],[1,2]],[[['A',5],['A',2]],[0]],[[['a',2],['b',1]],[0,1]],[[],[]]]),
build('clamp-retry','dead-letter','Last Chance Queue','Retries, State machines',
  'Metadata is [id, state] with state retry, ok or fatal. Process in arrival order. Ignore all events for a closed ID. Computing a tentative count before the closed check is fine. An ok closes silently. A fatal event or third retry closes the ID and dispatches that row to the dead-letter queue. Count only retry events. Record the count before checking terminal status.',
  'A closed-ID set prevents duplicate terminal work. Keep independent retry counts so interleaved tasks cannot spend one another’s budgets.',
  'expected O(n) time and O(n) space.',
  `type Status = "ok" | "retry" | "fatal";
async function solve(rows: [[string,Status],Payload][]): Promise<Output> {
  const closed = new Set<string>(), attempts = new Map<string,number>();
  const out: Output = [];
  for (const [i,[[id,status],payload]] of rows.entries()) {
    if («closed.has(id)¦!closed.has(id)¦closed.size > 0¦attempts.has(id)») continue; ~ A terminal event seals only its own ID.
    const n = «(attempts.get(id) ?? 0) + Number(status==="retry")¦attempts.size+1¦i+1¦attempts.get(id) ?? 0»; ~ Only a retry increases this ID’s count.
    attempts.set(id,n);
    if («status==="retry" && n<3¦status==="retry" && n<=3¦status==="retry" && n<2¦status==="retry"») continue; ~ A retry remains pending through the second attempt.
    closed.add(«id¦String(i)¦status¦id.toUpperCase()»); ~ Remember the terminal ID before examining later events.
    if («status!=="ok"¦status==="fatal"¦status!=="retry"¦status==="ok"») out.push([i,await evaluate(payload)]); ~ Only failures enter the dead-letter queue.
  }
  return out;
}`,['x','fatal'],[[[['x','retry'],['y','ok'],['x','retry'],['x','retry'],['x','fatal']],[3]],[[['x','ok'],['x','fatal']],[]],[[['x','fatal'],['y','fatal']],[0,1]],[[['x','retry'],['y','retry'],['x','retry']],[]],[[['t','retry'],['t','retry'],['t','retry']],[2]],[[['x','ok'],['y','retry'],['y','retry'],['y','retry']],[3]]],swaps(5,0,3)),
build('median','sensor-shards','Fair Sensor Polling','Queues, Scheduling',
  'Metadata is a shard name. Poll one pending row from each shard per round, visiting shards in first-seen order and preserving FIFO order inside each shard. Build shard queues of row indexes, then traverse by round number. Stop after n rounds at the latest.',
  'Partitioning by shard prevents a busy channel from monopolizing the first round. A Map preserves discovery order.',
  'O(nk) time and O(n) space with k shards and expected constant-time lookups.',
  `async function solve(rows: [string,Payload][]): Promise<Output> {
  const groups = new Map<string,number[]>();
  for (const [i,[name]] of rows.entries()) {
    const bucket = «groups.get(name) ?? []¦groups.get(name.toLowerCase()) ?? []¦[i]¦groups.get(String(i)) ?? []»; ~ Recover this exact shard’s queue or start an empty one.
    bucket.«push(i)¦unshift(i)¦push(0)¦push(bucket.length)»; ~ Appending preserves FIFO and keeps original positions.
    groups.set(name,bucket);
  }
  const out: Output = [];
  for (let round=0; round<rows.length; round++) {
    for (const bucket of «groups.values()¦[...groups.values()].reverse()¦[...groups.values()].slice(1)¦[...groups.values()].slice(0,1)») { ~ Map iteration visits every shard in first-seen order.
      const i = «bucket[round]¦bucket[0]¦bucket[round+1]¦bucket.at(-1)»; ~ The round selects the same queue offset within each shard.
      if («i!==undefined¦i!>0¦i===0¦i!==undefined && round===0») out.push([i!,await evaluate(rows[i!][1])]); ~ A missing offset is undefined and index zero is valid.
    }
  }
  return out;
}`,'A',[[['A','A','b','C','b'],[0,2,3,1,4]],[[],[]],[['x','x','x'],[0,1,2]]]),
build('stale-read','fenced-owner','Fencing Tokens','Concurrency, Monotonicity',
  'Metadata is [resource, fencingToken, sequence]. All numbers are nonnegative. For each resource accept only strictly increasing lexicographic pairs. A newer token resets the sequence constraint. Emit accepted rows in arrival order. Read both previous fields in either order. Update the remembered pair only after accepting the new one.',
  'A generation distinguishes a newly elected owner from a delayed old owner. Sequence numbers break ties only inside the same generation.',
  'expected O(n) time and O(n) space.',
  `async function solve(rows: [[string,number,number],Payload][]): Promise<Output> {
  const seen = new Map<string,[number,number]>();
  const out: Output = [];
  for (const [i,[[key,token,seq],payload]] of rows.entries()) {
    const previous = «seen.get(key)¦seen.get(key.toLowerCase())¦seen.get(String(i))¦seen.get(String(seq))»; ~ Look up the last accepted pair for this resource.
    const t = «previous?.[0] ?? -1¦previous?.[1] ?? -1¦previous?.[0] ?? 1¦-1»; ~ A sentinel below every valid token permits the first event.
    const s = «previous?.[1] ?? -1¦previous?.[0] ?? -1¦(previous?.[1] ?? -1)*2¦-1»; ~ Read the sequence from the second field with a negative sentinel.
    if («token<t || (token===t && seq<=s)¦token<t || seq<=s¦token<t || (token===t && seq<s)¦token<=t») continue; ~ Only a tied generation needs a strict sequence comparison.
    seen.set(key,«[token,seq]¦[seq,token]¦[token,0]¦[0,seq]»); ~ The next comparison needs both fields of this accepted pair.
    out.push([i,await evaluate(payload)]);
  }
  return out;
}`,['x',1,2],[[[['X',2,4],['X',3,0],['X',2,9]],[0,1]],[[['X',1,4],['X',1,4],['X',1,5]],[0,2]],[[['a',0,0],['b',0,0]],[0,1]],[[['A',3,7],['A',3,3]],[0]],[[['x',3,5],['x',2,1],['x',3,4]],[0]]],swaps(5,1)),
build('shared-prefix','mirror-commit','Two Mirror Commit','Coordination, Quorums',
  'Metadata is [key, mirror], where mirror is 0 or 1. Publish exactly the row that first brings each key to two distinct mirrors, preserving arrival order. Read the current mask and derive the mirror bit in either order. Compute the updated mask, persist it, then test the transition.',
  'A two-bit mask makes repeated acknowledgments idempotent. Detect the transition into the full mask to publish only once.',
  'expected O(n) time and O(n) space.',
  `async function solve(rows: [[string,number],Payload][]): Promise<Output> {
  const masks = new Map<string,number>();
  const out: Output = [];
  for (const [i,[[key,mirror],payload]] of rows.entries()) {
    const before = «masks.get(key) ?? 0¦masks.get(key) ?? 1¦masks.get(key) ?? 2¦masks.size»; ~ An unseen key has no mirror acknowledgments.
    const bit = «1<<mirror¦mirror¦1¦2»; ~ Each mirror contributes a separate bit.
    const after = «before|bit¦before^bit¦before+bit¦before&bit»; ~ Bitwise OR keeps prior votes even on a duplicate.
    masks.set(key,«after¦before¦bit¦3»); ~ Persist the cumulative mask for the next acknowledgment.
    if («before!==3 && after===3¦after===3¦before===3¦after!==0») out.push([i,await evaluate(payload)]); ~ Fire only when this event completes the mask.
  }
  return out;
}`,{batch:[['x',0],['x',1]],selected:[1]},[[[['x',0],['x',1],['x',0],['x',1]],[1]],[[['y',1],['y',1],['y',0]],[2]],[[['x',0],['z',1],['z',0],['x',1]],[2,3]]],swaps(5,0)),
build('gate-window','quiet-flush','Debounced Dispatch','Timers, Streaming',
  'Metadata is a nondecreasing integer timestamp. Consecutive gaps under 4 ticks extend the same burst. Dispatch its final row, including the final burst at end of stream. Emit in time order. Read the next timestamp, then calculate the gap using infinity at EOF. Bind the end index only after confirming the burst is complete.',
  'Looking ahead once per row distinguishes a pending burst from a completed one. The EOF sentinel flushes even a single isolated arrival.',
  'O(n) time and O(1) auxiliary space beyond output.',
  `async function solve(rows: [number,Payload][]): Promise<Output> {
  const out: Output = [];
  for (let i=0;i<«rows.length¦rows.length-1¦Math.min(1,rows.length)¦Math.ceil(rows.length/2)»;i++) { ~ Inspect every arrival, including the last.
    const next = «rows[i+1]?.[0]¦rows[i]?.[0]¦rows[i+2]?.[0]¦rows[0]?.[0]»; ~ Only the immediate successor can extend this burst.
    const gap = «(next ?? Infinity)-rows[i][0]¦(next ?? 0)-rows[i][0]¦(next ?? Infinity)-rows[0][0]¦rows[i][0]-(next ?? Infinity)»; ~ A missing successor counts as an infinite forward gap.
    if («gap<4¦gap<=4¦gap<3¦gap>=4») continue; ~ Equality opens a fresh burst.
    const end = «i¦i-1¦i+1¦0»; ~ Dispatch the current row when its successor starts a new burst.
    out.push([end,await evaluate(rows[end][1])]);
  }
  return out;
}`,0,[[[0,2,5,9,9,14],[2,4,5]],[[1,4,7],[2]],[[1,5],[0,1]],[[],[]]]),
build('permission-mask','revocation-log','Revocation Ledger','Discriminated unions, Authorization',
  'Metadata events grant, revoke or use one exact badge ID. Start with no grants. A grant adds one reusable permission. Repeated grants are idempotent. Revoke removes that permission. Emit only authorized uses, in arrival order.',
  'The event kind narrows the available property. A set models a reusable capability and a revoke erases it regardless of the number of previous grants.',
  'expected O(n) time and O(n) space.',
  `type EventRow = {kind:"grant",id:string} | {kind:"revoke",id:string} | {kind:"use",badge:string};
async function solve(rows: [EventRow,Payload][]): Promise<Output> {
  const active = new Set<string>();
  const out: Output = [];
  for (const [i,[event,payload]] of rows.entries()) {
    if («event.kind==="grant"¦@TS2367:event.kind==="revoke"¦@TS2339:event.kind==="use"¦@TS2367:event.kind!=="use"») { ~ A grant carries the ID to activate.
      active.«add(event.id)¦delete(event.id)¦add(event.id.toUpperCase())¦add(String(i))»; ~ Set insertion repeats harmlessly and preserves case.
    } else if (event.kind==="revoke") {
      active.«delete(event.id)¦add(event.id)¦clear()¦delete(event.id.toUpperCase())»; ~ A revoke affects this ID alone.
    } else {
      const badge = «event.badge¦event.badge.toUpperCase()¦String(i)¦@TS2339:event.id»; ~ The remaining union member is a use event with a badge field.
      if («active.has(badge)¦!active.has(badge)¦active.size>0¦active.size===1») out.push([i,await evaluate(payload)]); ~ Membership grants each use until revoked.
    }
  }
  return out;
}`,{batch:[{kind:'grant',id:'a'},{kind:'use',badge:'a'}],selected:[1]},
  [[[{kind:'use',badge:'a'},{kind:'grant',id:'a'},{kind:'use',badge:'A'},{kind:'use',badge:'a'}],[3]],
   [[{kind:'grant',id:'x'},{kind:'grant',id:'y'},{kind:'use',badge:'y'},{kind:'revoke',id:'x'},{kind:'use',badge:'x'},{kind:'use',badge:'y'}],[2,5]],
   [[{kind:'grant',id:'a'},{kind:'grant',id:'a'},{kind:'revoke',id:'a'},{kind:'use',badge:'a'}],[]]]),
build('nested-total','priority-aging','The Aging Queue','Scheduling, Stable sorting',
  'Metadata is [arrival, priority] with arrivals in 0..30 and integer priorities. At tick 30, dispatch all rows by descending effective priority. Add one point per five full ticks waited. Break ties by earlier arrival, then input order. Define the score function and collect indexes in either order. Do the stable comparison in this priority order.',
  'Integer division rounds waiting time down. A comparator that resolves each tie in turn makes the original row index the last deciding factor.',
  'O(n log n) time with comparison sorting and O(n) space.',
  `async function solve(rows: [[number,number],Payload][]): Promise<Output> {
  const score = ([at,p]:number[]) => «p+Math.floor((30-at)/5)¦p+Math.ceil((30-at)/5)¦p+Math.floor(at/5)¦p»; ~ Count complete waiting intervals and retain the base score.
  const ids = «[...rows.keys()]¦[...rows.keys()].slice(1)¦[...rows.keys()].slice(0,1)¦rows.map(r=>r[0][0])»; ~ Collect each original position exactly once.
  ids.sort((a,b)=>
    «score(rows[b][0])-score(rows[a][0])¦score(rows[a][0])-score(rows[b][0])¦rows[b][0][1]-rows[a][0][1]¦0» || ~ The higher effective score sorts first.
    «rows[a][0][0]-rows[b][0][0]¦rows[b][0][0]-rows[a][0][0]¦a-b¦rows[b][0][1]-rows[a][0][1]» || ~ Earlier arrivals win equal adjusted scores.
    «a-b¦b-a¦(a%2)-(b%2)¦(b%2)-(a%2)»); ~ The smaller original index resolves the last tie.
  const out: Output = [];
  for (const i of ids) out.push([i,await evaluate(rows[i][1])]);
  return out;
}`,[0,1],[[[[30,2],[20,0],[24,0],[25,1]],[1,3,0,2]],[[[29,1],[30,2],[30,2],[30,2]],[1,2,3,0]],[[[25,0],[29,0],[30,1]],[0,2,1]]],swaps(5,0)),
build('bracket-check','rollback-buffer','Savepoint Buffer','Transactions, Stacks',
  'Metadata is open, write, commit or abort. Open pushes a nested savepoint. A write joins the current frame. Commit appends that frame to its parent. Abort drops it. The root always commits at EOF. Inputs are balanced and never close the root. Emit surviving writes in their original order.',
  'Only the current frame is writable. Merging a child into its parent defers visibility until every enclosing savepoint commits.',
  'O(n²) worst-case time for nested copies and O(n) live space.',
  `async function solve(rows: [string,Payload][]): Promise<Output> {
  const stack: number[][] = [[]];
  for (const [i,[op]] of rows.entries()) {
    if (op==="open") stack.push(«[]¦stack[0]¦[i]¦stack.at(-1)!.slice()»); ~ A new frame owns an independent empty buffer.
    else if (op==="write") «stack.at(-1)!.push(i)¦stack[0].push(i)¦stack.at(-1)!.unshift(i)¦stack.at(-1)!.push(0)»; ~ Append the original position to the innermost frame.
    else {
      const child = «stack.pop()!¦stack.shift()!¦stack.at(-1)!¦stack[0]»; ~ Closing detaches exactly the innermost frame.
      if («op==="commit"¦op==="abort"¦stack.length===1¦child.length>0») { ~ Only a commit transfers staged rows.
        for (const id of child.slice()) «stack.at(-1)!.push(id)¦stack[0].push(id)¦stack.at(-1)!.unshift(id)¦stack.at(-1)!.push(i)»; ~ Append surviving writes to the immediate parent in order.
      }
    }
  }
  const out: Output = [];
  for (const i of stack[0]) out.push([i,await evaluate(rows[i][1])]);
  return out;
}`,'write',[[['write','open','write','abort','write'],[0,4]],[['open','open','write','commit','abort'],[]],[['write','open','write','write','commit'],[0,2,3]],[['open','write','open','write','commit','commit'],[1,3]]]),
build('unpack-tags','quota-split','Reserved Capacity','Admission control, Greedy algorithms',
  'Metadata is [isPremium, cost] with positive integer costs. Start with 8 units. Non-premium work must leave at least 3 units. Premium work may use the whole balance. Consider every row in arrival order, skipping unaffordable work without charging it. Compute the reserve and projected balance in either order.',
  'A reserve is a lower bound on the balance after this admission. Charge only an accepted request so a large rejection leaves room for smaller work.',
  'O(n) time and O(1) auxiliary space beyond output.',
  `async function solve(rows: [[boolean,number],Payload][]): Promise<Output> {
  let remaining = «8¦7¦5¦11»; ~ All eight units initially remain available.
  const out: Output = [];
  for (const [i,[[premium,cost],payload]] of rows.entries()) {
    const reserve = «premium ? 0 : 3¦premium ? 3 : 0¦0¦3»; ~ Only ordinary work must protect three units.
    const projected = «remaining-cost¦8-cost¦remaining+cost¦remaining-cost-reserve»; ~ Subtract this request once from the current balance.
    if («projected<reserve¦projected<=reserve¦projected<0¦cost<reserve») continue; ~ Equality is affordable, and rejection leaves the balance intact.
    remaining = «projected¦remaining¦remaining-reserve¦cost»; ~ Carry the new balance forward for the next decision.
    out.push([i,await evaluate(payload)]);
  }
  return out;
}`,[false,1],[[[[false,5],[false,1],[true,3],[true,1]],[0,2]],[[[true,9],[true,8]],[1]],[[[false,6],[false,2],[false,3]],[1,2]],[[[true,1],[true,2],[true,6]],[0,1]]],swaps(5,1)),
];
