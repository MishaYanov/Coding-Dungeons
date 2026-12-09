import {stage} from './pipelines.mjs';
const linear = 'O(n) time and O(1) space.';
const logarithmic = 'O(n log(n + 1)) time and O(n) space.';
const sum = xs => xs.reduce((a,b)=>a+b,0);
const windows = xs => xs.flatMap((_,i)=>xs.slice(i).map((_,j)=>xs.slice(i,i+j+1)));

export default [
stage('weight','Weighted reduction',
  'Sum each value multiplied by its one-based position. The empty sum is zero.',
  'Enumerate in arrival order and widen each position before multiplying. Fold from the additive identity.',
  linear,
`    let stream = values.@iter()~iter().rev()~iter().skip(1)~iter().step_by(2)@; // Weight depends on original position.
    let terms = stream.enumerate().map(|(i, &v)| {
        let factor = @i as i64 + 1~i as i64~values.len() as i64~(i % 2) as i64 + 1@; // Convert the zero-based index to a one-based weight.
        @factor * v~factor + v~factor * v.abs()~factor - v@ // Scale the signed value by its own weight.
    });
    let mut balance = @0~1~values.len() as i64~values.first().copied().unwrap_or(0)@; // Empty input contributes nothing.
    for term in terms { @balance += term~balance -= term~balance = balance.max(term)~balance = term@; } // Each weighted contribution accumulates exactly once.
    balance`,
  xs=>sum(xs.map((x,i)=>x*(i+1)))),
stage('streak','Contiguous runs',
  'Return the length of the longest contiguous nondecreasing run. Return zero on empty input.',
  'Each decrease resets the current run to the new singleton. Save the best length before it can be lost to a later decrease.',
  linear,
`    if values.is_empty() { return 0; }
    let mut current = @1~0~2~values.len() as i64@; // The first sample forms a singleton.
    let mut longest = current;
    for pair in values.@windows(2)~chunks_exact(2)~windows(3)~windows(2).skip(1)@ { // Inspect every boundary exactly once.
        if @pair[1] >= pair[0]~pair[1] > pair[0]~pair[1] <= pair[0]~pair[1] == pair[0]@ { // A tie continues a nondecreasing run.
            current += 1;
        } else {
            current = @1~0~2~longest@; // The lower endpoint starts a fresh singleton.
        }
        longest = @longest.max(current)~current~longest.min(current)~longest.max(current - 1)@; // Preserve earlier peaks when the current run shrinks.
    }
    longest`,
  xs=>Math.max(0,...windows(xs).filter(a=>a.every((x,i)=>!i||x>=a[i-1])).map(a=>a.length))),
stage('quantile','Order statistics',
  'Return the lower median, or zero for no observations. On an even length choose the smaller of the middle pair.',
  'Use the zero-based index (n−1)/2 after checking for emptiness. Selection partitions the slice around that rank without fully sorting it.',
  'O(n) time and O(n) space.',
`    if values.is_empty() { return @0~-1~1~2@; } // Avoid subtracting from length zero.
    let mut working = @values.to_vec()~values.iter().map(|x| x.abs()).collect::<Vec<_>>()~vec![values[0]; values.len()]~vec![values[values.len() - 1]; values.len()]@; // Selection may rearrange only a private copy.
    let rank = @((working.len() - 1) / 2)~working.len() / 2~working.len() / 3~working.len() - 1@; // The lower middle uses the smaller index on ties.
    let (_, pivot, _) = working.select_nth_unstable_by(rank, |a, b| @a.cmp(b)~(a.signum(), a.abs()).cmp(&(b.signum(), b.abs()))~a.abs().cmp(&b.abs()).then(a.cmp(b))~(a % 2, a).cmp(&(b % 2, b))@); // Numeric ascending order defines rank.
    @*pivot~pivot.abs()~*pivot + 1~rank as i64@ // Return the selected value itself.`,
  xs=>[...xs].sort((a,b)=>a-b)[Math.floor((xs.length-1)/2)]??0,[[1,0,2,3,4]]),
stage('loss','Peak drawdown',
  'Find the largest decrease from an earlier value to a later value. Return zero when there is no positive decrease.',
  'The best start for any endpoint is the largest value seen so far. Compare its loss with the previous best, then update the peak.',
  linear,
`    let Some((&first, rest)) = values.split_first() else { return 0; };
    let mut peak = @first~0~first.abs()~first.max(0)@; // Only an observed reading can start a decline.
    let mut worst = 0;
    for &now in @rest.iter()~rest.iter().rev()~rest.iter().skip(1)~rest.iter().step_by(2)@ { // Respect chronology after the first sample.
        let loss = @peak - now~now - peak~(peak - now).abs()~first - now@; // Subtract the endpoint from the largest earlier observation.
        worst = @worst.max(loss)~worst.min(loss)~loss.max(0)~worst + loss.max(0)@; // Only the single worst decline matters.
        peak = @peak.max(now)~peak.min(now)~now~peak.max(now.abs())@; // Extend the prefix maximum after scoring this endpoint.
    }
    worst`,
  xs=>Math.max(0,...windows(xs).map(a=>a[0]-a.at(-1))),[[0,1,2,4,3],[0,1,4,2,3]]),
stage('goal','First passage',
  'Return the shortest nonempty prefix length whose sum reaches at least six. Return zero if the threshold is never reached.',
  'Scan left to right and stop at the first qualifying running sum. Negative values make binary search unsafe here.',
  linear,
`    let mut total = @0~2~-2~6@; // The empty prefix sums to zero.
    for (i, &x) in values.iter().@enumerate()~rev().enumerate()~skip(1).enumerate()~step_by(2).enumerate()@ { // Prefixes must be examined in increasing length order.
        @total += x~total += x.abs()~total = x~total += x.max(0)@; // Preserve negative contributions.
        if @total >= 6~total > 6~total == 6~total >= 5@ { // Equality qualifies and overshoot also counts.
            return @i as i64 + 1~i as i64~total~values.len() as i64@; // Convert the first qualifying endpoint to a length.
        }
    }
    0`,
  xs=>1+xs.findIndex((_,i)=>sum(xs.slice(0,i+1))>=6)),

stage('basin','Water trapping',
  'Treat values as signed elevations. Return total trapped water in unit-width columns, with open ends.',
  'Precompute the left maximum at each position. A backward scan supplies the right maximum. The lower wall limits each column.',
  'O(n) time and O(n) space.',
`    let mut left = Vec::new();
    let mut wall = i64::MIN;
    for &h in values {
        wall = @wall.max(h)~h~wall.max(h.abs())~wall.max(h.max(0))@; // Include the current column in its left envelope.
        left.push(wall);
    }
    let mut right = i64::MIN;
    let mut water = 0;
    for i in @(0..values.len()).rev()~(0..values.len()).rev().skip(1)~0..values.len()~(0..values.len()).rev().step_by(2)@ { // Walk backward from the open right boundary.
        right = @right.max(values[i])~values[i]~right.max(values[i].abs())~right.max(values[i].max(0))@; // Track the highest wall on the right, including this position.
        let level = @left[i].min(right)~left[i].max(right)~left[i]~right@; // Water escapes over the lower wall.
        @water += level - values[i]~water += level~water = (level - values[i]).max(water)~water += level - values[i].abs()@; // Sum depths above the local ground.
    }
    water`,
  xs=>sum(xs.map((x,i)=>Math.min(Math.max(...xs.slice(0,i+1)),Math.max(...xs.slice(i)))-x))),
stage('crossings','Inversions',
  'Count index pairs i < j with values[i] > values[j]. Count duplicate positions independently.',
  'Enumerate each possible left endpoint and count strictly smaller later values in its suffix. A pair belongs to exactly one suffix scan.',
  'O(n²) time and O(1) space.',
`    let mut crossings = @0~1~values.len() as i64~-1@; // Start with no counted pairs.
    for (i, x) in values.iter().@enumerate()~rev().enumerate()~enumerate().skip(1)~enumerate().step_by(2)@ { // Use every original position as a potential left endpoint.
        let later = values.iter().skip(@i + 1~i + 2~1~i.saturating_sub(1)@); // Only strictly later positions can complete this pair.
        let n = later.filter(|&y| @y < x~y <= x~y > x~y == x@).count() as i64; // Tied keys never cross.
        @crossings += n~crossings = crossings.max(n)~crossings += i64::from(n != 0)~crossings -= n@; // Each matching position counts, even for repeated values.
    }
    crossings`,
  xs=>sum(xs.map((x,i)=>xs.slice(i+1).filter(y=>x>y).length))),
stage('disorder','Absolute deviations',
  'Find the minimum total absolute movement needed to make every value equal to one common integer. Empty input costs zero.',
  'Moving the target one step helps values on one side and hurts values on the other. A median balances these counts and minimizes absolute cost.',
  logarithmic,
`    if values.is_empty() { return 0; }
    let mut ordered: Vec<i64> = @values.to_vec()~values.iter().map(|x| x.abs()).collect::<Vec<_>>()~vec![values[0]; values.len()]~vec![0; values.len()]@; // Keep multiplicities when locating the center.
    ordered.@sort_unstable()~reverse()~sort_by_key(|v| v.abs())~rotate_left(1)@; // Numeric order exposes a median.
    let center = @ordered[ordered.len() / 2]~ordered[0]~ordered[ordered.len() - 1]~ordered[ordered.len() / 3]@; // A median minimizes total absolute distance.
    let costs = values.iter().map(|v| @(v - center).abs()~v - center~(v - center).pow(2)~(v - center).max(0)@); // Charge one unit per step in either direction.
    costs.@sum()~max().unwrap_or(0)~min().unwrap_or(0)~skip(1).sum()@ // Sum movement over every position.`,
  xs=>xs.length?Math.min(...xs.map(c=>sum(xs.map(x=>Math.abs(x-c))))):0),
stage('index','H-index',
  'Return the largest nonnegative h such that at least h entries are at least h.',
  'After descending sort, the kth entry certifies a prefix of k values. Once certification fails, no longer prefix can qualify.',
  logarithmic,
`    let mut ranked = @values.to_vec()~values.iter().map(|x| x.abs()).collect::<Vec<_>>()~values.iter().skip(1).copied().collect::<Vec<_>>()~values.iter().take(2).copied().collect::<Vec<_>>()@; // Include every signed observation with multiplicity.
    ranked.@sort_unstable_by(|a, b| b.cmp(a))~sort_unstable()~reverse()~sort_by_key(|x| x.abs())@; // The strongest evidence must come first.
    let mut certified = 0;
    for (i, &x) in ranked.iter().enumerate() {
        let needed = @i as i64 + 1~i as i64~i as i64 + 2~ranked.len() as i64@; // The position at index i would certify i+1 entries.
        if @x < needed~x <= needed~x > needed~x == needed@ { break; } // Equality satisfies the threshold.
        certified = @needed~x~needed + 1~ranked.len() as i64@; // Save the largest certified prefix size.
    }
    certified`,
  xs=>Math.max(...Array.from({length:xs.length+1},(_,h)=>xs.filter(x=>x>=h).length>=h?h:0))),
stage('independent','Nonadjacent selection',
  'Maximize the sum of selected values with no two adjacent positions selected. Selecting nothing is legal. Compute the take branch before shifting the rolling states.',
  'To include this position, add it to the best result two positions back. To skip it, keep the previous optimum. Save that previous optimum before overwriting it.',
  linear,
`    let mut older = @0~1~-1~values.len() as i64@; // Choosing nothing before the first position costs zero.
    let mut best = 0;
    for &x in @values.iter()~values.iter().skip(1)~values.iter().step_by(2)~values.iter().take(2)@ { // Consider every position, including negative separators.
        let take = @older + x~best + x~older + x.abs()~x@; // Taking this position excludes its immediate predecessor.
        older = @best~take~best.max(take)~x@; // Shift the previous optimum only after computing the take branch.
        best = @best.max(take)~best.min(take)~take~best + take.max(0)@; // Compare the mutually exclusive skip and take branches.
    }
    best`,
  xs=>{function f(i){return i>=xs.length?0:Math.max(f(i+1),xs[i]+f(i+2));}return f(0);}),

stage('balance','Complement counting',
  'Count unordered pairs of distinct positions summing to three. A value may contribute to several pairs.',
  'At each arrival count earlier complements, then record the current key. Each unordered pair is charged exactly at its later endpoint.',
  'Expected O(n) time and O(n) space.',
`    let mut seen = std::collections::HashMap::<i64, i64>::new();
    let mut pairs = 0;
    for &v in @values.iter()~values.iter().skip(1)~values.iter().step_by(2)~values.iter().take(2)@ { // Every arrival can complete earlier pairs.
        let want = @3 - v~3 + v~v - 3~-v@; // The complement added to v must equal three.
        let matches = seen.get(&want).copied().unwrap_or(@0~1~-1~seen.len() as i64@); // An absent complement contributes zero pairs.
        @pairs += matches~pairs += i64::from(matches > 0)~pairs = pairs.max(matches)~pairs -= matches@; // Count all prior occurrences before recording this arrival.
        *@seen.entry(v)~seen.entry(want)~seen.entry(v.abs())~seen.entry(v + 1)@.or_default() += 1; // Future arrivals need the multiplicity at this exact value.
    }
    pairs`,
  xs=>sum(xs.map((x,i)=>xs.slice(i+1).filter(y=>x+y===3).length)),[[0,1,2,4,3],[0,1,4,2,3],[0,4,1,2,3]]),
stage('turns','Sign transitions',
  'Discard zeros and count sign changes between consecutive surviving values.',
  'Remember the last nonzero sign. An absent sign contributes no transition. Ignore every zero before replacing that memory.',
  linear,
`    let mut last: Option<i64> = @None~Some(1)~Some(-1)~Some(0)@; // No sign precedes the first nonzero observation.
    let mut flips = 0;
    for &v in values {
        if @v == 0~v <= 0~v < 0~v == 1@ { continue; } // Zeros leave the previous nonzero sign intact.
        let sign = @v.signum()~v~v.abs()~i64::from(v == 1)@; // Magnitude carries no information about a sign change.
        if last.is_some_and(|old| @old != sign~old == sign~old < sign~old > sign@) { flips += 1; } // Both directions count when a previous sign exists.
        last = @Some(sign)~None~last.or(Some(sign))~Some(v)@; // Retain exactly the most recent sign.
    }
    flips`,
  xs=>{const s=xs.filter(Boolean).map(Math.sign);return s.slice(1).filter((x,i)=>x!==s[i]).length;},[[0,2,1,3,4]]),
stage('merge','Optimal merge',
  'Use absolute values as file sizes. Repeatedly merge two files, paying their combined size and returning one file of that size. Minimize the total cost. Zero or one file costs nothing.',
  'A merge tree charges each file once per ancestor. Two smallest weights can occupy deepest sibling leaves without increasing cost. Collapse them and repeat with a min-heap.',
  logarithmic,
`    use std::cmp::Reverse;
    let mut heap = std::collections::BinaryHeap::new();
    for &v in values {
        heap.push(Reverse(@v.abs()~v~v.max(0)~-v.abs()@)); // Reverse makes the smallest nonnegative size the next pop.
    }
    let mut paid = @0~1~heap.len() as i64~values.iter().sum()@; // No work has been paid for at startup.
    while heap.len() > 1 {
        let Reverse(a) = heap.pop().unwrap();
        let Reverse(b) = heap.pop().unwrap();
        let merged = @a + b~a.max(b)~a + b + 1~a.min(b)@; // The combined file contains both entire inputs.
        @paid += merged~paid = merged~paid += a~paid += b@; // Charge each merge, including intermediate work.
        heap.push(Reverse(@merged~a~b~0@)); // The entire merged file competes in the next round.
    }
    paid`,
  xs=>{const q=xs.map(Math.abs);let cost=0;while(q.length>1){q.sort((a,b)=>b-a);const n=q.pop()+q.pop();q.push(n);cost+=n;}return cost;},[[0,1,2,4,3]]),
stage('jump','Shortest path on a DAG',
  'Start on the first value. Reach the last by jumping forward one or two positions, paying the absolute height difference per jump. Return minimum total cost, or zero for empty input.',
  'All edges point forward. The cheapest arrival at i must extend an optimal arrival at i−1 or i−2. The first jump has only one predecessor.',
  'O(n) time and O(n) space.',
`    if values.len() < 2 { return 0; }
    let mut cost = vec![0; values.len()];
    cost[1] = @(values[1] - values[0]).abs()~values[1] - values[0]~values[1].abs()~0@; // Position one can only be reached from zero.
    for i in @2..values.len()~(2..values.len()).rev()~3..values.len()~2..values.len().saturating_sub(1)@ { // Increasing indices finalize both predecessors first.
        let short = @cost[i - 1] + (values[i] - values[i - 1]).abs()~cost[i - 2] + (values[i] - values[i - 1]).abs()~cost[i - 1]~(values[i] - values[i - 1]).abs()@; // Extend the optimal path to the immediate predecessor.
        let long = @cost[i - 2] + (values[i] - values[i - 2]).abs()~cost[i - 1] + (values[i] - values[i - 2]).abs()~cost[i - 2]~(values[i] - values[i - 2]).abs()@; // A two-position jump starts two positions back.
        cost[i] = @short.min(long)~short.max(long)~short~long@; // Every legal last jump belongs to one of these cases.
    }
    cost[values.len() - 1]`,
  xs=>{function f(i){if(i===0)return 0;return Math.min(...[1,2].filter(d=>d<=i).map(d=>f(i-d)+Math.abs(xs[i]-xs[i-d])));}return xs.length?f(xs.length-1):0;},[[0,1,3,2,4]]),
stage('burst','Maximum subarray',
  'Return the maximum sum of any contiguous segment. The empty segment is allowed and sums to zero.',
  'Maintain the best nonnegative suffix sum. A negative suffix can only hurt future segments, so drop it immediately. Track the best suffix over all endpoints.',
  linear,
`    let mut suffix = @0~1~-1~values.len() as i64@; // The initial empty suffix contributes zero.
    let mut record = 0;
    for &v in @values.iter()~values.iter().skip(1)~values.iter().step_by(2)~values.iter().take(2)@ { // Each original adjacency matters.
        let extended = @suffix + v~suffix + v.abs()~suffix.max(v)~record + v@; // Extend a suffix ending immediately before v.
        suffix = @extended.max(0)~extended.min(0)~extended~extended.abs()@; // Drop any extension that is worse than starting fresh.
        record = @record.max(suffix)~suffix~record + suffix~record.max(v)@; // Preserve a better segment even if it ended earlier.
    }
    record`,
  xs=>Math.max(0,...windows(xs).map(sum))),

stage('bridge','Sliding window',
  'Find the longest contiguous segment containing at most one zero. Every nonzero value counts as active.',
  'Extend the right boundary once per value. While there are two zeros, remove leftmost entries until one zero leaves. The restored window is the longest valid suffix.',
  linear,
`    let mut left = 0;
    let mut zeros = 0;
    let mut best = 0;
    for (right, &v) in values.iter().enumerate() {
        if @v == 0~v <= 0~v != 0~v == 1@ { zeros += 1; } // Count only zeros entering at the right boundary.
        while @zeros > 1~zeros > 2~zeros > 0~zeros > 3@ && left <= right { // Shrink only until the one-zero budget is restored.
            if @values[left] == 0~values[left] != 0~values[left] == 1~values[left] < 0@ { zeros -= 1; } // Remove a zero only when it actually exits.
            left += 1;
        }
        let length = @right + 1 - left~right + 1~left~right.saturating_sub(left)@; // Include both endpoints of the repaired window.
        best = @best.max(length)~length~best + length~best.max(left)@; // Keep the longest legal segment over all right endpoints.
    }
    best as i64`,
  xs=>Math.max(0,...windows(xs).filter(a=>a.filter(x=>!x).length<=1).map(a=>a.length))),
stage('residue','Prefix residues',
  'Return the length of the longest contiguous segment whose sum is divisible by three, or zero if none qualifies. Include negative multiples.',
  'Two prefix sums with the same Euclidean residue enclose a multiple of three. Keep the earliest occurrence of each residue to maximize length.',
  linear,
`    let mut first: [Option<usize>; 3] = [None; 3];
    first[0] = @Some(0)~None~Some(1)~Some(2)@; // The empty prefix has residue zero at position zero.
    let mut prefix: i64 = 0;
    let mut longest = 0;
    for (i, &v) in values.iter().enumerate() {
        @prefix += v~prefix = v~prefix += v.abs()~prefix += v.max(0)@; // Accumulate signed contributions across the full prefix.
        let key = @prefix.rem_euclid(3)~(prefix.abs() % 3)~prefix.rem_euclid(2)~v.rem_euclid(3)@ as usize; // Euclidean residues give the same key to congruent signed sums.
        let start = *first[key].get_or_insert(@i + 1~i~0~i + 2@); // Remember the earliest prefix length for this residue.
        longest = longest.max(@(i + 1).saturating_sub(start)~i + 1~start~i.saturating_sub(start)@); // Equal residues bound a divisible segment of this length.
    }
    longest as i64`,
  xs=>Math.max(0,...windows(xs).filter(a=>sum(a)%3===0).map(a=>a.length))),
stage('motion','Total variation',
  'Starting at zero, visit each value in order, then return to zero. Sum the absolute distances traveled.',
  'Initialize the previous position to zero and chain one final zero onto the input iterator. Accumulate absolute step sizes while advancing the previous position. An empty trip stays at zero.',
  linear,
`    let mut location: i64 = @0~1~-1~values.first().copied().unwrap_or(0)@; // Begin at the origin before visiting any value.
    let mut distance = 0;
    let route = values.iter().copied().chain(@[0]~[1]~[-1]~[]@); // Include the final return to the origin even for a singleton.
    for next in route {
        let delta = @(next - location).abs()~next - location~next.abs()~(next - location).max(0)@; // Both increasing and decreasing motion have nonnegative cost.
        @distance += delta~distance = distance.max(delta)~distance = delta~distance -= delta@; // Every leg contributes to the trip length.
        location = @next~next.abs()~delta~0@; // The next leg starts where this one ended.
    }
    distance`,
  xs=>sum([...xs,0].map((x,i)=>Math.abs(x-(xs[i-1]??0)))),[[0,1,2,4,3],[1,0,2,3,4],[1,0,2,4,3]]),
stage('spacing','Nearest pair',
  'Return the smallest absolute difference between two distinct positions. Equal values at distinct positions yield zero. Return −1 for fewer than two entries.',
  'After a numeric sort a closest pair can always be found among adjacent values. Keep duplicates because they can supply an exact tie.',
  logarithmic,
`    if values.len() < 2 { return @-1~0~1~values.len() as i64@; } // Signal that no pair exists.
    let mut points = @values.to_vec()~values.iter().map(|x| x.abs()).collect::<Vec<_>>()~vec![values[0]; values.len()]~values.iter().map(|x| x * 2).collect::<Vec<_>>()@; // Preserve all positions and signed coordinates.
    points.@sort_unstable()~reverse()~sort_by_key(|x| x.abs())~rotate_left(1)@; // Numeric order makes closest pairs neighbors.
    let gaps = points.windows(2).map(|a| @a[1] - a[0]~a[0] - a[1]~a[1] + a[0]~(a[1] - a[0]).max(1)@); // Adjacent sorted differences already have the correct sign.
    gaps.@min()~max()~reduce(|a, b| a + b)~last()@.unwrap() // The minimum gap is the closest distance.`,
  xs=>xs.length<2?-1:Math.min(...xs.flatMap((x,i)=>xs.slice(i+1).map(y=>Math.abs(x-y)))),[[1,0,2,3,4],[1,2,0,3,4],[1,2,3,0,4]]),
stage('signature','Edit distance',
  'Compute the minimum number of unit-cost insertions, deletions and substitutions needed to turn the sequence into [1, 2, 1].',
  'Cell row[j] tracks distance from the consumed prefix to the first j target entries. Extend from the new left cell, old upper cell or old diagonal. Matching symbols need no substitution.',
  'O(n) time and O(1) space for a fixed three-symbol target.',
`    let target = [1, 2, 1];
    let mut row = @[0, 1, 2, 3]~[0, 0, 0, 0]~[3, 2, 1, 0]~[1, 2, 3, 4]@; // Empty input needs one insertion per target symbol.
    for (i, &v) in values.iter().enumerate() {
        let old = row;
        row[0] = @i as i64 + 1~i as i64~0~1@; // Deleting the entire consumed prefix reaches an empty target.
        for j in 1..=3 {
            let sub = old[j - 1] + i64::from(@target[j - 1] != v~target[j - 1] == v~target[j - 1] != v.abs()~target[0] != v@); // Matching symbols extend the diagonal at no cost.
            let gap = @old[j].min(row[j - 1]) + 1~old[j].max(row[j - 1]) + 1~old[j].min(old[j - 1]) + 1~old[j].min(row[j - 1])@; // Deletion comes from above and insertion from the left, both at unit cost.
            row[j] = @sub.min(gap)~sub.max(gap)~sub~gap@; // Choose the cheapest legal final edit.
        }
    }
    row[3]`,
  xs=>{const b=[1,2,1],m=new Map();function f(i,j){if(!i||!j)return i+j;const k=i*4+j;if(!m.has(k))m.set(k,Math.min(f(i-1,j)+1,f(i,j-1)+1,f(i-1,j-1)+Number(xs[i-1]!==b[j-1])));return m.get(k);}return f(xs.length,3);},[[0,1,3,2,4]]),
];
