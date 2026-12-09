import hard from './hard.mjs';
import {system} from './systems.mjs';
import {puzzle,swaps} from './author.mjs';

const build = (...args) => system(hard,...args);

export default [
build('reachable','bridge-survey','The Bridge Survey','Union-find, Connectivity',
  'Each report joins two outposts labeled 0 through 5. Process undirected edges in arrival order. Inspect the attached map only when the edge joins previously disconnected components. Follow parent links to find each root. Check for a shared root before writing any parent link. Merge the first root into the second before recording the accepted report.',
  'A forest summarizes transitive connectivity. Checking endpoint labels alone misses cycles that cross multiple bridges. Every accepted bridge reduces the component count by one.',
  'O(n) time and O(1) auxiliary space for the fixed six outposts, excluding output.',
  `async function solve(rows: [[number,number],Payload][]): Promise<Output> {
  const parent = «[0,1,2,3,4,5]¦[0,0,0,0,0,0]¦[0,1,2,3,4,4]¦[0,0,2,3,4,5]»; ~ Initially every outpost is its own component.
  function root(v:number) {
    for (let hops=0;hops<6 && parent[v]!==v;hops++) v = «parent[v]¦v¦parent[0]¦parent[5]»; ~ Each hop follows the parent of the current vertex.
    return v;
  }
  const out: Output = [];
  for (const [i,[[a,b],payload]] of rows.entries()) {
    const left = «root(a)¦a¦root(b)¦root(0)»; ~ The first endpoint may be far from its representative.
    const right = «root(b)¦b¦parent[b]¦root(5)»; ~ Resolve the second endpoint independently.
    if («left===right¦left!==right¦a===b¦left>right») continue; ~ A shared root means the bridge closes a cycle.
    «parent[left]=right¦parent[a]=right¦parent[left]=left¦parent[right]=right»; ~ Redirecting the representative moves the entire first component.
    out.push([i,await evaluate(payload)]);
  }
  return out;
}`,[1,2],[[[[0,1],[1,2],[0,2],[2,0],[3,3]],[0,1]],[[[4,5],[2,3],[4,2],[5,3]],[0,1,2]],[[[1,0],[2,1],[0,2],[1,2]],[0,1]],[[[3,2],[5,4],[3,5],[2,4]],[0,1,2]]],swaps(6,2)),
build('interval-merge','patrol-planner','The Patrol Planner','Greedy scheduling, Intervals',
  'Each proposed patrol occupies a half-open interval [start,end) with integer start < end. Select a maximum-size compatible set by earliest finish, resolving equal ends by original input order. Emit in dispatch order. Read the last end before iterating over the sorted row indexes.',
  'An earliest-finishing compatible patrol leaves at least as much room as any other first choice. Repeat on the remaining suffix. Touching patrols share no occupied time.',
  'O(n log n) time with comparison sorting and O(n) space.',
  `async function solve(rows: [[number,number],Payload][]): Promise<Output> {
  const ids = [...rows.keys()].sort((a,b)=>
    «rows[a][0][1]-rows[b][0][1]¦rows[a][0][0]-rows[b][0][0]¦rows[b][0][1]-rows[a][0][1]¦a-b» || ~ Sort by the earliest free time.
    «a-b¦b-a¦rows[a][0][0]-rows[b][0][0]¦rows[b][0][0]-rows[a][0][0]»); ~ Preserve proposal order on equal ends.
  let free = «-Infinity¦0¦Infinity¦rows.length»; ~ Even a negative start is initially feasible.
  const out: Output = [];
  for (const i of ids) {
    const [start,end] = rows[i][0];
    if («start<free¦start<=free¦end<free¦start>=free») continue; ~ Only a strict overlap conflicts.
    free = «end¦start¦end+1¦free»; ~ The selected end becomes the first available instant.
    out.push([i,await evaluate(rows[i][1])]);
  }
  return out;
}`,[0,1],[[[[0,8],[0,2],[2,4],[1,3]],[1,2]],[[[-3,-1],[-4,-1],[-1,0]],[0,2]],[[[0,4],[2,4]],[0]],[[[1,2],[0,3],[2,3]],[0,2]]]),
build('deferred','dependency-release','Release the Dependency Queue','Topological sort, Dependencies',
  'Metadata lists distinct prerequisite row indexes. Cycles and self-edges are possible. Repeatedly run the lowest-index unfinished row with every prerequisite complete. Stop when none is ready, retaining the runnable prefix. Mark a chosen row before recording its result.',
  'A completed set turns the prerequisite list into a readiness test. Searching from index zero each time lets a newly enabled low index outrank an old ready job. A stalled scan identifies blocked work.',
  'expected O(n(n+e)) time for e dependencies and O(n) auxiliary space.',
  `async function solve(rows: [number[],Payload][]): Promise<Output> {
  const done = «new Set<number>()¦new Set([0])¦new Set(rows.keys())¦new Set([rows.length-1])»; ~ No job has run at the start.
  const out: Output = [];
  for (let pass=0;pass<«rows.length¦rows.length-1¦1¦Math.floor(rows.length/2)»;pass++) { ~ Allow one pass for each potentially executable row.
    const i = rows.findIndex(([needs],id)=>
      «!done.has(id)¦done.has(id)¦id>=done.size¦id>0 && !done.has(id)» && ~ A completed row cannot be selected twice.
      «needs.every(dep=>done.has(dep))¦needs.some(dep=>done.has(dep))¦needs.every(dep=>dep<done.size)¦needs.every(dep=>dep!==id)»); ~ Every listed prerequisite must actually have completed.
    if (i<0) break;
    done.add(«i¦pass¦i+1¦rows.length»); ~ Downstream jobs depend on the chosen ID.
    out.push([i,await evaluate(rows[i][1])]);
  }
  return out;
}`,[],[[[[2],[],[1],[]],[1,2,0,3]],[[[1],[0],[],[2],[4]],[2,3]],[[[],[0,2],[1]],[0]],[[[1],[],[],[0,2]],[1,0,2,3]]]),
build('unique-span','rolling-alarms','Rolling Alarm Champions','Monotonic queue, Sliding windows',
  'Metadata is an integer severity. For each complete window of three rows emit its maximum-severity row, choosing the newest tie. A winner may repeat. Before appending each row, expire the old front, then discard dominated tails. After appending, skip incomplete windows before reading the front.',
  'The queue holds increasing positions and strictly decreasing severity. A newer equal or stronger candidate survives longer, so the older one can never win a future window.',
  'O(n) time and O(1) auxiliary space beyond output because the queue holds at most three candidates.',
  `async function solve(rows: [number,Payload][]): Promise<Output> {
  const queue:number[] = [];
  const out: Output = [];
  for (let i=0;i<rows.length;i++) {
    if («queue[0]<=i-3¦queue[0]<i-3¦queue[0]<=i-2¦queue[0]===i») queue.shift(); ~ The first valid position is i minus two.
    while (queue.length && «rows[queue.at(-1)!][0]<=rows[i][0]¦rows[queue.at(-1)!][0]<rows[i][0]¦rows[queue.at(-1)!][0]>=rows[i][0]¦queue.at(-1)!<=i») queue.pop(); ~ Remove weaker tails and older ties.
    queue.«push(i)¦unshift(i)¦push(0)¦push(rows[i][0])»; ~ Position records both age and payload identity.
    if («i<2¦i<=2¦i<1¦i===2») continue; ~ The third arrival completes the first window.
    const best = «queue[0]¦queue.at(-1)!¦i¦i-2»; ~ The oldest surviving candidate has the greatest severity.
    out.push([best,await evaluate(rows[best][1])]);
  }
  return out;
}`,{batch:[2,1,0],selected:[0]},[[[9,2,1,1,4,3],[0,1,4,4]],[[1,3,3,2,1],[2,2,2]],[[1,2],[]],[[4,3,2,1],[0,1]]]),
build('leases','offset-drain','Drain the Offset Gap','Message queues, Idempotency',
  'Metadata is a nonnegative offset. Buffer out-of-order arrivals. Starting with offset zero, emit only the contiguous prefix, in offset order. First arrival wins a duplicate even if it was already emitted. Leave anything beyond the first gap buffered. Check the offset against the cursor before consulting the buffer.',
  'The cursor separates published offsets from buffered ones. Recording only the first copy makes replay harmless. One gap closure can release several rows.',
  'expected O(n) time and O(n) space. Each accepted offset enters and leaves the buffer once.',
  `async function solve(rows: [number,Payload][]): Promise<Output> {
  const waiting = new Map<number,number>();
  let next = «0¦1¦-1¦rows.length»; ~ The stream begins at offset zero.
  const out: Output = [];
  for (const [i,[offset]] of rows.entries()) {
    if («offset<next || waiting.has(offset)¦offset<=next || waiting.has(offset)¦offset<next¦offset!==next») continue; ~ Ignore both published offsets and duplicates already buffered.
    waiting.set(offset,«i¦offset¦next¦0»); ~ Keep the row that first carried this offset.
    while («waiting.has(next)¦waiting.has(next+1) && waiting.has(next)¦waiting.has(next) && next<i¦waiting.has(next) && next===offset») { ~ Drain for as long as the next consecutive item exists.
      const id = «waiting.get(next)!¦next¦i¦offset»; ~ Resolve the cursor back to the first arrival.
      waiting.delete(next++);
      out.push([id,await evaluate(rows[id][1])]);
    }
  }
  return out;
}`,0,[[[2,2,0,1,0,4],[2,3,0]],[[0,2,4],[0]],[[3,2,1,0],[3,2,1,0]],[[0,1,2],[0,1,2]]]),
build('edit-distance','dispute-vote','The Disputed Transcription','Quorums, Voting',
  'Each metadata pair [scribe, spelling] casts a vote. Only a scribe’s first vote counts, even if they later change spelling. Emit the row where a spelling first reaches three distinct votes and stop immediately. Keep exact case. Reject duplicates, register the scribe, compute support, store the tally, then test for quorum.',
  'Two separate keys matter. A set enforces voter uniqueness across all spellings. A map counts support per spelling and identifies the first quorum in stream order.',
  'expected O(n) time and O(n) space for bounded-length keys.',
  `async function solve(rows: [[string,string],Payload][]): Promise<Output> {
  const voters = new Set<string>(), tally = new Map<string,number>();
  for (const [i,[[who,word],payload]] of rows.entries()) {
    if («voters.has(who)¦voters.has(word)¦tally.has(word)¦voters.has(who.toLowerCase())») continue; ~ A returning scribe cannot vote for another spelling.
    voters.add(«who¦word¦String(i)¦who.toLowerCase()»); ~ Deduplicate exact voter identities across the entire dispute.
    const count = «(tally.get(word) ?? 0)+1¦(tally.get(who) ?? 0)+1¦voters.size¦(tally.get(word.toLowerCase()) ?? 0)+1»; ~ Increment the exact spelling’s counter.
    tally.set(«word,count¦who,count¦word,i+1¦word,1»); ~ Preserve the cumulative vote count for later voters.
    if («count===3¦count===2¦count>3¦voters.size===3») return [[i,await evaluate(payload)]]; ~ Terminate on the third distinct endorsement.
  }
  return [];
}`,{batch:[['a','X'],['b','X'],['c','X']],selected:[2]},[[[['a','X'],['a','X'],['b','X'],['c','X']],[3]],[[['a','x'],['a','y'],['b','y'],['c','y']],[]],[[['a','X'],['A','X'],['b','z'],['c','X'],['d','X']],[3]],[[['a','x'],['b','X'],['c','x']],[]],[[['A','X'],['A','X'],['b','X']],[]]]),
build('prefix-hit','undo-archive','Undo Across a Fork','Undo and redo, Stacks',
  'Metadata is append, undo or redo. Append adds a live row and erases the redo history. Undo moves the latest live row to redo. Redo restores the latest undone row. Ignore impossible actions. Emit the final live history from oldest to newest. Clear redo before appending.',
  'A pair of stacks records the two sides of the editing cursor. Appending after undo starts a new branch, which invalidates every pending redo.',
  'O(n) time and O(n) space.',
  `async function solve(rows: [string,Payload][]): Promise<Output> {
  const live:number[] = [], undone:number[] = [];
  for (const [i,[action]] of rows.entries()) {
    if (action==="append") {
      «undone.length=0¦undone.pop()¦live.length=0¦undone.push(i)»; ~ A new edit discards the entire forward branch.
      live.«push(i)¦unshift(i)¦push(live.length)¦push(0)»; ~ Preserve the identity and chronological order of new edits.
    } else if (action==="undo") {
      if (live.length) undone.push(«live.pop()!¦live.shift()!¦live.at(-1)!¦i»); ~ Transfer the newest live entry.
    } else if (undone.length) {
      live.push(«undone.pop()!¦undone.shift()!¦undone.at(-1)!¦i»); ~ Restore the most recently undone entry first.
    }
  }
  const out: Output = [];
  for (const id of «live¦undone¦live.reverse()¦live.slice(1)») out.push([id,await evaluate(rows[id][1])]); ~ Only the current branch survives.
  return out;
}`,'append',[[['append','append','undo','undo','redo'],[0]],[['append','append','undo','undo','append','redo'],[4]],[['undo','append','append','undo','redo','redo'],[1,2]],[['append','append','undo'],[0]],[['append','append','append'],[0,1,2]]]),
build('token-bucket','circuit-probes','Half-Open Circuit','Fault tolerance, State machines',
  'Metadata is [tick, success] in nondecreasing nonnegative integer time. Admit requests until two consecutive admitted failures open the circuit for five ticks. Ignore blocked observations. The first admission at or beyond expiry is a probe. A failed probe opens for another five ticks, a success resets the streak. Emit admitted rows. Initialize streak before deadline and update streak before deadline.',
  'Keeping the failure streak saturated or higher while open makes each failed probe reopen immediately. Ignored traffic cannot extend the deadline or reset the streak.',
  'O(n) time and O(1) auxiliary space beyond output.',
  `async function solve(rows: [[number,boolean],Payload][]): Promise<Output> {
  let failures = «0¦1¦2¦-1»; ~ A healthy circuit has seen no failures.
  let until = «0¦1¦5¦Infinity»; ~ Tick zero is initially admissible.
  const out: Output = [];
  for (const [i,[[at,ok],payload]] of rows.entries()) {
    if («at<until¦at<=until¦at>until¦at+2<until») continue; ~ The cooldown excludes its right endpoint.
    failures = «ok ? 0 : failures+1¦ok ? failures : failures+1¦ok ? failures+1 : 0¦ok ? 0 : 1»; ~ A successful admission heals the circuit.
    if (failures>=2) until = «at+5¦until+5¦at+4¦at+6»; ~ Each opening starts a fresh five-tick interval.
    out.push([i,await evaluate(payload)]);
  }
  return out;
}`,[0,true],[[[[0,false],[1,false],[5,true],[6,false],[10,true],[11,true]],[0,1,3,5]],[[[0,false],[1,true],[2,false],[3,false],[4,true]],[0,1,2,3]],[[[5,false],[6,false],[7,true],[11,true],[12,false],[13,true]],[0,1,3,4,5]],[[[0,false],[0,false],[4,false],[5,true]],[0,1,3]]]),
build('top-k','fair-credit','Deficit Dispatch','Fairness, Queues',
  'Metadata is [channel, cost] where channel is 0 or 1 and cost is an integer from 1 through 3. Dispatch six rounds. Each round visit channel zero then one. Add two credits per visit and carry unused credits forward. Drain as many affordable FIFO heads as possible before switching channels. Emit in dispatch order.',
  'Carrying a deficit allows a three-credit head to run eventually. Stopping at the first unaffordable row keeps a cheap follower from jumping the queue.',
  'O(n) time and O(n) space. Store a head cursor per channel.',
  `async function solve(rows: [[number,number],Payload][]): Promise<Output> {
  const ids:number[][] = [[],[]], credit=[0,0], head=[0,0];
  for (const [i,[[c]]] of rows.entries()) ids[c].«push(i)¦unshift(i)¦push(c)¦push(0)»; ~ Preserve FIFO positions separately for each channel.
  const out: Output = [];
  for (let round=0;round<6;round++) {
    for (const c of «[0,1]¦[1,0]¦[0]¦[1]») { ~ Service zero first in every round.
      «credit[c]+=2¦credit[c]=2¦credit[c]++¦credit[0]+=2»; ~ Add the quantum without losing unspent credits.
      while (head[c]<ids[c].length) {
        const i=ids[c][head[c]], cost=rows[i][0][1];
        if («cost>credit[c]¦cost>=credit[c]¦cost<credit[c]¦cost>2») break; ~ Spend the exact balance when affordable, otherwise wait.
        credit[c] -= «cost¦1¦2¦0»; ~ Debit actual work before advancing the head.
        head[c]++;
        out.push([i,await evaluate(rows[i][1])]);
      }
    }
  }
  return out;
}`,[0,1],[[[[0,3],[1,1],[0,1],[1,2]],[1,0,2,3]],[[[1,2],[0,1],[0,1],[1,3]],[1,2,0,3]],[[[0,3],[0,3],[0,3],[0,3],[0,1]],[0,1,2,3]],[[[0,1],[0,1],[0,2],[1,2]],[0,1,3,2]]]),
build('min-hops','signed-routing','The Shard Ring','Consistent hashing, Binary search',
  'Metadata is a nonnegative integer hash below 100. Route clockwise to the first shard token at least that hash, wrapping at 100. Tokens are 7, 28, 42 and 91. During a migration only token 7 accepts reports. Emit its reports in arrival order. Use an exclusive upper search bound and test the successor after wrapping.',
  'A lower-bound search locates the first eligible token. An insertion point past the final token wraps to index zero. Equality stays on the matching shard.',
  'O(n log k) time for k sorted tokens and O(1) auxiliary space beyond output and the token table.',
  `async function solve(rows: [number,Payload][]): Promise<Output> {
  const ring = [7,28,42,91];
  const out: Output = [];
  for (const [i,[hash,payload]] of rows.entries()) {
    let lo=0, hi=«ring.length¦ring.length-1¦1¦0»; ~ Include the insertion point beyond the final token.
    for (let step=0;lo<hi && step<ring.length;step++) {
      const mid = «Math.floor((lo+hi)/2)¦Math.floor((hi-lo)/2)¦hi¦Math.ceil((lo+hi)/2)»; ~ The midpoint belongs to the half-open search interval.
      if («ring[mid]<hash¦ring[mid]<=hash¦ring[mid]>hash¦mid<hash») lo=mid+1; ~ Only tokens strictly below the hash can be excluded.
      else hi=mid;
    }
    const target = «ring[lo%ring.length]¦ring[lo]¦ring[(lo+1)%ring.length]¦ring[0]»; ~ A past-the-end position wraps to the first token.
    if («target===7¦target!==7¦target===91¦hash<=7») out.push([i,await evaluate(payload)]); ~ Dispatch only to the migrating shard.
  }
  return out;
}`,7,[[[0,7,8,28,91,92,99],[0,1,5,6]],[[40,42,43,90],[]],[[1,10,20,30,50,95],[0,5]]]),
puzzle('capture-route','The Sealed Route','Parsing, Maps, Null safety',
  'Match two nonempty arrays of nonempty ASCII segments [pattern,path]. A pattern segment beginning with a colon names a capture. Every other segment is literal. Equal capture names must bind equal text. Return null on failure, otherwise [literal count, bindings sorted by name in ASCII order]. Reject length mismatches before allocating bindings. Read the pattern before the path, validate literals before counting, and check old captures before writing.',
  'Use a Map to keep names such as __proto__ ordinary. A successful first binding constrains later occurrences. Sorting the entries makes the result independent of discovery order.',
  'For n bounded-length segments and k names, expected O(n + k log k) time with comparison sorting and O(k) space.',
  `function solve([pattern,path]:[string[],string[]]): [number,[string,string][]] | null {
  if («pattern.length!==path.length¦pattern.length<path.length¦pattern.length>path.length¦pattern.length===path.length») return null; ~ Extra segments on either side invalidate the route.
  const bindings = «new Map<string,string>()¦new Map([["id",""]])¦@TS2345:new Map<number,string>()¦@TS2345:new Map<string,number>()»; ~ Both capture names and matched values are strings, initially unbound.
  let literals=0;
  for (let i=0;i<«pattern.length¦pattern.length-1¦1¦Math.floor(pattern.length/2)»;i++) { ~ Every segment contributes to the match.
    const part = «pattern[i]¦path[i]¦pattern[0]¦pattern.at(-1)!»; ~ Only the current pattern segment specifies how to match.
    const value = «path[i]¦pattern[i]¦path[0]¦path.at(-1)!»; ~ Bind the corresponding path segment verbatim.
    if («!part.startsWith(":")¦!part.includes(":")¦part.startsWith(":")¦part.length===1») { ~ A colon marks a capture only in the first position.
      if («part!==value¦part===value¦part.length!==value.length¦part.toLowerCase()!==value.toLowerCase()») return null; ~ Literal matching is exact and case-sensitive.
      literals += «1¦i¦value.length¦bindings.size»; ~ Count one segment regardless of its text length.
      continue;
    }
    const name = «part.slice(1)¦part.slice(2)¦part¦part.slice(0,-1)»; ~ Remove only the leading colon.
    const previous = «bindings.get(name)¦bindings.get(part)¦bindings.get(value)¦bindings.get(String(i))»; ~ Repeated names share a single binding.
    if («previous!==undefined && previous!==value¦previous!==value¦previous!==undefined¦previous===value») return null; ~ An unbound name may take any value, but a repeat must agree.
    bindings.set(name,value);
  }
  const pairs = [...bindings].sort(([a],[b])=>«a<b ? -1 : a>b ? 1 : 0¦a<b ? 1 : -1¦0¦a.length-b.length»); ~ Compare names by ASCII order regardless of input order or length.
  return [literals,pairs];
}`,[
  [[[':z','room',':abc',':z'],['3','room','7','3']],[1,[['abc','7'],['z','3']]]],
  [[[':x',':x'],['a','b']],null],[[['a:b','b'],['a:b','b']],[2,[]]],
  [[['Ab'],['ab']],null],[[['x'],['y']],null],[[['x'],['x','y']],null],[[['x','y'],['x']],null],[[['x',':a'],['x']],null],
  [[[':__proto__',':id'],['p','i']],[0,[['__proto__','p'],['id','i']]]],[[[':a',':z'],['p','i']],[0,[['a','p'],['z','i']]]],
]),
puzzle('inventory-journal','The Reservation Journal','Discriminated unions, Accounting, Idempotency',
  'Start with 10 free units. Hold a positive integer amount under an unused ID if affordable. Rejected holds leave the ID reusable. Ship consumes an open hold. Cancel releases it. Ignore duplicate or unknown terminal events. A successfully held ID can never be reused. Return [free, shipped, open count, accepted hold count]. Initialize free before shipped. For holds, validate first, claim the ID, reserve the quantity, then debit. For terminal events confirm that the amount exists before deletion.',
  'Separate historical IDs from currently open quantities. This prevents replay after a terminal event while allowing retries of rejected holds. Free, shipped and open quantities together always total ten.',
  'Expected O(n) time and O(n) space for n events with bounded-length IDs.',
  `type Action = {kind:"hold",id:string,qty:number}|{kind:"ship"|"cancel",id:string};
function solve(events:Action[]): number[] {
  let free = «10¦9¦11¦0»; ~ The full stock starts available.
  let shipped = «0¦free¦1¦-1»; ~ No stock has departed.
  const used = new Set<string>(), open = new Map<string,number>();
  for (const e of events) {
    if (e.kind==="hold") {
      if («used.has(e.id) || e.qty>free¦open.has(e.id) || e.qty>free¦used.has(e.id) || e.qty>=free¦used.has(e.id) || e.qty>10») continue; ~ An accepted ID is permanently spent and equality is affordable.
      used.add(«e.id¦String(e.qty)¦e.kind¦e.id.toUpperCase()»); ~ Remember accepted identities even after close.
      open.set(e.id,«e.qty¦free¦1¦free-e.qty»); ~ The pending quantity determines exactly what a terminal event moves.
      free -= «e.qty¦1¦open.size¦0»; ~ Reserve the entire amount immediately.
    } else {
      const amount = «open.get(e.id)¦open.get(e.kind)¦open.get(e.id.toLowerCase())¦open.size»; ~ Look up only this outstanding hold.
      if («amount===undefined¦amount!==undefined¦amount===1¦amount===free») continue; ~ Missing IDs and replays have no effect.
      open.delete(«e.id¦e.kind¦String(amount)¦e.id.toUpperCase()»); ~ Consume the open record before moving stock.
      if (e.kind==="cancel") free += «amount!¦1¦0¦shipped»; ~ Cancellation restores its reserved units.
      else shipped += «amount!¦1¦free¦0»; ~ Shipping consumes the hold without returning stock.
    }
  }
  return [free,shipped,«open.size,used.size¦used.size,open.size¦open.size,events.length¦10-free,used.size»]; ~ Current holds and lifetime acceptances are separate counts.
}`,[
  [[{kind:'hold',id:'a',qty:6},{kind:'hold',id:'b',qty:5},{kind:'cancel',id:'a'},{kind:'hold',id:'b',qty:5}],[5,0,1,2]],
  [[{kind:'hold',id:'A',qty:10},{kind:'ship',id:'A'},{kind:'cancel',id:'A'}],[0,10,0,1]],
  [[{kind:'hold',id:'a',qty:3},{kind:'cancel',id:'a'},{kind:'hold',id:'a',qty:2}],[10,0,0,1]],
  [[{kind:'hold',id:'a',qty:4},{kind:'hold',id:'b',qty:2},{kind:'ship',id:'a'},{kind:'ship',id:'a'}],[4,4,1,2]],
  [[{kind:'hold',id:'x',qty:1},{kind:'ship',id:'x'}],[9,1,0,1]],
  [[{kind:'hold',id:'q',qty:8},{kind:'hold',id:'r',qty:3}],[2,0,1,1]],[[{kind:'ship',id:'z'}],[10,0,0,0]],[[],[10,0,0,0]],
]),
puzzle('wildfire-grid','Fire Beneath the Citadel','Multi-source BFS, Grids, Queues',
  'A nonempty rectangular grid contains fire F, walls # and open floor dots. Each minute fire spreads one square orthogonally through floor. Return [last ignition minute, unreachable floor count, ignited floor count]. Initially burning cells count as sources only. A map without new ignitions finishes at minute zero. Seed in row-major order, testing for fire before counting floor. Read row then column bounds. On discovery mark, enqueue, update the latest minute, then increment the ignition count.',
  'All sources enter the same FIFO queue at minute zero, so the first route to any floor tile is shortest. Marking on discovery prevents duplicate arrivals from charging a tile twice.',
  'O(rows × columns) time and space.',
  `function solve(grid:string[]):number[] {
  const h = «grid.length¦grid.length-1¦1¦grid[0].length»; ~ Height counts input rows.
  const w = «grid[0].length¦grid.length¦1¦grid[0].length-1»; ~ Width counts cells in one row.
  const seen = Array.from({length:h},()=>Array<boolean>(w).fill(false));
  const q:[number,number,number][] = [];
  let floor=0, last=0, burned=0;
  for (let r=0;r<h;r++) for (let c=0;c<w;c++) {
    if («grid[r][c]==="F"¦grid[r][c]==="#"¦grid[r][c]!=="."¦grid[r][c]==="."») q.push([r,c,0]); ~ Seed all and only the existing fires.
    if (grid[r][c]===".") floor += «1¦c¦r¦0»; ~ Every floor tile starts unburned.
  }
  const dirs = «[[0,1],[0,-1],[1,0],[-1,0]]¦[[0,1],[1,0]]¦[[0,-1],[-1,0]]¦[[1,1],[1,-1],[-1,1],[-1,-1]]»; ~ Fire can cross each of the four shared edges.
  for (let i=0;i<q.length;i++) {
    const [r,c,t] = «q[i]¦q[0]¦q.at(-1)!¦q[Math.floor(i/2)]»; ~ Process arrivals in nondecreasing minute order.
    for (const [dr,dc] of dirs) {
      const y=r+dr,x=c+dc;
      if («y<0 || y>=h || x<0 || x>=w¦y<=0 || y>=h || x<0 || x>=w¦y<0 || y>=h || x<=0 || x>=w¦y<0 || y>=h-1 || x<0 || x>=w-1») continue; ~ Both outer edges of the grid are valid cells.
      if («seen[y][x] || grid[y][x]!=="."¦seen[y][x] || grid[y][x]==="#"¦seen[y][x] || grid[y][x]==="F"¦seen[y][x] || seen[r][c] || grid[y][x]!=="."») continue; ~ Discover each open destination once.
      seen[y][x]=true;
      q.push([y,x,«t+1¦t¦1¦i+1»]); ~ Each step advances exactly one minute from its parent.
      last = «Math.max(last,t+1)¦Math.max(last,t)¦last+1¦Math.min(last,t+1)»; ~ Parallel spreads share a minute.
      burned += «1¦t¦t+1¦0»; ~ Count the newly discovered tile once.
    }
  }
  return [last,«floor-burned¦floor¦burned¦h*w-burned»,burned]; ~ Only undiscovered floor contributes to the unreachable count.
}`,[[['F...F'],[2,0,3]],[['FF.....'],[5,0,5]],[['F#.','.#.','.#.'],[2,3,2]],[['...','..F'],[3,0,5]],[['..','..'],[0,4,0]],[['F'],[0,0,0]],[['F..','...','..F'],[2,0,7]]]),
puzzle('monument-chain','Trace the Monument Chain','Dynamic programming, Reconstruction, Tie breaking',
  'Given up to 50 signed heights, return original indexes of a longest strictly increasing subsequence. For equal-length predecessors keep the earliest index. Choose the earliest final index on a tie. Return [] for empty input. Initialize lengths, predecessors and the winning index in that order. For each end inspect predecessors left to right, reject invalid heights before computing a candidate, update length before the backpointer, and compare the global winner after the inner scan.',
  'Every nonempty chain has a last tower. Its optimal predecessor is the endpoint of the longest shorter-height chain to its left. Strict improvements alone preserve the first tie. Backpointers reconstruct the path in reverse.',
  'O(n²) time and O(n) space.',
  `function solve(height:number[]):number[] {
  const n=height.length;
  if (!n) return [];
  const length = «Array<number>(n).fill(1)¦height.slice()¦Array<number>(n).fill(2).map((_,i)=>i+1)¦Array<number>(n).fill(NaN)»; ~ A single tower forms a length-one chain.
  const prev = «Array<number>(n).fill(-1)¦Array<number>(n).fill(0)¦height.slice()¦Array<number>(n).fill(n-1)»; ~ Minus one terminates a chain without a predecessor.
  let best = «0¦n-1¦n¦-1»; ~ The first tower wins a tie between singletons.
  for (let end=1;end<n;end++) {
    for (let j=0;j<«end¦end-1¦1¦Math.min(2,end)»;j++) { ~ Every earlier position can extend into this endpoint.
      if («height[j]>=height[end]¦height[j]>height[end]¦height[j]<=height[end]¦height[j]===height[end]») continue; ~ Reject equal and decreasing transitions.
      const candidate = «length[j]+1¦j+1¦length[end]+1¦length[j]»; ~ Extend the best chain ending at the predecessor by one.
      if («candidate<=length[end]¦candidate<length[end]¦candidate>length[end]¦candidate<=length[best]») continue; ~ Retain the earliest predecessor on ties and allow local improvements.
      length[end] = «candidate¦length[j]¦1¦end+1»; ~ Store the best known length for this endpoint.
      prev[end] = «j¦j-1¦end-1¦best»; ~ The chosen predecessor can skip intervening towers.
    }
    if («length[end]>length[best]¦length[end]>=length[best]¦height[end]>height[best]¦length[end]<length[best]») best=end; ~ Replace the global winner only for a strictly longer chain.
  }
  const path:number[]=[];
  for (let i=best;i>=0 && path.length<n;i=prev[i]) {
    path.push(«i¦height[i]¦prev[i]¦best»); ~ Record original indexes during the backward walk.
  }
  return «path.reverse()¦path¦path.sort((a,b)=>b-a)¦path.slice(1).reverse()»; ~ Reverse the complete walk into input order.
}`,[[[3,1,4,2,5],[0,2,4]],[[5,5,4],[0]],[[1,2,3,4,5],[0,1,2,3,4]],[[4,6,1,2,3],[2,3,4]],[[-3,8,2,3,1],[0,2,3]],[[1,5,2,3,3],[0,2,3]],[[],[]],[[9],[0]],[[5,1,7,3,4,8],[1,3,4,5]]]),
puzzle('lookup-cache','Memoize the Oracle','Promises, Generics, Caching',
  'Resolve integer key batches one round at a time. Start all lookups in one batch before awaiting any result. The oracle increments a per-key call counter. A negative key rejects on its first actual call only. Success returns key + call number. Share pending promises and cache successes across rounds. Evict rejected promises before the next round. Return [total actual calls, ordered results per round], using null for failure. Implement the oracle, then the cache lookup, then the batch loop.',
  'Cache a promise as soon as a miss starts so concurrent duplicates share it. Catch on the shared promise to evict failures before the next batch starts. Promise.all keeps each result in its request position.',
  'Expected O(n + b) time and O(n + b) space for n requests in b batches.',
  `async function solve(rounds:number[][]):Promise<[number,(number|null)[][]]> {
  const calls = new Map<number,number>();
  async function oracle(key:number):Promise<number> {
    const n = «(calls.get(key) ?? 0)+1¦calls.size+1¦calls.get(key) ?? 0¦1»; ~ Increment this key’s actual invocation count.
    calls.set(«key,n¦key,1¦n,key¦0,n»); ~ Persist the attempt even when it rejects.
    if («key<0 && n===1¦key<0¦key<=0 && n===1¦key>0 && n===1») throw new Error("transient"); ~ Only the first attempt for a negative key fails.
    return «key+n¦key¦key-n¦n»; ~ The return value identifies the successful invocation.
  }
  const cache = new Map<number,Promise<number|null>>();
  function load(key:number):Promise<number|null> {
    const hit = «cache.get(key)¦cache.get(Math.abs(key))¦cache.get(0)¦cache.get(key+1)»; ~ Look up the exact signed key.
    if (hit) return hit;
    const pending = oracle(key).catch(()=>{
      cache.delete(«key¦Math.abs(key)¦0¦key+1»); ~ Permit a later retry for the failed key.
      return «null¦0¦key¦-1»; ~ Null is distinct from every numeric success.
    });
    cache.set(«key,pending¦Math.abs(key),pending¦0,pending¦key+1,pending»); ~ Publish the pending promise immediately for same-batch duplicates.
    return pending;
  }
  const out:(number|null)[][]=[];
  for (const batch of «rounds¦rounds.slice(1)¦rounds.slice().reverse()¦rounds.slice(0,1)») { ~ Run every round in its original order.
    const jobs = «batch.map(load)¦[...new Set(batch)].map(load)¦batch.slice(1).map(load)¦batch.map(k=>load(Math.abs(k)))»; ~ Start one lookup per position, keeping duplicate positions.
    out.«push(await Promise.all(jobs))¦unshift(await Promise.all(jobs))¦push((await Promise.all(jobs)).reverse())¦push((await Promise.all(jobs)).filter(x=>x!==null))»; ~ Preserve each batch and every result in request order.
  }
  const total = «[...calls.values()].reduce((a,b)=>a+b,0)¦calls.size¦rounds.length¦rounds.flat().length»; ~ Sum actual invocations including failed attempts.
  return [total,out];
}`,[
  [[[-2,-2,0],[-2,0],[-2]],[3,[[null,null,1],[0,1],[0]]]],
  [[[4,4],[],[4,7]],[2,[[5,5],[],[5,8]]]],
  [[[2,-2],[-2,2]],[3,[[3,null],[0,3]]]],
  [[[-3,-4],[-3,-4],[-3]],[4,[[null,null],[-1,-2],[-1]]]],[[],[0,[]]],
]),
puzzle('overlap-clock','The Occupancy Clock','Sweep line, Intervals, Aggregation',
  'Each integer pair [start,end] is a half-open visit with start < end. Return [maximum simultaneous visitors, total duration at that maximum, first tick at that maximum]. Return [0,0,null] for empty input. Add arrivals before departures in the event map, then scan adjacent distinct timestamps. Apply the net change before measuring the interval. On a new peak assign count, duration and first tick in that order.',
  'Combining equal-time deltas avoids a false spike when visitors exchange places. Each pair of consecutive timestamps spans a constant occupancy. A new peak invalidates accumulated duration. A tied peak adds time without moving the first occurrence.',
  'Expected O(n + k log k) time and O(k) space for n visits and k distinct endpoints with comparison sorting.',
  `function solve(visits:[number,number][]):[number,number,number|null] {
  const delta = new Map<number,number>();
  for (const [a,b] of visits) {
    delta.set(a,«(delta.get(a) ?? 0)+1¦1¦(delta.get(a) ?? 0)-1¦(delta.get(b) ?? 0)+1»); ~ Accumulate all arrivals at their shared tick.
    delta.set(b,«(delta.get(b) ?? 0)-1¦-1¦(delta.get(b) ?? 0)+1¦(delta.get(a) ?? 0)-1»); ~ Departures subtract from that tick’s existing net change.
  }
  const times = «[...delta.keys()]¦[...delta.values()]¦[...delta.keys()].slice(1)¦visits.map(v=>v[0])»; ~ Sweep each distinct endpoint exactly once.
  times.sort(«(a,b)=>a-b¦(a,b)=>b-a¦()=>0¦(a,b)=>String(a)<String(b) ? -1 : 1»); ~ Numeric time order matters across multiple digits and negative ticks.
  let active=0,peak=0,duration=0,first:number|null=null;
  for (let i=0;i<«times.length-1¦times.length-2¦1¦Math.floor(times.length/2)»;i++) { ~ Measure each interval that has a right endpoint.
    const t=times[i];
    active += «delta.get(t)!¦delta.get(times[i+1])!¦1¦-delta.get(t)!»; ~ Occupancy changes immediately at the left boundary.
    const span = «times[i+1]-t¦times[i+1]-t+1¦times[i+1]¦1»; ~ The half-open duration is the difference between endpoints.
    if («active>peak¦active>=peak¦active<peak¦active>0») { ~ A strict improvement starts a fresh peak.
      peak = «active¦peak+1¦span¦i»; ~ Several simultaneous arrivals can jump more than one level.
      duration = «span¦duration+span¦0¦active»; ~ Discard the time spent at every lower maximum.
      first = «t¦times[i+1]¦i¦times[0]»; ~ The new maximum starts at the current left boundary.
    } else if (active===peak) duration += «span¦1¦active¦0»; ~ A disconnected interval at the same peak also contributes its whole length.
  }
  return [peak,duration,first];
}`,[
  [[[1,4],[2,4],[4,9],[5,8]],[2,5,2]],
  [[[2,12],[2,12],[12,15]],[2,10,2]],
  [[[-4,0],[-2,4],[0,2]],[2,4,-2]],[[[0,1],[2,5]],[1,4,0]],
  [[[4,8],[0,10],[3,8],[10,12]],[3,4,4]],[[],[0,0,null]],
]),
puzzle('rune-lanes','The Rune Lane Codec','Unicode, Compression, Invariants',
  'Encode a string of Unicode scalar values into runs of at most three equal code points. Return [code point count, UTF-16 offset after the longest encoded run, runs]. Each run is [symbol, count, UTF-16 start]. Earliest run wins equal lengths. Empty input returns [0,0,[]]. Read the previous run before choosing whether to merge. On each symbol advance offset, increment the point count, then read the run length. On improvement store the length before the end offset.',
  'String iteration yields whole code points. A supplementary character still advances the UTF-16 offset by two. Splitting on a fourth repeat keeps every stored count within the codec limit.',
  'O(n) time and O(n) space for n code points.',
  `type Run = [string,number,number];
function solve(text:string):[number,number,Run[]] {
  const runs:Run[]=[];
  let offset=0,count=0,best=0,end=0;
  for (const ch of «text¦text.split("")¦new Set(text)¦Array.from(text).reverse()») { ~ Direct iteration preserves repeated supplementary characters as whole points.
    const previous = «runs.at(-1)¦runs[0]¦runs.at(-2)¦runs[1]»; ~ A symbol can extend only the immediately preceding run.
    if (previous && «previous[0]===ch && previous[1]<3¦previous[0]===ch && previous[1]<=3¦previous[0]===ch¦previous[1]<3») { ~ Only a matching symbol below the cap may extend a run.
      previous[1] += «1¦ch.length¦2¦0»; ~ One more scalar contributes one count.
    } else {
      runs.push([ch,«1,offset¦1,count¦0,offset¦1,offset+ch.length»]); ~ A fresh run begins at the current UTF-16 cursor.
    }
    offset += «ch.length¦1¦ch.codePointAt(0)!¦2»; ~ UTF-16 width differs between basic and supplementary characters.
    count += «1¦ch.length¦runs.length¦0»; ~ Count symbols independently of their encoded width.
    const length = «runs.at(-1)![1]¦runs[0][1]¦runs.length¦ch.length»; ~ Read the updated run length after either branch.
    if («length>best¦length>=best¦length<best¦length===3») { ~ Update both winning fields when a run first exceeds the previous record.
      best = «length¦offset¦3¦0»; ~ The best score measures run length in code points.
      end = «offset¦count¦offset-ch.length¦runs.at(-1)![2]»; ~ The advanced cursor is the exclusive end.
    }
  }
  return [«count,end¦end,count¦offset,end¦count,best»,runs]; ~ Return the total point count followed by the winning UTF-16 boundary.
}`,[
  ['a🐉🐉b',[4,5,[['a',1,0],['🐉',2,1],['b',1,5]]]],
  ['aaaabbb',[7,3,[['a',3,0],['a',1,3],['b',3,4]]]],
  ['🐉abbb',[5,6,[['🐉',1,0],['a',1,2],['b',3,3]]]],['',[0,0,[]]],['xyyzz',[5,3,[['x',1,0],['y',2,1],['z',2,3]]]],
  ['x🐉🐉🐉🐉',[5,7,[['x',1,0],['🐉',3,1],['🐉',1,7]]]],
]),
puzzle('patch-decoder','The Untrusted Patch Stream','Unknown, Type guards, Partial updates',
  'Process JSON values in order. Accept an object only when its version is a positive integer strictly above the latest accepted version, it has a name field, and name is null or a nonblank string. Ignore extra fields. Null clears the name. Trim accepted strings. Return [latest version, current name, accepted count], initially [0,null,0]. Complete each check before starting the next. Check shape, version, then name. Commit version, name and acceptance count in that order.',
  'Refine unknown values before reading fields. TypeScript needs a numeric type guard even when checking integer status. Invalid newer patches must leave the version available for a later valid update.',
  'O(n + s) time and O(m) auxiliary space for n values, total inspected string length s and longest inspected string m.',
  `function solve(stream:unknown[]):[number,string|null,number] {
  let version=0, accepted=0, name:string|null=null;
  for (const raw of stream) {
    if («typeof raw!=="object" || raw===null || Array.isArray(raw)¦@TS18047:typeof raw!=="object" || Array.isArray(raw)¦@TS2638:raw===null || raw===undefined¦typeof raw!=="object" || raw===null || !Array.isArray(raw)») continue; ~ Exclude primitives, null and arrays before inspecting an object.
    if (!(«"version" in raw¦@TS2339:"id" in raw¦"version" in raw && "id" in raw¦@TS2339:"name" in raw»)) continue; ~ Narrow to objects exposing the version field.
    const v = «raw.version¦Number(raw.version)¦String(raw.version) as unknown¦[raw.version] as unknown»; ~ Preserve the original value so a string cannot pass by coercion.
    if («typeof v!=="number" || !Number.isInteger(v)¦typeof v!=="number"¦@TS18046:!Number.isInteger(v)¦typeof v!=="number" || v%2!==0») continue; ~ Require both a numeric runtime type and a whole value.
    if («v<=version¦v<version¦v<=0¦v!==version+1») continue; ~ Gaps are legal, replays and older versions are stale.
    if (!(«"name" in raw¦@TS2339:"label" in raw¦"name" in raw && "id" in raw¦@TS2339:"version" in raw»)) continue; ~ A present null carries different meaning from an absent field.
    const value = «raw.name¦String(raw.name) as unknown¦(raw.name ?? "") as unknown¦(raw.name || null) as unknown»; ~ Keep null, empty strings and invalid primitives distinct.
    if (value!==null && («typeof value!=="string" || value.trim()===""¦typeof value!=="string"¦typeof value!=="string" || value===""¦@TS18048:value.trim()===""»)) continue; ~ Reject whitespace-only names before changing state.
    version = «v¦version+1¦accepted¦0»; ~ The accepted version may jump.
    name = «value===null ? null : value.trim()¦value¦value===null ? name : value.trim()¦value===null ? null : value.toLowerCase().trim()»; ~ A null clears explicitly and trimming preserves case.
    accepted += «1¦version¦name===null ? 0 : 1¦0»; ~ Count every accepted patch including a clear.
  }
  return [«version,name,accepted¦accepted,name,version¦version,null,accepted¦version,name,stream.length»]; ~ Report committed state and acceptance count.
}`,[
  [[{version:4,name:' Ada '},{version:5,name:'   '},{version:5,name:'Li'}],[5,'Li',2]],
  [[{version:2,name:'A'},{version:3,name:null},{version:3,name:'B'}],[3,null,2]],
  [[null,[],5,{name:'x'},{version:'1',name:'x'},{version:2.5,name:'y'},{version:4,name:false}],[0,null,0]],
  [[{version:0,name:'x'},{version:7,name:' North '},{version:3,name:'old'},{version:8,name:''},{version:9}],[7,'North',1]],
  [[{version:1,name:'ok'},{version:2,name:'  '}],[1,'ok',1]],
]),
puzzle('prefix-ledger','The Prefix Ledger','Recursive types, Tries, Indexing',
  'Given [words,queries] of lowercase ASCII strings, answer each query with [prefix count, exact count]. Count every occurrence including duplicates and empty words. Empty prefix matches all words. Build a trie with a fresh child map at every node. On insertion count the root before walking. Install each child, descend, then increment its prefix count. Finish by counting the exact word. On lookup return zeros immediately for a missing branch.',
  'Every inserted word passes through the root and all nodes on its spelling path. Exact matches contribute only at the terminal node. Keeping both counts lets queries stop at their endpoint without scanning descendants.',
  'Expected O(w + q + s) time for w words, q queries and s total characters. Space is O(p + q) for p distinct prefixes and the results.',
  `type Trie = {pass:number, exact:number, children:Map<string,Trie>};
function solve([words,queries]:[string[],string[]]):number[][] {
  const fresh = ():Trie => ({pass:0,exact:0,children:«new Map()¦@TS2322:new Map<number,Trie>()¦@TS2322:new Map<string,number>()¦@TS2739:new Set<Trie>()»}); ~ A typed child map connects each letter to another trie node.
  const root=fresh();
  for (const word of «words¦new Set(words)¦queries¦words.filter(Boolean)») { ~ Every occurrence contributes, including empty words.
    let node=root;
    root.pass += «1¦word.length¦0¦words.length»; ~ All words share the empty prefix.
    for (const ch of word) {
      const child:Trie = «node.children.get(ch) ?? fresh()¦fresh()¦root.children.get(ch) ?? fresh()¦node.children.get(word) ?? fresh()»; ~ Reuse the existing edge under this parent or allocate a new node.
      node.children.set(«ch,child¦word,child¦ch,node¦ch,fresh()»); ~ Keep the exact child object that will receive the counts.
      node = «child¦root¦fresh()¦node»; ~ Descend once per character.
      node.pass += «1¦word.length¦0¦node.exact»; ~ Increment each traversed prefix exactly once for this occurrence.
    }
    node.exact += «1¦node.pass¦word.length¦0»; ~ Only the terminal node records the whole word.
  }
  return «queries¦words¦queries.slice().reverse()¦[...new Set(queries)]».map(query=>{ ~ Visit every query in original order, including repeats.
    let node=root;
    for (const ch of query) {
      const child:Trie|undefined = «node.children.get(ch)¦root.children.get(ch)¦node.children.get(query)¦node.children.get(ch.toUpperCase())»; ~ Follow this query’s next edge from its current parent.
      if (!child) return «[0,0]¦[node.pass,0]¦[0,node.exact]¦[]»; ~ A missing prefix rules out both kinds of match.
      node=child;
    }
    return «[node.pass,node.exact]¦[node.exact,node.pass]¦[node.pass,node.pass]¦[root.pass,node.exact]»; ~ Report all extensions first and complete words second.
  });
}`,[
  [[['a','ab','ab','b'],['','a','ab','ac','z']],[[4,0],[3,1],[2,2],[0,0],[0,0]]],
  [[['','aa','aaa'],['','a','aa','aa','aaaa']],[[3,1],[2,0],[2,1],[2,1],[0,0]]],
  [[[],['','a']],[[0,0],[0,0]]],[[['car','cat','car','c'],['ca','car','cat','cb']],[[3,0],[2,2],[1,1],[0,0]]],
]),
puzzle('preemptive-clock','The Preemptive Clock','Scheduling, Simulation, Metrics',
  'Each job is [arrival, duration]. Both are integers. Arrival is in 0..9, duration in 1..5, with at most eight jobs. At each integer tick run one arrived unfinished job for one tick. Prefer least remaining work, then smallest input index. Return [execution trace, completion time per job, total waiting time]. Record -1 for idle ticks. Stop at the final completion. Build remaining before completion state. During execution log the choice, spend one tick, then record completion. Sum waiting time after the simulation.',
  'Reconsidering every tick permits preemption. An ascending scan with strict improvement keeps the first tie. Elapsed time from arrival to completion consists of the job’s own execution plus waiting, even across multiple interruptions.',
  'O(nT + n) time and O(n + T) space for n jobs finishing by tick T.',
  `function solve(jobs:[number,number][]):[number[],number[],number] {
  const left = «jobs.map(j=>j[1])¦jobs.map(j=>j[0])¦jobs.map(()=>1)¦jobs.map(j=>j[0]+j[1])»; ~ Each job starts with its full duration remaining.
  const finish = «jobs.map(()=>0)¦jobs.map(()=>0).concat(0)¦@TS2322:jobs.map(()=>false)¦@TS2322:jobs.map(()=>null)»; ~ Reserve a numeric completion slot per job.
  const trace:number[]=[];
  for (let t=0;t<49 && «left.some(x=>x>0)¦left.every(x=>x>0)¦t<jobs.length¦left.some(x=>x>=0)»;t++) { ~ Continue through idle gaps until every job is complete.
    let chosen = «-1¦0¦jobs.length-1¦jobs.length»; ~ The sentinel represents a tick without eligible work.
    for (let i=0;i<jobs.length;i++) {
      if («jobs[i][0]>t || left[i]<=0¦jobs[i][0]>=t || left[i]<=0¦left[i]<=0¦jobs[i][0]>t») continue; ~ Only arrived jobs with work remaining are eligible.
      if («chosen<0 || left[i]<left[chosen]¦chosen<0 || left[i]<=left[chosen]¦chosen<0 || jobs[i][1]<jobs[chosen][1]¦chosen<0 || left[i]>left[chosen]») chosen=i; ~ Replace only on strictly smaller remaining work.
    }
    trace.push(«chosen¦t¦chosen+1¦left[chosen]»); ~ Include the original index or the idle sentinel.
    if (chosen<0) continue;
    left[chosen] -= «1¦jobs[chosen][1]¦t+1¦0»; ~ A single tick consumes a single unit.
    if («left[chosen]===0¦left[chosen]===1¦t===0¦left[chosen]>0») finish[chosen] = t+1; ~ A job completes at the end of its last tick.
  }
  let waiting=0;
  for (const [i,[arrival,duration]] of jobs.entries()) {
    const elapsed = «finish[i]-arrival¦finish[i]¦finish[i]-arrival+1¦duration-arrival»; ~ Turnaround excludes time before the job arrives.
    waiting += «elapsed-duration¦elapsed¦elapsed-arrival¦duration-elapsed»; ~ Remove execution from turnaround to isolate waiting.
  }
  return «[trace,finish,waiting]¦[finish,trace,waiting]¦[trace,finish,trace.length]¦[trace,finish.slice().sort(),waiting]»; ~ Keep completion times aligned with input indexes.
}`,[
  [[[0,4],[1,1],[2,2]],[[0,1,2,2,0,0,0],[7,2,4],3]],
  [[[2,1],[2,1]],[[-1,-1,0,1],[3,4],1]],
  [[[0,3],[2,1]],[[0,0,0,1],[3,4],1]],
  [[[3,1],[0,1]],[[1,-1,-1,0],[4,1],0]],
  [[[0,3],[1,2]],[[0,0,0,1,1],[3,5],2]],
  [[],[[],[],0]],
]),
];
