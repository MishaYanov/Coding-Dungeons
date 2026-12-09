import {puzzle, swaps} from './author.mjs';

const numbers = [[2,-1,3,-4,5],[],[0],[1],[-5],[-3,-1,-4],[1,2,3,4],[2,2,2],[3,1,2],[0,-1,0],[9,-9,5,2],[-2,4,3,-1],[5,5,1,5],[2,-4,2,-4],[1,-1,1,-1]];
const words = ['abracadabra','','a','ab','aba','bb','abc','abba','aabbb','bcaaab','pwwkew','dvdf','abcabcd','abaccba'];
export default [
puzzle('best-segment','Maximum Treasury Run','Dynamic programming, Prefix sums',
  'For signed daily gains, return [best,ending], the maximum sum of any contiguous run and the maximum sum ending on the final day. Empty runs score zero. Track the running prefix, smallest prior prefix, best score and ending score. Within a day compute the prefix, minimum, ending and best in that order.',
  'Subtract the smallest prefix through this position from the current prefix. Including the current prefix permits an empty run.',
  'O(n) time and O(1) space.',
  `function solve(xs: number[]): number[] {
  let sum = «0¦1¦-1¦xs.length»; ~ The empty prefix contributes zero.
  let low = «0¦3¦-4¦Infinity»; ~ Before reading anything only the empty prefix is eligible.
  let best = 0, ending = 0;
  for (const x of xs) {
    sum «+= x¦-= x¦= x¦+= Math.abs(x)»; ~ The current prefix contains the entire signed history.
    low = «Math.min(low,sum)¦Math.min(0,sum)¦Math.max(low,sum)¦sum»; ~ Include the current prefix so an empty run remains possible.
    ending = «sum-low¦low-sum¦Math.max(0,sum)¦sum+low»; ~ Subtract the lowest available baseline.
    best = «Math.max(best,ending)¦ending¦best+ending¦Math.min(best,ending)»; ~ A previous peak can survive a later drop.
  }
  return «[best,ending]¦[ending,best]¦[best,sum]¦[best,best]»; ~ Report the global and terminal optima separately.
}`,numbers.map(xs=>{const ending=xs.map((_,i)=>Math.max(0,...xs.slice(0,i+1).map((_,j)=>xs.slice(j,i+1).reduce((a,b)=>a+b,0))));return [xs,[Math.max(0,...ending),ending.at(-1)??0]]}),swaps(7,0)),
puzzle('unique-span','Longest Clean Signal','Sliding window, Maps',
  'Return the length of the longest substring without repeated letters in lowercase ASCII text. Track the most recent position of each letter in one pass.',
  'A repeat pushes the window past the earlier position only if it still lies inside. Recording the latest occurrence makes that check constant expected time.',
  'Expected O(n) time and O(k) space for k distinct letters.',
  `function solve(text: string): number {
  const last = new Map<string,number>();
  let left = «0¦1¦text.length¦2»; ~ The initial window begins at zero.
  let best = 0;
  for (let i=0; i<text.length; i++) {
    const c = «text[i]¦text[0]¦text[i+1]¦text[i%2]»; ~ Read the current character, including the final position.
    const prior = «last.get(c) ?? -1¦last.get(c) ?? 0¦last.get(text[0]) ?? -1¦last.size-1»; ~ Use minus one so a missing character imposes no lower bound.
    left = «Math.max(left,prior+1)¦prior+1¦Math.max(left,prior)¦Math.min(left,prior+1)»; ~ Never move the left endpoint backwards.
    last.set(c, «i¦left¦0¦text.length-i»); ~ Remember the current absolute position for a later repeat.
    best = «Math.max(best,i-left+1)¦Math.max(best,i-left)¦i-left+1¦Math.max(best,last.size)»; ~ Both endpoints belong to the current window.
  }
  return «best¦last.size¦left¦text.length»; ~ The global best can end well before the final character.
}`,words.map(s=>{let n=0;for(let i=0;i<s.length;i++)for(let j=i+1;j<=s.length;j++)if(new Set(s.slice(i,j)).size===j-i)n=Math.max(n,j-i);return [s,n]}), [[0,1,2,4,3,5,6],[0,1,2,3,5,4,6]]),
puzzle('ways','Stairs with Broken Steps','Dynamic programming, Boundaries',
  'Climb to step n (0 to 25) using jumps of one or two. Listed broken steps are forbidden landing points, always between 1 and n. Return the number of ways to reach n. There is one way to stay on the ground at step zero.',
  'The final jump uniquely partitions paths into two disjoint families. Forbidden landings keep a zero count.',
  'Expected O(n+b) time and O(n+b) space with b broken entries.',
  `function solve([n, broken]: [number,number[]]): number {
  const blocked = «new Set(broken)¦new Set(broken.slice(1))¦new Set(broken.map(x=>x+1))¦new Set([0])»; ~ Each forbidden coordinate becomes a membership test.
  const ways = «Array<number>(n+1).fill(0)¦Array<number>(n+1).fill(1)¦Array<number>(n+1).fill(-1)¦Array<number>(n+1).fill(n)»; ~ A skipped landing contributes zero paths.
  ways[0] = «1¦0¦2¦n»; ~ There is one empty way to stand at the ground.
  for (let i=1; i<=n; i++) {
    if (blocked.has(i)) continue;
    const one = «ways[i-1]¦ways[0]¦ways[i]¦i-1»; ~ A final one-step jump leaves the preceding position.
    const two = «ways[i-2] ?? 0¦ways[i-2] ?? 1¦ways[i-1]¦ways[0]»; ~ The missing position below ground contributes zero.
    ways[i] = «one+two¦one*two¦Math.max(one,two)¦one-two»; ~ The disjoint path families contribute additively.
  }
  return «ways[n]¦ways[n-1] ?? 0¦ways[0]¦ways.length»; ~ Only paths ending at the destination count.
}`,[[[4,[2]],1],[[0,[]],1],[[4,[]],5],[[1,[1]],0],[[5,[1,2]],0],[[5,[2,4]],1],[[3,[3]],0]], [...swaps(7,0,3),[1,2,0,3,4,5,6],[1,2,0,4,3,5,6]]),
puzzle('balanced-transfer','Balance Point','Prefix sums, Invariants',
  'Return the first index where the sum strictly to its left equals the sum strictly to its right, or -1. Compute total and prior in either order. At each index read its value, derive the right sum, check equality, then advance the prior sum.',
  'Exclude the candidate itself from both sums. Testing before updating the left subtotal ensures the first valid index wins.',
  'O(n) time and O(1) space.',
  `function solve(xs: number[]): number {
  const total = xs.reduce((s,x)=>«s+x¦s-x¦s+Math.abs(x)¦s+1»,0); ~ Sum all signed entries once.
  let prior = «0¦1¦-1¦xs.length»; ~ Nothing precedes index zero.
  for (let i=0; i<xs.length; i++) {
    const x = «xs[i]¦xs[0]¦xs[i+1] ?? 0¦Math.abs(xs[i])»; ~ The candidate is the current signed entry.
    const right = «total-prior-x¦total-prior¦total-x¦total+prior-x»; ~ Remove both the earlier prefix and the candidate.
    if («prior === right¦prior >= right¦prior < right¦right === 0») return i; ~ Stop at the first equality of strict side sums.
    prior «+= x¦= x¦-= x¦+= i»; ~ Only after checking does the candidate join the prefix.
  }
  return «-1¦0¦prior¦xs.length»; ~ Use the missing-index sentinel if the scan finishes.
}`,[...numbers,[1,7,3,6,5,6],[1,1,1],[-1,-2,-1],[2,1,2]].map(xs=>{const sum=ys=>ys.reduce((a,b)=>a+b,0);return [xs,xs.findIndex((_,i)=>sum(xs.slice(0,i))===sum(xs.slice(i+1)))]}),swaps(7,0)),
puzzle('lru','Eviction Order','Caching, Maps',
  'A positive-capacity LRU cache starts empty. For each ASCII key, count a hit if present and refresh its insertion position. Only read and evict the oldest key once overflow is confirmed. Return [hits, keys] with surviving keys oldest first as a comma-separated string. Keys contain no commas.',
  'Map insertion order doubles as recency order when a hit is deleted before reinsertion. Replacing the value alone preserves its old position.',
  'Expected O(n) time and O(capacity) space for bounded keys.',
  `function solve([capacity, keys]: [number,string[]]): [number,string] {
  const cache = new Map<string,true>();
  let hits = «0¦1¦-1¦capacity»; ~ There are no initial hits.
  for (const key of keys) {
    if («cache.has(key)¦!cache.has(key)¦cache.size > 0¦key === keys[0]») hits++; ~ A hit requires membership before refreshing the key.
    cache.delete(«key¦keys[0]¦""¦key.toUpperCase()»); ~ Remove the old position of this exact key if present.
    cache.set(«key¦key.toUpperCase()¦keys[0]¦String(cache.size)»,true); ~ Reinsert the same key at the newest position.
    if («cache.size > capacity¦cache.size >= capacity¦cache.size < capacity¦cache.size > capacity+1») { ~ A cache at capacity still fits.
      const oldest = «cache.keys().next().value!¦key¦keys[0]¦String(cache.size)»; ~ The first iterator entry is the least recent key.
      cache.delete(oldest);
    }
  }
  return «[hits,[...cache.keys()].join(",")]¦[hits,[...cache.keys()].reverse().join(",")]¦[cache.size,[...cache.keys()].join(",")]¦[hits,keys.join(",")]»; ~ Report the hit count and surviving keys in iteration order.
}`,words.flatMap(s=>[2,1,3].map(cap=>{let hits=0,cache=[];for(const key of s){if(cache.includes(key))hits++;cache=[...cache.filter(x=>x!==key),key].slice(-cap)}return [[cap,[...s]],[hits,cache.join(',')]]}))),
puzzle('interval-merge','Merge the Patrols','Intervals, Sorting',
  'Merge touching or overlapping closed intervals [start,end] with start ≤ end. Copy and sort by start. For each interval inspect the final merged interval, append a fresh pair if disjoint, otherwise extend its right edge. Return the intervals in ascending order. Use a numeric tuple for each output pair.',
  'Sorted starts guarantee that only the last merged interval can overlap the incoming one. An enclosed interval cannot shrink the union.',
  'O(n log n) with a comparison sort and O(n) space.',
  `function solve(ranges: number[][]): number[][] {
  const sorted = «ranges.slice()¦ranges.slice(1)¦ranges.slice(0,-1)¦ranges.filter(([a,b])=>a<b)»; ~ Copy every interval, including singleton intervals.
  sorted.sort(([a],[b])=>«a-b¦b-a¦Math.abs(a)-Math.abs(b)¦0»); ~ Visit lower bounds in ascending numeric order.
  const result: [number,number][] = [];
  for (const [a,b] of sorted) {
    const last = «result.at(-1)¦result[0]¦result.at(-2)¦result[1]»; ~ Only the last accumulated interval can still grow.
    if (!last || «a>last[1]¦a>=last[1]¦b>last[1]¦a>last[1]+1») { ~ A shared endpoint belongs to both closed intervals.
      result.push(«[a,b]¦[b,a]¦[a,a]¦[a,b+1]»); ~ Start an independent pair with the original bounds.
    } else {
      last[1] = «Math.max(last[1],b)¦b¦Math.min(last[1],b)¦Math.max(last[1],a)»; ~ Keep the farther endpoint even when the incoming interval is nested.
    }
  }
  return «result¦result.reverse()¦sorted¦result.slice(0,1)»; ~ Return the merged intervals in the accumulated order.
}`,[[[[4,5],[-1,2],[2,4]], [[-1,5]]],[[],[]],[[[0,9],[1,2],[10,10]],[[0,9],[10,10]]],[[[1,2],[4,6],[5,7]],[[1,2],[4,7]]],[[[4,4],[3,3],[-8,-3]],[[-8,-3],[3,3],[4,4]]]]),
puzzle('reachable','Breadth First Beacon','Graphs, Queues',
  'Given the adjacency lists of a nonempty directed graph, return shortest edge counts from vertex zero. Use -1 for unreachable vertices. Use a FIFO array and mark vertices on enqueue. Inputs have at most 30 vertices and valid indexes.',
  'The first discovery occurs at minimum distance because earlier queue layers are exhausted before later layers. Discovery marking also prevents duplicates on cycles.',
  'O(V+E) time and O(V) auxiliary space.',
  `function solve(graph: number[][]): number[] {
  const dist = «Array<number>(graph.length).fill(-1)¦Array<number>(graph.length).fill(0)¦Array<number>(graph.length).fill(1)¦Array<number>(graph.length+1).fill(-1)»; ~ Allocate exactly one missing-distance sentinel per vertex.
  dist[0] = «0¦1¦2¦graph.length»; ~ The source is zero edges from itself.
  const queue = [«0¦graph.length-1¦1¦graph.length»]; ~ Explore outgoing edges from vertex zero first.
  for (let head=0; head<queue.length && head<graph.length; head++) {
    const v = queue[head];
    for (const next of «graph[v] ?? []¦graph[0]¦graph[v]?.slice(1) ?? []¦graph.at(-1) ?? []») { ~ Traverse all outgoing edges of the dequeued vertex.
      if («dist[next] !== -1¦dist[next] === -1¦dist[next] > 0¦next <= v») continue; ~ Skip every already discovered vertex, including the source.
      dist[next] = «dist[v]+1¦dist[v]¦head+1¦next»; ~ Traversing one edge extends the shortest known route by one.
      queue.push(next);
    }
  }
  return «dist¦dist.slice(1)¦dist.map(Math.abs)¦queue»; ~ Report distances indexed by vertex, including unreachable vertices.
}`,[[[[2],[],[1,0],[]],[0,2,1,-1]],[[[]],[0]],[[[1,2],[3],[4],[],[]],[0,1,1,2,2]],[[[0]],[0]]], [[0,2,1,3,4,5,6],[2,0,1,3,4,5,6]]),
puzzle('bounded-pack','Single Use Cargo','Dynamic programming, Knapsack',
  'Maximize the number of items with positive integer weights that fit integer capacity c (0–100), each usable once. Initialize the table to zero, visit weights in input order and scan capacities downward. For each capacity read the predecessor, form the candidate, and merge it.',
  'Descending capacities keep the predecessor in the previous item layer. Ascending updates could reuse a single item arbitrarily.',
  'O(nc) time and O(c) space.',
  `function solve([weights,c]: [number[],number]): number {
  const best = «Array<number>(c+1).fill(0)¦Array<number>(c+1).fill(1)¦Array<number>(c).fill(0)¦Array<number>(c+1).fill(-1)»; ~ With no items every capacity can hold zero items.
  for (const w of «weights¦new Set(weights)¦weights.slice(1)¦weights.filter(x=>x<c)») { ~ Each physical occurrence represents a separate item, including equal weights.
    for (let cap=c; «cap>=w¦cap>w¦cap>=1¦cap>=w+2»; cap--) { ~ An exact fit is allowed and the predecessor must be nonnegative.
      const previous = «best[cap-w]¦best[cap-1]¦best[0]¦best[cap]»; ~ Look up the remaining capacity before adding this item.
      const candidate = «previous+1¦previous+w¦previous¦previous+2»; ~ The objective counts pieces rather than weight.
      best[cap] = «Math.max(best[cap],candidate)¦candidate¦Math.min(best[cap],candidate)¦best[cap]+candidate»; ~ Keep the better of excluding and including the item.
    }
  }
  return «best[c]¦best[0]¦best[c-1]¦best.length»; ~ Read the answer at the full capacity.
}`,[[[[2,2,3],4],2],[[[],0],0],[[[3],3],1],[[[2,3],3],1],[[[1,1,5],5],2],[[[4,4],6],1],[[[3,3,3],9],3]]),
puzzle('bag-window','Window Totals','Sliding window, Streaming',
  'Compute every sum over exactly k consecutive small integer readings, with k a positive integer. Maintain a running subtotal. Report only complete windows, in arrival order.',
  'The outgoing position is exactly k ticks behind the incoming one. Updating the subtotal avoids rescanning a window.',
  'O(n) time, O(1) auxiliary space excluding output.',
  `function solve([xs,k]: [number[],number]): number[] {
  let sum = «0¦1¦k¦-1»; ~ The empty prefix has sum zero.
  const out: number[] = [];
  for (let i=0; i<xs.length; i++) {
    sum «+= xs[i]¦+= Math.abs(xs[i])¦= xs[i]¦+= i»; ~ Add the signed reading at this position.
    const old = «i-k¦i-k-1¦i-1¦i+k»; ~ The outgoing index trails the new reading by the width.
    if («old>=0¦old>0¦old===0¦old<0») sum -= xs[old]; ~ Subtract the outgoing element as soon as its index becomes valid.
    if («i+1>=k¦i>=k¦i+1===k¦i<=k») { ~ Emit starting at the first complete window and every tick thereafter.
      out.push(«sum¦sum/k¦Math.abs(sum)¦sum+xs[i]»); ~ The subtotal already represents the entire current window.
    }
  }
  return «out¦out.reverse()¦[sum]¦out.slice(1)»; ~ Keep every emitted total in arrival order.
}`,numbers.flatMap(xs=>[2,1,4].map(k=>[[xs,k],xs.slice(k-1).map((_,i)=>xs.slice(i,i+k).reduce((a,b)=>a+b,0))])), [[0,2,1,3,4,5,6],[0,2,3,1,4,5,6],[0,1,2,4,3,5,6],[0,1,4,2,3,5,6],[0,2,1,4,3,5,6]]),
puzzle('rpn','Stack Machine','Stacks, Parsing',
  'Evaluate a valid nonempty postfix program containing signed integer literals and binary + or -. For operators pop right then left, compute the result and push it. All intermediate values are small integers.',
  'Postfix order puts the right operand on top. Subtraction makes operand order observable.',
  'O(n) time and space for bounded tokens.',
  `function solve(tokens: string[]): number {
  const stack: number[] = [];
  for (const token of tokens) {
    if («token !== "+" && token !== "-"¦token !== "+"¦!["-"].includes(token)¦token === "+" || token === "-"») { ~ Only the two exact operator tokens trigger arithmetic.
      stack.push(«Number(token)¦Math.abs(+token)¦token.length¦Number(token[0])»); ~ Convert the full token, including sign and all digits.
      continue;
    }
    const right = «stack.pop()!¦stack.shift()!¦0¦stack.length»; ~ The top value is the right operand.
    const left = «stack.pop()!¦stack.shift()!¦0¦right»; ~ The next value down is the left operand.
    const value = «token === "+" ? left+right : left-right¦left+right¦left-right¦token === "+" ? left+right : right-left»; ~ Select addition or ordered subtraction from the operator token.
    stack.push(«value¦left¦right¦Math.abs(value)»); ~ The computed value becomes the next operand.
  }
  return «stack[0]¦stack.length¦Math.abs(stack[0])¦stack[1] ?? 0»; ~ A valid program ends with exactly one stack value.
}`,[[['10','3','2','-','+'],11],[['-7'],-7],[['2','9','-'],-7],[['8','5','1','+','-'],2],[['8','5','2','-','-'],5]]),
puzzle('leases','Lease Decisions','Idempotency, Time',
  'For a positive integer TTL and chronological [tick,key] events at nonnegative integer ticks, accept a key only when it has no active lease. Each admission starts a lease for TTL ticks, excluding its expiry tick. Denials never renew leases. Return the admission count and one boolean per event.',
  'Remember an absolute deadline per key. A lookup and comparison suffice, even at an exact expiry tick.',
  'Expected O(n) time and O(n) space.',
  `function solve([ttl,events]: [number,number[][]]): [number,boolean[]] {
  const expiry = «new Map<number,number>()¦new Map([[0,ttl]])¦new Map([[1,ttl]])¦new Map([[0,Infinity]])»; ~ Initially every key is eligible.
  let count = «0¦1¦-1¦ttl»; ~ Count admissions from zero.
  const flags: boolean[] = [];
  for (const [now,key] of events) {
    const end = «expiry.get(key) ?? -1¦expiry.get(key) ?? ttl¦expiry.get(0) ?? -1¦expiry.get(now) ?? -1»; ~ Only this key can suppress the current event.
    const ok = «now>=end¦now>end¦now<=end¦now===end»; ~ At expiry the previous lease has ended.
    flags.push(ok);
    if (ok) {
      expiry.set(key, «now+ttl¦ttl¦now¦now+ttl+1»); ~ Renew from the actual admission time.
      count «+= 1¦+= ttl¦+= key¦= 1»; ~ Each accepted event counts once.
    }
  }
  return «[count,flags]¦[events.length,flags]¦[count,flags.reverse()]¦[count,flags.filter(Boolean)]»; ~ Retain a decision for each event, including denials.
}`,[[[2,[[0,0],[1,0],[2,0],[2,0]]],[2,[true,false,true,false]]],[[1,[]],[0,[]]],[[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]],[3,[true,true,false,true,false]]]], swaps(7,0,4)),
puzzle('top-k','The Frequency Council','Maps, Ranking',
  'Select the k most frequent integer IDs, best first. Break equal counts by smaller ID. Build a histogram, materialize its entries, sort by count then ID, trim to nonnegative k, then extract the IDs.',
  'The secondary comparator makes ties deterministic across arrival orders. Sort distinct IDs after counting.',
  'Expected O(n + u log u) time with comparison sorting and O(u) space for u distinct IDs.',
  `function solve([xs,k]: [number[],number]): number[] {
  const counts = «new Map<number,number>()¦new Map([[0,1]])¦new Map([[1,1]])¦new Map([[3,4]])»; ~ Initially no ID has appeared.
  for (const x of xs) counts.set(x, «(counts.get(x) ?? 0)+1¦1¦x¦counts.size»); ~ Increment only this ID from a default of zero.
  const entries = «[...counts]¦[...counts].slice(1)¦[...counts].filter(([x])=>x>0)¦[...counts].filter(([,n])=>n>1)»; ~ Include every distinct ID before ranking.
  entries.sort(([a,n],[b,m])=>{
    const frequency = «m-n¦n-m¦a-b¦0»; ~ Larger counts must sort first.
    return «frequency || a-b¦frequency || b-a¦frequency¦a-b || frequency»; ~ Use ascending IDs only when counts tie.
  });
  const winners = «entries.slice(0,k)¦entries.slice(k)¦entries.slice(0,k+1)¦entries.slice(-k)»; ~ Select at most k leading entries.
  return winners.map(([id,count])=>«id¦count¦id+1¦Math.abs(id)»); ~ Return identifiers in their ranked order.
}`,numbers.flatMap(xs=>[2,0,5].map(k=>{const count=x=>xs.filter(v=>v===x).length;return [[xs,k],[...new Set(xs)].sort((a,b)=>count(b)-count(a)||a-b).slice(0,k)]}))),
puzzle('prefix-hit','Count Target Subarrays','Prefix sums, Maps',
  'Count the nonempty contiguous runs of integers summing to target. Overlapping runs count separately. Use a frequency map of earlier prefix sums, including the empty prefix.',
  'Two prefixes differing by target delimit one matching run. Looking up before inserting avoids counting an empty run when target is zero.',
  'Expected O(n) time and O(n) space.',
  `function solve([xs,target]: [number[],number]): number {
  const seen = «new Map([[0,1]])¦new Map<number,number>()¦new Map([[target,1]])¦new Map([[0,2]])»; ~ The empty prefix occurs once and allows runs starting at zero.
  let sum = «0¦1¦-1¦xs.length»; ~ No elements have entered the sum.
  let count = «0¦1¦-1¦target»; ~ No nonempty matching runs exist initially.
  for (const x of xs) {
    sum «+= x¦-= x¦= x¦+= Math.abs(x)»; ~ Keep the signed prefix total.
    const needed = «sum-target¦target-sum¦target¦x-target»; ~ The current prefix minus the earlier prefix must equal target.
    count += «seen.get(needed) ?? 0¦Number(seen.has(needed))¦seen.get(needed) ?? 1¦seen.get(sum) ?? 0»; ~ Every matching earlier position starts a separate run.
    seen.set(sum, «(seen.get(sum) ?? 0)+1¦1¦count¦seen.size»); ~ Count the current prefix for future endpoints only.
  }
  return count;
}`,numbers.flatMap(xs=>[0,2,-1].map(t=>{let n=0;for(let i=0;i<xs.length;i++){let s=0;for(let j=i;j<xs.length;j++){s+=xs[j];n+=Number(s===t)}}return [[xs,t],n]})), [[1,0,2,3,4,5,6],[2,1,0,3,4,5,6],[1,2,0,3,4,5,6],[0,2,1,3,4,5,6],[2,0,1,3,4,5,6]]),
puzzle('tree-height','Deepest Branch','Trees, Recursion',
  'A tree is null or a pair of child trees. Return height and leaf count, both zero for null. A node with two null children has height one and counts as one leaf. Depth is at most 30.',
  'An internal node extends the taller path by one. Its leaf count combines child counts, with one special case for a node lacking both children.',
  'O(n) time and O(height) stack space.',
  `type Tree = null | [Tree, Tree];
function solve(tree: Tree): [number,number] {
  if (!tree) return «[0,0]¦[1,0]¦[0,1]¦[-1,0]»; ~ An absent tree has no levels or leaves.
  const [l,r] = «tree¦[tree[0],tree[0]]¦[tree[1],tree[1]]¦[null,tree[1]]»; ~ Retain both distinct branches.
  const left = «solve(l)¦solve(r)¦solve(null)¦l ? solve(l[0]) : solve(null)»; ~ Evaluate the entire left subtree.
  const right = «solve(r)¦solve(null)¦r ? solve(r[1]) : solve(null)¦l ? solve(null) : solve(r)»; ~ Evaluate the entire right subtree.
  const height = «1+Math.max(left[0],right[0])¦1+Math.min(left[0],right[0])¦left[0]+right[0]+1¦Math.max(left[0],right[0])»; ~ Include the current level above the taller branch.
  const leaves = «!l && !r ? 1 : left[1]+right[1]¦left[1]+right[1]¦1+left[1]+right[1]¦!l || !r ? 1 : left[1]+right[1]»; ~ A node with two absent children contributes one leaf, otherwise combine child totals.
  return «[height,leaves]¦[leaves,height]¦[height,height]¦[leaves,leaves]»; ~ Height precedes leaf count in the result.
}`,[[[[null,null],[null,null]],[2,2]],[null,[0,0]],[[null,null],[1,1]],[[[null,null],null],[2,1]],[[null,[null,null]],[2,1]],[[[[null,null],[null,null]],null],[3,2]]], swaps(7,2,4)),
puzzle('deferred','Ordered Fan-in','Promises, Errors',
  'Each job is an integer. A negative job rejects and a nonnegative job doubles. Start one promise per job, wait for every outcome in input order, encode failures as null, count successes including zero and return [count,values].',
  'An independent rejection must leave its position in the result. The settled-result tag narrows the fulfilled branch before its value is read.',
  'O(n) work and O(n) space for n jobs.',
  `async function solve(jobs: number[]): Promise<[number,(number|null)[]]> {
  const pending = jobs.map(async n=>{
    if («n<0¦n<=0¦n>0¦n===-1») throw new Error("failed"); ~ Only negatives reject.
    return «2*n¦n+n+1¦n*n¦n»; ~ A successful job doubles its input.
  });
  const outcomes = await Promise.allSettled(«pending¦pending.reverse()¦[...pending,...pending]¦pending.map(p=>p.catch(()=>0))»); ~ Wait for each original task in input order and keep rejections visible.
  const values = outcomes.map(out=>{
    if («out.status === "rejected"¦@TS2339:out.status === "fulfilled"¦@TS2339:"value" in out¦out.status === "rejected" || out.value===0») return null; ~ Handle rejection before reading a fulfilled value.
    return «out.value¦out.value || null¦out.value+1¦0»; ~ Zero remains a successful result.
  });
  const count = «values.filter(n=>n!==null).length¦values.filter(Boolean).length¦values.length¦values.filter(n=>n===null).length»; ~ Only the null sentinel denotes failure.
  return «[count,values]¦[count,values.map(n=>n ?? 0)]¦[count,values.filter(Boolean)]¦[count,values.slice(1)]»; ~ Preserve order and all positions.
}`,numbers.map(xs=>[xs,[xs.filter(x=>x>=0).length,xs.map(x=>x<0?null:2*x)]])),
puzzle('edit-distance','Rune Repairs','Dynamic programming, Strings',
  'Compute Levenshtein distance between two lowercase ASCII strings using two rows. Initialize empty-prefix costs, then for each source letter start the next row, compute substitution, deletion and insertion costs in any order, take the minimum and read the final full-prefix cell.',
  'The final action is a substitution or match, deletion, or insertion. Those actions refer to the diagonal, upper and left neighbors respectively.',
  'O(mn+m+n) time and O(n) space for source length m and target length n.',
  `function solve([a,b]: string[]): number {
  let prev = Array.from({length:b.length+1},(_,j)=>«j¦0¦j+1¦b.length-j»); ~ An empty source needs one insertion per target character.
  for (let i=1; i<=a.length; i++) {
    const row = [«i¦0¦i-1¦a.length»]; ~ An empty target needs one deletion per source character.
    for (let j=1; j<=b.length; j++) {
      const sub = «prev[j-1]+Number(a[i-1]!==b[j-1])¦prev[j]+Number(a[i-1]!==b[j-1])¦prev[j-1]+1¦prev[j-1]»; ~ The diagonal consumes both characters and charges only a mismatch.
      const del = «prev[j]+1¦prev[j]¦prev[j]+2¦prev[j-1]+1»; ~ Deleting consumes one source character from the previous row.
      const ins = «row[j-1]+1¦row[j-1]¦row[j-1]+2¦prev[j]+1»; ~ Inserting consumes one target character from the current row.
      row.push(«Math.min(sub,del,ins)¦Math.max(sub,del,ins)¦Math.min(del,ins)¦sub»); ~ Choose the least expensive final action.
    }
    prev = row;
  }
  return «prev[b.length]¦prev[0]¦prev[b.length-1] ?? 0¦Math.min(...prev)»; ~ The final cell covers both complete strings.
}`,[[['kitten','sitting'],3],[['','abc'],3],[['ab',''],2],[['a','a'],0],[['ab','b'],1],[['a','ab'],1],[['abc','ac'],1],[['ac','abc'],1],[['b','ab'],1],[['abc','a'],2]],
 [[0,1,2,4,3,5,6],[0,1,3,2,4,5,6],[0,1,3,4,2,5,6],[0,1,4,2,3,5,6],[0,1,4,3,2,5,6]]),
