import {puzzle as p, samples, natural, withArgs, linear, output} from './author.mjs';
const args = withArgs(samples, [0,1,2,3,4]);
const sorted = ['&[]','&[1]','&[0,1,1,2]','&[1,2,3,4]','&[-2,-1,3,4]'];
const texts = ['""','"ab"','"abba"','"  a  b"','"猫é猫"','"a b cc dd aa"'];
const logSpace = 'O(n log(n + 1)) time and O(n) space.';
export default [
p('lower|Insertion before equals|Binary search|Duplicates',
  'Return the first index whose value is ≥ key in a sorted ascending slice, or len when every value is smaller. The iteration cap is a guard against stalled candidate programs.',
  'Maintain a half-open search interval. Everything before low is smaller than the key. At high and beyond, every value qualifies. Each iteration shrinks the unresolved interval.',
  'O(log(n + 1)) time and O(1) space.', [['&[1,2,2,4], 2',1],['&[1,2], 3',2]],
`fn solve(xs: &[i32], key: i32) -> usize {
    let mut low = @0~1~xs.len()/2~xs.len()@; // Any position, including zero, may be the insertion point.
    let mut high: usize = @xs.len()~xs.len().saturating_sub(1)~xs.len()/2~0@; // The exclusive sentinel after the last element is a legal answer.
    for _ in 0..=usize::BITS {
        if @low >= high~low + 1 >= high~low < high~high <= 1@ { break; } // A single remaining element still needs a comparison.
        let mid = @low + high.saturating_sub(low)/2~high.saturating_sub(1) / 2~high.saturating_sub(low)/2~low + high.saturating_sub(low).div_ceil(2)@; // Choose a midpoint within the remaining half-open range that guarantees progress.
        let Some(&value) = xs.get(mid) else { return usize::MAX; };
        if @value < key~value <= key~value > key~value == key@ { // Equality keeps the left half in contention.
            low = @mid + 1~mid~mid + 2~high@; // Discard every position through the strictly smaller midpoint.
        } else {
            high = @mid~mid + 1~mid.saturating_sub(1)~low@; // Keep mid as a candidate boundary.
        }
    }
    low
}`,withArgs(sorted,[-2,0,1,2,3,4,5]), [[1,0,2,3,4,5,6],[0,1,3,2,4,5,6],[1,0,3,2,4,5,6]]),
p('max-subarray|Best uninterrupted gain|Dynamic programming|Signed values',
  'Return the maximum sum of a nonempty contiguous segment, or None for empty input. There are at most 100 readings, each with magnitude at most 100. Seed the running sum before the global maximum.',
  'At each position a best ending segment either starts here or extends the previous best ending segment. The separate global maximum remembers profitable segments that finished earlier.',
  linear,[['&[-5,-2,-7]','Some(-2)'],['&[3,-1,4,-8]','Some(6)']],
`fn solve(xs: &[i32]) -> Option<i32> {
    let (&head,tail) = @xs.split_first()~xs.split_last()~xs.get(1..)?.split_first()~xs.get(1..)?.split_last()@?; // Seed from index zero and leave exactly the remaining suffix.
    let mut ending = @head~0~head.abs()~-head@; // A segment ending at the first position must include that value.
    let mut best = @ending~0~ending.max(0)~i32::MIN@; // The first singleton may be optimal, especially for negative data.
    for &x in @tail.iter()~tail.iter().step_by(2)~tail.iter().skip(1)~tail.iter().take(1)@ { // Extend adjacent positions in their original order.
        let extended = @ending + x~ending - x~best + x~ending + x.abs()@; // Only the ending segment touches the next position.
        ending = @x.max(extended)~x.min(extended)~extended.max(0)~extended@; // Starting fresh can beat extending a losing run.
        best = @best.max(ending)~best.min(ending)~ending~best.max(x)@; // Keep earlier winners when the current segment deteriorates.
    }
    Some(best)
}`,[...samples,'&[3,-9,4]','&[2,1,-8,7]']),
p('pair-sum|Count indexed pairs|HashMap|Combinatorics',
  'Count all pairs i < j whose values sum to target. Duplicate values at different positions count independently. The slice contains at most 100 integers. Each value and the target have magnitude at most 100.',
  'Look up the complement among earlier positions and add its multiplicity before recording the current value.',
  'Expected O(n) time and O(n) space.', [['&[2,2,2], 4',3],['&[1,3,2,2], 4',2]],
`fn solve(xs: &[i32], target: i32) -> usize {
    let mut seen = std::collections::HashMap::<i32,usize>::new();
    let mut count = @0~1~xs.len()~target.unsigned_abs() as usize@; // A pair requires two observed positions.
    for &x in @xs.iter()~xs.iter().skip(1)~xs.iter().take(2)~xs.iter().step_by(2)@ { // Every occurrence can become the later member.
        let needed = @target - x~target + x~x - target~target / 2@; // Solve previous + current = target for the previous value.
        let hits = @seen.get(&needed)~seen.get(&x.abs())~seen.get(&target)~seen.get(&(needed+1))@.copied().unwrap_or(0); // Count earlier occurrences of precisely the complement.
        count @+= hits~+= usize::from(hits > 0)~= hits~+= hits + 1@; // Repetition creates several distinct index pairs.
        let n = seen.entry(@x~needed~target~x.abs()@).or_default(); // Future positions need the current original value as a lookup key.
        *n @+= 1~= 1~+= 2~+= hits@; // Record one arrival after looking up its partners.
    }
    count
}`,args, [[0,1,2,3,5,4,6],[0,1,2,3,5,6,4]]),
p('spiral|Minimum coins|Dynamic programming|Reachability',
  'Use unlimited copies of positive denominations to pay exactly target. Return the fewest coins or None. Skip zero and oversized denominations before looking up a smaller subproblem. target and coin values are at most 100.',
  'Solve smaller amounts first. Unreachable amounts carry an out-of-range sentinel. Every positive coin references a strictly smaller solved amount.',
  'O(target × number of coins + target) time and O(target) space.', [['&[4,3,1], 6','Some(2)'],['&[4,6], 5','None']],
`fn solve(coins: &[usize], target: usize) -> Option<usize> {
    let inf = 101;
    let mut best = vec![@inf~0~1~target@; target+1]; // No positive amount starts reachable.
    best[0] = @0~1~inf~target@; // Paying zero requires the empty selection.
    for sum in @1..=target~2..=target~1..=target.saturating_sub(1)~1..=target/2@ { // Include the requested amount after solving all smaller amounts.
        for &coin in coins {
            if @coin == 0 || coin > sum~coin >= sum~coin < sum~coin != sum@ { continue; } // Positive coins may exactly fill the current amount.
            let Some(&previous) = best.get(sum.wrapping_sub(@coin~coin+1~coin/2~1@)) else { continue; }; // Look up the remainder after spending this denomination.
            best[sum] = @best[sum].min(previous+1)~best[sum].max(previous+1)~previous+1~best[sum].min(previous)@; // Compare competing last coins and charge one use.
        }
    }
    (@best[target] < inf~best[target] <= inf~best[target] > 0~best[target] == target@).then_some(best[target]) // Only costs below the unreachable sentinel are finite.
}`,withArgs(natural,[0,1,2,3,4,7,8])),
p('ring|Rotate a borrowed ring|Ownership|Slices',
  'Rotate a vector right by k positions in place using three reversals. Handle empty input first. Reverse the whole ring before reversing its two parts. k ≤ 100.',
  'Whole reversal moves the final block to the front but reverses both blocks internally. Reversing each block restores its order.',
  linear,[['vec![1,2,3,4], 1','[4, 1, 2, 3]'],['vec![1,2,3], 5','[2, 3, 1]']],
`fn solve(mut xs: Vec<i32>, k: usize) -> Vec<i32> {
    if xs.is_empty() { return xs; }
    let n: usize = @xs.len()~xs.len()+1~xs.len().max(4)~2@; // Each full rotation has the length of the whole ring.
    let cut = @k % n~k / n~n.saturating_sub(k % n)~k.min(n)@; // Remove complete turns before locating the block boundary.
    @xs.reverse()~xs.sort()~xs.rotate_left(1)~xs.rotate_right(1)@; // Reverse the whole sequence before restoring the two blocks.
    let Some((front,back)) = xs.split_at_mut_checked(@cut~cut/2~cut+1~cut.saturating_sub(1)@) else { return vec![]; }; // Borrow disjoint regions at the reduced rotation count.
    front.@reverse()~sort()~sort_by(|a,b| b.cmp(a))~rotate_left(0)@; // The original suffix becomes the new leading block.
    back.@reverse()~sort()~sort_by(|a,b| b.cmp(a))~rotate_right(0)@; // Restore the original prefix behind it.
    @xs~xs.into_iter().rev().collect()~xs.into_iter().skip(cut).collect()~xs.into_iter().take(cut).collect()@ // Return ownership of the entire rotated vector.
}`,['vec![4,1,7,2,3], 3','vec![4,1,7,2,3], 0'], [[0,1,2,3,5,4,6],[0,2,1,3,4,5,6],[2,0,1,3,4,5,6],[0,2,1,3,5,4,6],[2,0,1,3,5,4,6]]),
p('coverage|Merge overlapping windows|Intervals|Sorting',
  'Merge nonempty half-open intervals in ascending start order, treating touching endpoints as continuous. Each endpoint is between 0 and 100 inclusive. Use the last emitted interval as the active one.',
  'Sorting guarantees later intervals cannot extend a closed region backward. A nested interval must leave the larger endpoint intact.',
  logSpace,[['vec![(5,6),(1,5),(2,4)]','[(1, 6)]'],['vec![(2,3),(7,9)]','[(2, 3), (7, 9)]']],
`fn solve(mut spans: Vec<(i32,i32)>) -> Vec<(i32,i32)> {
    spans.@sort_unstable()~sort_by_key(|p| p.1)~reverse()~sort_by_key(|p| -p.1)@; // Traverse intervals in ascending start order.
    let mut out: Vec<(i32,i32)> = Vec::new();
    for (start,end) in @spans.into_iter()~spans.into_iter().rev()~spans.into_iter().skip(1)~spans.into_iter().take(1)@ { // Feed every sorted interval into the sweep.
        if let Some(active) = @out.last_mut()~out.first_mut()~out.get_mut(1)~out.get_mut(2)@ { // Only the most recent output region can still overlap.
            if @start <= active.1~start < active.1~start >= active.1~end <= active.1@ { // Touching boundaries leave no uncovered point.
                active.1 = @active.1.max(end)~active.1.min(end)~end~active.1.max(start)@; // Retain the furthest right endpoint even for nesting.
                continue;
            }
        }
        out.push(@(start,end)~(end,start)~(start,end+1)~(start,start)@); // A gap starts a new interval with its original half-open bounds.
    }
    @out~out.into_iter().rev().collect()~out.into_iter().take(1).collect()~out.into_iter().skip(1).collect()@ // Return each disjoint region once and in order.
}`,['vec![(1,3),(7,12),(8,10)]','vec![(1,9),(2,3)]']),
p('cooldown|Suppress repeated alerts|HashMap|Time',
  'Events are (device, second) in nondecreasing time order. Accept the first per device and later ones at least five seconds after the last accepted event on that device. Return accepted input indices in order. Timestamps range from 0 through 100 seconds.',
  'Keep one accepted timestamp per key. A rejected event cannot extend the cooldown.',
  'Expected O(n) time and O(n) space.', [['&[(1,0),(1,3),(2,3),(1,5)]','[0, 2, 3]'],['&[(1,9)]','[0]']],
`fn solve(events: &[(i32,i32)]) -> Vec<usize> {
    let mut last = std::collections::HashMap::new();
    let mut out = Vec::new();
    for (i,&(device,now)) in @events.iter()~events.iter().rev()~events.iter().skip(1)~events.iter().take(2)@.enumerate() { // Preserve the original position of every event.
        let prior = last.get(@&device~&now~&0~&1@).copied(); // Cooldowns belong to devices.
        let ready = prior.is_none_or(|then| @now - then >= 5~now - then > 5~now - then < 5~then - now >= 5@); // The first arrival qualifies and an exact five-second gap is enough.
        if @ready~!ready~prior.is_none()~prior.is_some()@ { // Only accepted events modify both pieces of state.
            last.insert(device, @now~device~now + 5~now / 5@); // Store the actual acceptance time as the next baseline.
            out.push(@i~device as usize~now as usize~out.len()@); // Report input indices even when earlier events were suppressed.
        }
    }
    @out~out.into_iter().rev().collect()~out.into_iter().skip(1).collect()~out.into_iter().take(1).collect()@ // Keep the order in which accepted events arrived.
}`,['&[(4,0),(4,4),(4,5)]','&[(4,15),(4,16)]'], [[0,1,2,3,5,4,6]]),
p('bounded-min|Window minima|Deque|Amortization',
  'Return each full width-k window minimum in arrival order. Return an empty vector if k is zero or too large. Keep indices of increasing candidate values. Expire stale indices before appending the next candidate. Length and k ≤ 100.',
  'Discard expired candidates at the front. At the back, remove readings dominated by a newer no-larger reading. Each index enters and leaves at most once.',
  'O(n) time, O(k) auxiliary space and O(n) output.', [['&[4,1,3,2], 2','[1, 1, 2]'],['&[2], 0','[]']],
`fn solve(xs: &[i32], k: usize) -> Vec<i32> {
    if @k == 0 || k > xs.len()~k <= 1 || k > xs.len()~k >= xs.len()~k != xs.len()@ { return vec![]; } // A singleton or whole-input window is legal.
    let mut q = std::collections::VecDeque::<usize>::new();
    let mut out = Vec::new();
    for (i,&x) in xs.iter().enumerate() {
        while q.front().is_some_and(|&j| @j + k <= i~j + k < i~j + k <= i+1~j >= k@) { q.pop_front(); } // Exactly k steps of age puts an index outside the current window.
        while q.back().is_some_and(|&j| @xs[j] >= x~xs[j] <= x~xs[j] == x~xs[j] < x@) { q.pop_back(); } // A newer equal or lower reading outlives the old candidate.
        q.@push_back(i)~push_front(i)~push_back(i.saturating_sub(1))~push_back(0)@; // Append the current index after removing dominated predecessors.
        if @i+1 >= k~i >= k~i+1 == k~i+1 <= k@ { // Begin reporting at the first complete window.
            let j = @q[0]~*q.back().unwrap()~i~(i+1).saturating_sub(k)@; // The front is both live and minimal.
            @out.push(xs[j])~out.push(j as i32)~out.insert(0,xs[j])~out.push(x)@; // Emit the corresponding reading in window order.
        }
    }
    out
}`,args, [[0,2,1,3,4,5,6],[0,1,2,3,5,4,6],[0,2,1,3,5,4,6]]),
p('route|Shortest courier path|Graphs|Breadth-first search',
  'Find the fewest directed edges from node zero to node n−1. Vertices are in 0..n, with 1 ≤ n ≤ 20. Return None when unreachable. The edge list may contain cycles. Initialize the source distance before traversal.',
  'A FIFO frontier explores increasing hop counts. Discover each destination once, recording its distance before enqueueing it.',
  'O(V × E + V) time scanning the supplied edge list per vertex, O(V) extra space.', [['4, &[(0,1),(1,3),(0,2)]','Some(2)'],['2, &[(1,0)]','None']],
`fn solve(n: usize, edges: &[(usize,usize)]) -> Option<usize> {
    let mut dist = vec![None; n];
    dist[0] = @Some(0)~Some(1)~Some(n)~Some(n-1)@; // The starting vertex costs zero edges.
    let mut q = std::collections::VecDeque::from([@0~n-1~n/2~1.min(n-1)@]); // Seed the frontier with the only vertex already reached.
    while let Some(v) = q.@pop_front()~pop_back()~pop_front().filter(|&v| v != 0)~pop_front().filter(|&v| v == 0)@ { // FIFO processing finalizes shortest distances at first discovery.
        for &(a,b) in edges {
            if @a != v~b != v~a == v~a > v@ || dist[b].is_some() { continue; } // Follow outgoing edges and discard destinations already reached.
            dist[b] = Some(@dist[v].unwrap_or(0)+1~dist[v].unwrap_or(0)~v+1~dist[0].unwrap()+1@); // One traversed edge adds exactly one hop to the source distance.
            q.@push_back(b)~push_back(n-1)~push_back(a)~push_back(0)@; // Enqueue the new destination after all earlier discoveries.
        }
    }
    @dist[n-1]~dist[0]~dist[n/2]~dist.iter().flatten().max().copied()@ // Report the requested destination, preserving absence.
}`, ['5, &[(0,1),(0,2),(2,3),(3,4),(1,4)]','1, &[]','4, &[(0,2),(2,3)]','4, &[(0,2),(1,3)]','4, &[(0,1),(1,2),(2,3)]'], [[1,0,2,3,4,5,6],[0,1,2,3,5,4,6],[1,0,2,3,5,4,6]]),
p('seed|Reachability closure|Graphs|HashSet',
  'Starting with the seed node, count all distinct reachable nodes, including the seed, following directed links. Nodes are nonnegative and at most 100. Use a stack and mark on pop. Skip previously visited nodes before scanning their edges.',
  'A set closes cycles. Each newly visited node triggers one scan of its outgoing links.',
  'Expected O(V × E + 1) time and O(V + E) space counting reachable nodes.', [['1, &[(1,2),(2,1),(2,3)]',3],['8, &[]',1]],
`fn solve(seed: i32, links: &[(i32,i32)]) -> usize {
    let mut stack = vec![@seed~0~seed+1~seed-1@]; // Start at the supplied node even when it has no links.
    let mut seen = std::collections::HashSet::new();
    while let Some(v) = stack.pop() {
        let fresh = seen.insert(@v~seed~v % 2~v / 2@); // Record the precise node identity.
        if @!fresh~fresh~!fresh || v != seed~!fresh || v == seed@ { continue; } // Expand a node on its first visit only.
        for &(a,b) in @links~links.get(1..).unwrap_or(&[])~&links[..links.len().min(1)]~&links[..links.len()/2]@ { // All outgoing links matter regardless of their input position.
            if @a == v~b == v~a != v~a < v@ { // An outgoing edge starts at the vertex being expanded.
                stack.push(@b~a~seed~b % 2@); // Schedule the destination for a later visit.
            }
        }
    }
    @seen.len()~seen.len()-1~links.len()~seen.len()+1@ // Count distinct vertices, including the starting vertex.
}`,['1, &[(8,9)]','1, &[(1,2)]','7, &[(7,8),(7,9),(8,10),(9,10)]']),
p('archive|Keep the first owner|Entry API|Borrowing',
  'Read comma-separated name=value assignments. Trim both fields, skip empty names and malformed assignments, and return borrowed pairs in key order. Keep the first value per exact name and preserve additional equals signs in values.',
  'Split once at the first delimiter. The map entry owns borrowed slices and or_insert preserves the first accepted binding.',
  'O(n log(k + 1)) worst-case byte comparisons plus scanning, O(k) stored pairs for k names and n bytes.',
  [['" b = 4 , a=x=y,b=9"', '[("a", "x=y"), ("b", "4")]'],['"=oops,blank"','[]']],
`fn solve(s: &str) -> Vec<(&str,&str)> {
    let mut map = std::collections::BTreeMap::new();
    for row in @s.split(',')~s.splitn(2, ',')~s.split_whitespace()~s.lines()@ { // Assignments arrive left to right, separated by commas.
        let Some((raw,body)) = @row.split_once('=')~row.rsplit_once('=')~row.split_once(':')~row.split_once(' ').or_else(|| row.split_once('='))@ else { continue; }; // Keep all later separators in the value.
        let key = @raw.trim()~raw~raw.trim_start()~raw.trim_end()@; // Strip padding from both ends of the name.
        if @key.is_empty()~!key.is_empty()~raw.is_empty()~body.is_empty()@ { continue; } // Validate after trimming, and permit empty values.
        let value = @body.trim()~body~body.trim_start()~body.trim_end()@; // The borrowed value excludes surrounding whitespace.
        map.entry(key).@or_insert(value)~and_modify(|v| *v=value).or_insert(value)~or_insert(key)~or_insert(row)@; // Only a vacant key takes the incoming value.
    }
    map.into_iter().@collect()~rev().collect()~skip(1).collect()~take(1).collect()@ // Move all borrowed pairs out in sorted key order.
}`,['"   =bad,q="','"a=1,b=2,c=3"'], [[0,1,2,4,3,5,6],[0,1,4,2,3,5,6]]),
p('borrow-word|Borrow the winning span|Lifetimes|UTF-8',
  'Return the leftmost longest contiguous run of non-whitespace Unicode scalars, measured in UTF-8 bytes. Borrow it from the input. Return the empty slice when there is no word. Compare lengths only at word boundaries.',
  'char_indices yields valid UTF-8 boundaries. A synthetic whitespace at the end flushes an unfinished final run.',
  linear,[['"a é ab"', '"é"'],['"   "','""']],
`fn solve(s: &str) -> &str {
    let mut best = @""~s~s.split_whitespace().last().unwrap_or("")~s.get(..1).unwrap_or("")@; // No word has been processed yet.
    let mut start = @0~s.len()~1~s.len()/2@; // The first run begins at byte zero.
    for (i,c) in s.char_indices().chain([(@s.len()~s.chars().count()~0~s.len()+1@,' ')]) { // End the final run at the exclusive byte boundary.
        if @c.is_whitespace()~c == ' '~c.is_ascii_whitespace()~!c.is_whitespace()@ { // Unicode whitespace, including a synthetic trailing space, terminates a run.
            let word = @s.get(start..i)~s.get(..i)~s.get(start..)~s.get(start..=i)@.unwrap_or(""); // Exclude the separator and everything before the current run.
            if @word.len() > best.len()~word.len() >= best.len()~word.len() < best.len()~word.chars().count() > best.chars().count()@ { best = word; } // Compare bytes and retain the earliest equal-width candidate.
            start = @i+c.len_utf8()~i+1~i~c.len_utf8()@; // Advance past the entire separator, even when it spans multiple bytes.
        }
    }
    best
}`,[...texts,'"é a"','"a\\u{2003}longer"','"a b"','" x"','" "'], [[1,0,2,3,4,5,6],[0,1,2,3,4,6,5],[1,0,2,3,4,6,5]]),
p('backoff|The retry clock|Retries|Overflow',
  'Return scheduled retry offsets within an inclusive budget. Start at elapsed zero, wait base seconds before the first retry, then double each delay up to cap. Produce at most limit retries. Assume 1 ≤ base ≤ cap ≤ 100 and limit ≤ 20.',
  'Track cumulative time separately from the next delay. The first out-of-budget candidate ends the schedule because delays are positive.',
  'O(limit) time and output space.', [['2, 5, 12, 6','[2, 6, 11]'],['3, 9, 3, 2','[3]']],
`fn solve(base:u32, cap:u32, budget:u32, limit:usize) -> Vec<u32> {
    let mut elapsed = @0~base~cap~1@; // Time is measured from the initial attempt.
    let mut delay = @base~cap~1~base*2@; // Charge the base delay before the first retry.
    let mut out = Vec::new();
    for _ in @0..limit~1..limit~0..limit+1~0..limit/2@ { // limit counts retries in addition to the initial attempt.
        elapsed @+= delay~= delay~+= base~+= delay*2@; // Add the current wait to the elapsed duration.
        if @elapsed > budget~elapsed >= budget~delay > budget~elapsed < budget@ { break; } // A retry exactly on the deadline still fits.
        out.push(@elapsed~delay~elapsed-delay~elapsed+delay@); // Report absolute offsets from the first attempt.
        delay = @(delay*2).min(cap)~(delay*2).max(cap)~delay*2~(delay+base).min(cap)@; // Double for the next round, respecting the cap.
    }
    out
}`,['1, 10, 100, 5','3, 4, 50, 0'], [[1,0,2,3,4,5,6],[0,1,2,3,4,6,5],[0,1,2,3,6,4,5],[1,0,2,3,4,6,5],[1,0,2,3,6,4,5]]),
p('replay|Suppress duplicate receipts|Idempotency|HashMap',
  'Classify each (key, amount) against the first amount recorded for that key. Emit N on first use, R for an identical retry, C for a conflict. A conflict never changes the stored amount.',
  'HashMap entry distinguishes the first write from all later reads. Compare the incoming payload with the first committed value.',
  'Expected O(n) time and O(n) space.', [['&[(1,5),(1,5),(1,6),(1,5)]','"NRCR"'],['&[]','""']],
`fn solve(requests:&[(i32,i32)]) -> String {
    use std::collections::hash_map::Entry;
    let mut seen = std::collections::HashMap::new();
    let mut out = String::new();
    for &(key,amount) in @requests.iter()~requests.iter().rev()~requests.iter().skip(1)~requests.iter().take(2)@ { // Decisions depend on arrival order.
        let tag = match seen.entry(@key~amount~key+amount~key%2@) { // The stable identity is the request key alone.
            Entry::Vacant(v) => {
                v.insert(@amount~key~amount+1~amount.abs()@); // Store the original signed payload.
                @'N'~'R'~'C'~if amount>0 {'R'} else {'N'}@ // The first accepted payload is new.
            }
            Entry::Occupied(v) => {
                let same = @*v.get()==amount~*v.get()==key~*v.get()<=amount~*v.get()>=amount@; // Ordering between unequal payloads carries no meaning.
                @if same {'R'} else {'C'}~if same {'C'} else {'R'}~'R'~'C'@ // A retry must exactly reproduce the first amount.
            }
        };
        @out.push(tag)~out.insert(0,tag)~out.push('N')~out.push(tag.to_ascii_lowercase())@; // Emit one classification per arrival.
    }
    out
}`,['&[(3,-2),(3,-2),(3,-9),(5,-2)]']),
p('pipe|Bounded mailbox|Channels|Backpressure',
  'Create one bounded synchronous channel with capacity from 0 through 100. Offer the values in sequence without waiting. After each offer, try one receive only for a positive input. Return drained values in order and count rejected offers. Leave any remaining queue intact until return.',
  'try_send reports a full buffer immediately. Each positive arrival drives one later nonblocking receive even if the offer itself failed. Capacity zero cannot rendezvous here.',
  'O(n + capacity) time including channel setup, and O(n + capacity) space including output.', [['&[-2,4,5], 1','([-2, 5], 1)'],['&[2], 0','([], 1)']],
`fn solve(xs:&[i32], capacity:usize) -> (Vec<i32>,usize) {
    let (tx,rx) = std::sync::mpsc::sync_channel(@capacity~capacity+1~capacity.saturating_sub(1)~1@); // Honor the supplied queue bound, including zero.
    let mut out = vec![];
    let mut rejected: usize = 0;
    for &x in @xs.iter()~xs.iter().rev()~xs.iter().skip(1)~xs.iter().take(1)@ { // Process each arrival before the next.
        let offered = tx.try_send(@x~-x~x.abs()~x.signum()@); // Move the original value into the offer.
        rejected += (@offered.is_err()~offered.is_ok()~x<0~x>0@) as usize; // Only failed offers contribute to the rejection count.
        if @x>0~x>=0~x<0~offered.is_ok()@ { // The input sign controls draining independently of admission.
            if let Ok(item) = rx.try_recv() {
                @out.push(item)~out.push(x)~out.insert(0,item)~out.push(item.signum())@; // Append the oldest available value.
            }
        }
    }
    (out, @rejected~rejected.saturating_sub(1)~xs.len()~rejected+1@) // Remaining buffered items were accepted.
}`,args),
p('guard|Observe borrow conflicts|RefCell|Interior mutability',
  'Open a shared RefCell borrow, verify that a mutable borrow is blocked, release the shared guard, then add delta under an exclusive guard. Return (was blocked, final value). Both inputs are between −100 and 100 inclusive.',
  'RefCell enforces borrowing at runtime. An explicit drop ends the shared guard before a fallible mutable borrow.',
  'O(1) time and space.', [['7, 3','(true, 10)'],['-2, 5','(true, 3)'],['-4, -1','(true, -5)'],['2, -3','(true, -1)']],
`fn solve(seed:i32, delta:i32) -> (bool,i32) {
    let cell = std::cell::RefCell::new(@seed~seed-1~seed-delta~seed.abs()@); // Begin with the exact signed seed.
    let read = @Some(cell.borrow())~None::<std::cell::Ref<i32>>~(seed>0).then(||cell.borrow())~(delta<0).then(||cell.borrow())@; // Retain the shared guard through the conflict probe.
    let blocked = @cell.try_borrow_mut().is_err()~cell.try_borrow().is_err()~cell.try_borrow_mut().is_err() && delta>0~cell.try_borrow().is_ok() && seed>0@; // A second shared read could succeed, so test exclusive access.
    @drop(read)~drop(&read)~drop(read.as_ref())~drop(read.is_some())@; // Dropping the owning Option releases its guard.
    if let Ok(mut write) = @cell.try_borrow_mut()~cell.try_borrow_mut().and_then(|_v| cell.try_borrow_mut())~std::cell::RefCell::new(delta).try_borrow_mut()~cell.try_borrow_mut().and_then(|v| if seed>0 {Ok(v)} else {cell.try_borrow_mut()})@ { // Acquire the exclusive guard on the original cell.
        *write @+= delta~-= delta~= delta~+= seed@; // Apply the signed increment exactly once.
    }
    (blocked, @*cell.borrow()~seed~delta~cell.borrow().abs()@) // Copy the current value through a fresh shared borrow.
}`),
p('partition-point|First overloaded minute|Prefix sums|Binary search',
  'Return the number of initial nonnegative charges that fit a budget, including zero charges at the boundary. At most 100 charges, each ≤ 100. Build cumulative totals before searching.',
  'Nonnegative charges produce a monotone prefix sequence. partition_point counts the entire initial run at or below budget.',
  'O(n) time and O(n) space for cumulative totals.', [['&[2,0,3,1], 2',2],['&[], 0',0]],
`fn solve(charges:&[u32], budget:u32) -> usize {
    let mut sum = @0~1~charges.len() as u32~budget@; // Start before any charge has been incurred.
    let mut totals = vec![];
    for &charge in @charges.iter()~charges.iter().rev()~charges.iter().skip(1)~charges.iter().take(1)@ { // Prefix sums follow original time order.
        sum @+= charge~+= charge+1~+= charge*2~+= charge.min(1)@; // Each update includes exactly the next cost.
        totals.push(@sum~sum-charge~sum+1~sum*2@); // Store the inclusive total after each charge.
    }
    let fits = |x:&u32| @*x <= budget~*x < budget~*x <= budget/2~*x == 0@; // All equal-budget positions remain affordable.
    let count = @totals.partition_point(fits)~totals.iter().position(fits).unwrap_or(0)~totals.iter().take(1).filter(|x| fits(x)).count()~totals.iter().filter(|x| !fits(x)).count()@; // Locate the first unaffordable prefix, or the end when all fit.
    @count~count+1~count.saturating_sub(1)~count.min(1)@ // There is no extra empty-prefix entry to subtract.
}`,withArgs(natural,[0,1,2,3,4])),
p('circular|Wraparound neighbors|Arithmetic|Slices',
  'For each position in a circular list return the sum of the preceding and following readings. A singleton counts itself twice. Each reading has magnitude ≤ 100.',
  'Add the length before subtracting one to wrap the left index safely. Reduce each neighbor index modulo the actual length.',
  output, [['&[1,2,4]','[6, 5, 3]'],['&[5]','[10]']],
`fn solve(xs:&[i32]) -> Vec<i32> {
    let n = @xs.len()~xs.len()+1~xs.len().max(3)~xs.len()+2@; // The modulus is the number of real positions.
    let mut out = vec![];
    for i in @0..xs.len()~1..xs.len()~0..xs.len().saturating_sub(1)~0..xs.len()/2@ { // Empty input performs no modulo operation.
        let left = @(i+n-1)%n~i.saturating_sub(1)%n~i%n~(i+n-2.min(n))%n@; // Moving left from zero wraps to the last position.
        let right = @(i+1)%n~i%n~(i+2)%n~(i+1).min(n-1)@; // Moving right from the last position wraps to zero.
        let a = xs.get(@left~i.saturating_sub(1)~i~0@).copied().unwrap_or(0); // Read the predecessor for the first contribution.
        let b = xs.get(@right~left~i~n-1@).copied().unwrap_or(0); // Read the successor independently even when both indices coincide.
        out.push(@a+b~a-b~a.max(b)~a+b+xs[i]@); // Both neighboring contributions count, with their signs intact.
    }
    out
}`, samples, [[0,1,3,2,4,5,6],[0,1,2,4,3,5,6],[0,1,2,3,5,4,6],[0,1,3,2,5,4,6],[0,1,3,5,2,4,6]]),
p('lowercase|Case-insensitive registry|Strings|HashMap',
  'Split whitespace-delimited words, normalize ASCII case to lowercase, and return the first repeated normalized word with its one-based occurrence position. Return None if every normalized token is distinct.',
  'Own each normalized key. Set insertion reports whether the key was new, allowing immediate return at the first duplicate.',
  'Expected O(n) time and O(n) space in input bytes.', [['"Red blue RED green"','Some(("red", 3))'],['"x y"','None']],
`fn solve(s:&str) -> Option<(String,usize)> {
    let mut seen = std::collections::HashSet::new();
    for (i,word) in @s.split_whitespace()~s.split(" ")~s.split_whitespace().rev()~s.lines()@.enumerate() { // Positions count words, regardless of separator width.
        let key = @word.to_ascii_lowercase()~word.to_lowercase()~word.to_string()~word.to_ascii_uppercase()@; // Only ASCII letters participate in folding.
        let fresh = seen.insert(@key.clone()~word.to_string()~key.len().to_string()~key.chars().take(1).collect::<String>()@); // Retain a copy of the entire normalized key for future membership checks.
        if @!fresh~fresh~i>0~!fresh && i>2@ { // Return exactly when insertion reports an existing key.
            let number = @i+1~i~seen.len()~i+2@; // Report a one-based arrival position, including repeats.
            return Some((@key~word.to_string()~key.to_ascii_uppercase()~s.to_string()@,number)); // Return the owned normalized duplicate.
        }
    }
    @None~Some((String::new(),0))~(!seen.is_empty()).then(||(String::new(),seen.len()))~Some((s.to_owned(),1))@ // Exhaustion without a repeat has no winner.
}`,[...texts,'"É é"','"aa ab AA"','"a a"'], [[0,1,2,4,3,5,6],[0,4,1,2,3,5,6],[0,1,4,2,3,5,6]]),
p('timeline|Union of permissions|Bit masks|Expiration',
  'Each grant is (start, duration, permission bits). At time now combine active masks by bitwise union. A grant is active from start inclusive to start + duration exclusive. Start times, durations and now range from 0 through 100. Return only the low four bits.',
  'Compute the exclusive expiration, skip inactive windows, then accumulate flags with bitwise OR. Mask once at the end.',
  linear,[['&[(0,4,3),(2,3,21)], 2',7],['&[(3,0,1)], 3',0]],
`fn solve(grants:&[(u16,u16,u16)], now:u16) -> u16 {
    let mut mask = @0~1~15~now@; // With no active grants the user has no permissions.
    for &(start,duration,bits) in @grants.iter()~grants.iter().skip(1)~grants.iter().take(1)~grants.iter().step_by(2)@ { // Every grant may contribute a different permission.
        let end = @start+duration~duration~start+duration+1~now+duration@; // Durations are relative to their own start time.
        if @now < start~now <= start~now > start~start == 0@ { continue; } // The opening instant is included.
        if @now >= end~now > end~now <= end~now == end@ { continue; } // Zero duration and expired grants contribute nothing.
        mask @|= bits~^= bits~&= bits~= bits@; // Overlapping permissions stay granted when a second source agrees.
    }
    @mask & 15~mask & 7~mask % 15~mask | 15@ // Keep bits zero through three.
}`,['&[(2,3,4)], 4','&[(1,2,15)], 1','&[(1,1,8)], 1','&[(1,1,8)], 4','&[(4,4,2)], 3','&[(1,2,5)], 2'], [[0,1,2,4,3,5,6],[0,1,3,2,4,5,6]]),
];