puzzle('token-bucket','Refill the Reservoir','Rate limiting, Time',
  'A bucket starts full, gains one token per tick up to its positive integer capacity, and spends one token per admission. Process requests in chronological order at nonnegative integer ticks, including ties. Admit exactly when a token is available. Return one boolean per request.',
  'Refilling from elapsed time avoids manufacturing tokens on simultaneous requests. Clamp before charging so idle time cannot accumulate unlimited credit.',
  'O(n) time and O(1) auxiliary space excluding decisions.',
  `function solve([capacity,ticks]: [number,number[]]): boolean[] {
  let tokens = «capacity¦0¦1¦capacity-1»; ~ Initial credit equals the full capacity.
  let prior = «0¦1¦capacity¦ticks.length»; ~ Time starts at tick zero.
  const out: boolean[] = [];
  for (const now of ticks) {
    const elapsed = «now-prior¦now¦prior-now¦1»; ~ Only time since the previous observation can refill tokens.
    tokens = «Math.min(capacity,tokens+elapsed)¦tokens+elapsed¦Math.max(capacity,tokens+elapsed)¦Math.min(capacity,elapsed)»; ~ Discard stored excess before admitting this request.
    const ok = «tokens>=1¦tokens>1¦tokens===1¦tokens>=0»; ~ One available token suffices.
    out.push(ok);
    if (ok) tokens «-= 1¦+= 1¦= 0¦-= 2»; ~ An admission costs exactly one token.
    prior = «now¦elapsed¦now+1¦prior+1»; ~ Advance the baseline to the observed timestamp.
  }
  return out;
}`,[[[2,[0,0,0,1,1]],[true,true,false,true,false]],[[1,[]],[]],[[1,[9,9,9,10]],[true,false,false,true]],[[3,[0,0,0,0,1,2,2]],[true,true,true,false,true,true,false]],[[2,[5,5,5,5,6,6]],[true,true,false,false,true,false]]], swaps(7,0,5)),
puzzle('min-hops','Toll Path','Graphs, Shortest paths',
  'Given n>0 vertices numbered from 0 and directed edges [from,to,cost] with from < to and integer costs, find the minimum cost from 0 to n-1 or null if unreachable. Visit vertices in numeric order and relax outgoing edges when visiting their origin.',
  'All incoming edges originate earlier in this DAG, so a single pass finalizes each reachable distance even with negative tolls.',
  'O(VE + V) time scanning all edges per vertex, O(V) space.',
  `function solve([n,edges]: [number,number[][]]): number|null {
  const cost = Array<number>(n).fill(«Infinity¦0¦-1¦n»); ~ Infinity distinguishes unreachable vertices from every finite cost.
  cost[0] = «0¦1¦Infinity¦n»; ~ An empty path to the source costs zero.
  for (let v=0; v<n; v++) {
    for (const [from,to,w] of edges) {
      if («from !== v¦to !== v¦from === v¦from > v») continue; ~ Relax only edges leaving the current vertex.
      const candidate = «cost[v]+w¦cost[v]-w¦w¦cost[v]+1»; ~ Extend the current best path by the actual toll.
      cost[to] = «Math.min(cost[to],candidate)¦candidate¦Math.max(cost[to],candidate)¦Math.min(cost[v],candidate)»; ~ Preserve a cheaper path discovered earlier.
    }
  }
  const end = «cost[n-1]¦cost[0]¦cost[n]¦Math.min(...cost)»; ~ The destination is the final vertex index.
  return «Number.isFinite(end) ? end : null¦end || null¦end < 0 ? null : end¦end»; ~ Only unreachable paths lack a finite cost.
}`,[[[3,[[0,1,2],[1,2,-5],[0,2,1]]],-3],[[2,[]],null],[[1,[]],0],[[3,[[0,2,1],[0,1,4],[1,2,7]]],1],[[3,[[1,2,-4]]],null],[[3,[[1,2,2],[0,1,9]]],11]], swaps(7,2)),
puzzle('nested-fallback','Route Override','Generics, Type guards',
  'Resolve an optional override using a generic helper that returns the fallback only for null or undefined. Then look up the numeric route quota by exact key and apply the helper first to the default quota with fallback five, then to the override. Zero is valid.',
  'The same generic helper preserves its caller’s value type. Presence and truthiness diverge for a zero limit.',
  'Expected O(1) lookup time and O(1) extra space for bounded keys.',
  `function choose<T>(x: T|null|undefined, fallback: T): «T¦@TS2322:string¦@TS2322:never¦@TS2322:undefined» { ~ Both successful branches produce the caller’s generic type.
  if («x===null || x===undefined¦!x¦@TS2322:x===null¦@TS2322:x===undefined») return fallback; ~ Narrow away null and undefined while preserving falsy values.
  return «x¦fallback¦@TS2322:null¦@TS2322:undefined»; ~ The remaining value already has type T.
}
type Input = {key:string, quotas:Record<string,number|null>, base?:number|null};
function solve(input: Input): number {
  const key = «input.key¦input.key.toLowerCase()¦input.key.trim()¦"base"»; ~ Look up the exact key, including spaces and case.
  const raw = «Object.hasOwn(input.quotas,key) ? input.quotas[key] : null¦input.quotas[key] || null¦input.quotas[key] ?? 0¦input.base»; ~ An absent own key means missing, while a stored zero still overrides.
  const base = «choose(input.base,5)¦choose(input.base,0)¦input.base || 5¦5»; ~ Only missing base quotas choose five.
  return «choose(raw,base)¦raw || base¦choose(base,5)¦choose(raw,5)»; ~ Apply the route override after resolving the base.
}`,[[{key:'A',quotas:{A:0},base:7},0],[{key:'x',quotas:{}},5],[{key:' a ',quotas:{' a ':9},base:2},9],[{key:'x',quotas:{x:null},base:0},0],[{key:'x',quotas:{x:null},base:8},8]],[[0,1,2,5,3,4,6],[0,1,2,3,5,4,6]]),
puzzle('quota-prefix','Prefix Quorum','Sets, Streaming',
  'Return the shortest prefix length containing k distinct integers or -1. The integer k is nonnegative. A zero quorum needs no items.',
  'Distinct counts never decrease, so the first qualifying prefix is shortest.',
  'Expected O(n) time and O(min(n,k)) space.',
  `function solve([xs,k]: [number[],number]): number {
  if («k===0¦k<=1¦xs.length===0¦k<0») return 0; ~ The empty prefix satisfies a zero target.
  const seen = «new Set<number>()¦new Set(xs)¦new Set([0])¦new Set(xs.slice(0,2))»; ~ No values have been observed at the start.
  for (const [i,x] of xs.entries()) {
    seen.add(«x¦i¦Math.abs(x)¦Number(x>0)»); ~ Track each actual value, including negatives and repeated occurrences.
    const size = «seen.size¦i+1¦xs.length¦Number(seen.size>0)»; ~ Set size counts unique observations only.
    if («size>=k¦size>k¦size<=k¦size===1») { ~ Reach or exceed the requested number of distinct values.
      return «i+1¦i¦size¦xs.length»; ~ Convert the last included zero-based position to a length.
    }
  }
  return «-1¦0¦seen.size¦xs.length»; ~ A fully scanned insufficient sequence has no solution.
}`,[...numbers,[-1,1,1],[1,1,2]].flatMap(xs=>[2,0,1,3,8].map(k=>[[xs,k],Array.from({length:xs.length+1},(_,i)=>new Set(xs.slice(0,i)).size).findIndex(n=>n>=k)])), swaps(7,0)),
];
