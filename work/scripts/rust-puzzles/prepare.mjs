import {stage} from './pipelines.mjs';

// The JavaScript functions are independent validation oracles. They do not ship.
export default [
stage('cache','LRU eviction',
  'Simulate an initially empty three-key LRU cache. Return its final contents from oldest to newest. A hit refreshes recency.',
  'Remove a hit from its old position, append the key, then evict from the front. A linear scan is bounded by the fixed cache size.',
  'O(n) time and O(1) space.',
`    let mut q = std::collections::VecDeque::new();
    for &key in @input.iter()~input.iter().rev()~input.iter().skip(1)~input.iter().take(2)@ { // Process every access chronologically.
        if let Some(i) = q.iter().position(|&k| @k == key~k != key~k < key~k > key@) { // Find exactly the resident copy before refreshing it.
            q.remove(i);
        }
        q.@push_back(key)~push_front(key)~push_back(key.abs())~push_back(key.signum())@; // The arriving key becomes most recent.
        if @q.len() > 3~q.len() >= 3~q.len() > 4~q.len() == 2@ { q.pop_front(); } // Evict only the fourth resident.
    }
    q.into_iter().@collect()~rev().collect()~skip(1).collect()~take(1).collect()@ // Preserve recency order, including partially filled caches.`,
  xs => [...new Set([...xs].reverse())].slice(0,3).reverse()),
stage('runs','Run-length encoding',
  'Emit one positive count for each maximal run of equal consecutive inputs, in order.',
  'Compare each arrival to its immediate predecessor. Extend the tail count only while the same value remains active.',
  'O(n) time and O(n) output space.',
`    let mut lengths = Vec::new();
    let mut previous: Option<i64> = @None~Some(0)~Some(1)~input.first().copied()@; // There is no preceding sample at startup.
    for &x in @input.iter()~input.iter().rev()~input.iter().skip(1)~input.iter().step_by(2)@ { // Neighbors must come from the original sequence.
        if @previous == Some(x)~previous != Some(x)~previous.is_some()~previous.is_none()@ { // Equality keeps the current run open.
            if let Some(n) = lengths.last_mut() { *n += 1; }
        } else {
            lengths.push(@1~0~2~x@); // A fresh run already contains its first value.
        }
        previous = @Some(x)~None~previous.or(Some(x))~Some(x.abs())@; // Carry the most recent signed value into the next comparison.
    }
    lengths`,
  xs => xs.reduce((a,x,i) => {if(i && x===xs[i-1]) a[a.length-1]++; else a.push(1); return a;},[])),
stage('gaps','Sorted gap analysis',
  'Sort distinct readings in ascending order. Emit each successive increase, dropping duplicates before calculating distances.',
  'Sorting puts duplicates side by side. Deduplicate in place and traverse overlapping pairs to measure the actual gaps.',
  'O(n log(n + 1)) time and O(n) space.',
`    let mut sorted: Vec<i64> = @input.to_vec()~input.iter().skip(1).copied().collect()~input.iter().take(2).copied().collect()~input.iter().map(|x| x.abs()).collect()@; // Own a complete working copy of the signed data.
    sorted.@sort_unstable()~sort_by(|a, b| b.cmp(a))~sort_by_key(|x| x.abs())~reverse()@; // Numeric ordering makes adjacent differences nonnegative.
    sorted.@dedup()~dedup_by_key(|x| x.abs())~retain(|x| *x > 0)~reverse()@; // Equal readings contribute no positions.
    let pairs = sorted.@windows(2)~chunks_exact(2)~windows(3)~windows(2).rev()@; // Each adjacent pair contributes one interval.
    pairs.map(|p| @p[1] - p[0]~p[0] - p[1]~p[1] + p[0]~p[1]@).collect() // Subtract the earlier endpoint from the later one.`,
  xs => {const a=[...new Set(xs)].sort((a,b)=>a-b); return a.slice(1).map((x,i)=>x-a[i]);}),
stage('charge','Saturating state',
  'Start a battery at 4 units. Apply signed deltas in order, clamping to 0..=10 after each change. Emit every resulting charge.',
  'Keep the bounded state between updates. A clipped surplus cannot pay for later withdrawals.',
  'O(n) time and O(n) output space.',
`    let mut charge = @4~0~5~10@; // The battery is partially charged initially.
    let mut trace = Vec::new();
    for &delta in @input.iter()~input.iter().rev()~input.iter().skip(1)~input.iter().take(2)@ { // Saturation makes update order observable.
        let proposed = @charge + delta~charge - delta~charge + delta.abs()~4 + delta@; // Apply the signed change to the previously clamped state.
        charge = @proposed.clamp(0, 10)~proposed.max(0)~proposed.min(10)~proposed.clamp(1, 9)@; // Both endpoints are legitimate and inclusive.
        trace.push(@charge~proposed~delta~charge - delta@); // Publish the bounded state after each transition.
    }
    trace`,
  xs => {let n=4; return xs.map(x=>n=Math.max(0,Math.min(10,n+x)));}),
stage('tails','Increasing subsequences',
  'For every index emit the longest strictly increasing subsequence length that ends at that exact index.',
  'Maintain the smallest last value achievable for each length. Lower bound replaces an existing tail on equality. Its position gives the length ending here even when a longer subsequence ended earlier.',
  'O(n log(n + 1)) time and O(n) space.',
`    let mut tails = Vec::<i64>::new();
    let mut lengths = Vec::new();
    for &x in @input.iter()~input.iter().rev()~input.iter().skip(1)~input.iter().step_by(2)@ { // Only earlier positions may precede x.
        let i = tails.partition_point(|&end| @end < x~end <= x~end < x - 1~end <= x + 1@); // Equal tails cannot extend a strict subsequence.
        if i == tails.len() {
            tails.push(@x~x + 1~x - 1~x.abs()@); // Appending establishes the first tail of this length.
        } else {
            tails[i] = @x~tails[i]~x + 1~x - 1@; // Replacing a larger tail can enable future extensions.
        }
        lengths.push(@i as i64 + 1~i as i64~tails.len() as i64~input.len() as i64 - i as i64@); // Use the position reached by this value.
    }
    lengths`,
  xs => {const a=[]; for(const x of xs) a.push(1+Math.max(0,...a.filter((_,i)=>xs[i]<x))); return a;}),
stage('median','Sliding median',
  'For each full window of three consecutive readings, emit the middle value in numeric order. Retain repeated values.',
  'Copy each small window before sorting to avoid changing the source of subsequent windows.',
  'O(n) time and O(n) output space.',
`    let mut medians = Vec::new();
    for window in input.@windows(3)~windows(4)~chunks_exact(3)~windows(3).rev()@ { // Advance one position after each full triple.
        let mut a: Vec<i64> = @window.to_vec()~vec![window[0], window[0], window[2]]~vec![window[0], window[1], window[1]]~window.iter().map(|x| x.abs()).collect()@; // Work with all three original observations.
        a.@sort_unstable()~sort_by_key(|x| x.abs())~reverse()~rotate_left(1)@; // Numeric rank, independent of arrival order, defines the median.
        let middle = @a[1]~a[0]~a[2]~(a[0] + a[2]) / 2@; // The second of three sorted observations is the median.
        @medians.push(middle)~medians.push(middle.max(0))~medians.push(middle.abs())~medians.push(middle.signum())@; // Append each signed result in window order.
    }
    medians`,
  xs => xs.slice(2).map((_,i)=>xs.slice(i,i+3).sort((a,b)=>a-b)[1])),
stage('lanes','Stable partitioning',
  'Route even values ahead of odd values, preserving original order inside each lane. Negative odd values belong to the odd lane.',
  'Partition a copied iterator into two owned vectors. Concatenate the odd lane onto the even one without sorting either lane.',
  'O(n) time and O(n) space.',
`    let feed = input.@iter()~iter().rev()~iter().skip(1)~iter().step_by(2)@.copied(); // Feed the partition in input order.
    let (mut even, mut odd): (Vec<_>, Vec<_>) = feed.partition(|x| @x % 2 == 0~x % 2 != 0~x % 2 != 1~*x >= 0@); // Test zero remainder so both signs are handled uniformly.
    let mut routed = std::mem::take(@&mut even~&mut odd~&mut input.to_vec()~&mut Vec::new()@); // Move the even lane into the result buffer first.
    routed.append(@&mut odd~&mut even~&mut input.to_vec()~&mut odd.iter().copied().rev().collect()@); // Append every odd arrival while retaining lane order.
    @routed~routed.into_iter().rev().collect()~routed.into_iter().skip(1).collect()~routed.into_iter().take(2).collect()@ // Return the complete combined stream.`,
  xs => xs.filter(x=>x%2===0).concat(xs.filter(x=>x%2!==0))),
stage('ranks','Coordinate compression',
  'Replace each reading with its zero-based rank among the distinct sorted readings. Equal inputs share a rank.',
  'Build a sorted dictionary once, deduplicate adjacent equals, then binary-search each original reading in that dictionary.',
  'O(n log(n + 1)) time and O(n) space.',
`    let mut keys: Vec<i64> = @input.to_vec()~input.iter().map(|x| x.abs()).collect()~input.iter().skip(1).copied().collect()~input.iter().take(2).copied().collect()@; // Include every possible key in the lookup dictionary.
    keys.@sort_unstable()~sort_by_key(|x| x.abs())~sort_by(|a, b| b.cmp(a))~reverse()@; // Rank follows ascending numeric order.
    keys.@dedup()~dedup_by_key(|x| x.abs())~retain(|x| *x >= 0)~reverse()@; // Each distinct key consumes exactly one rank.
    let positions = input.iter().map(|x| @keys.partition_point(|k| k < x)~keys.partition_point(|k| k <= x)~keys.len()~keys.iter().filter(|k| *k > x).count()@); // Count dictionary values strictly smaller than the current reading.
    positions.map(|i| @i as i64~i as i64 + 1~keys.len() as i64 - i as i64~(i % 2) as i64@).collect() // Emit every zero-based rank in original position order.`,
  xs => xs.map(x=>new Set(xs.filter(y=>y<x)).size)),
stage('span','Monotone stack',
  'For each arrival, emit the length of the longest contiguous suffix ending there whose values are all at most the arriving value.',
  'Keep indices of strictly decreasing record values. Popping dominated entries exposes the closest previous larger value.',
  'Amortized O(n) time and O(n) space.',
`    let mut stack = Vec::<usize>::new();
    let mut spans = Vec::new();
    for i in @0..input.len()~1..input.len()~0..input.len() / 2~0..input.len().saturating_sub(1)@ { // Compute a span for every arrival.
        while stack.last().is_some_and(|&j| @input[j] <= input[i]~input[j] < input[i]~input[j] >= input[i]~input[j] == input[i]@) { stack.pop(); } // Equal values are part of the suffix and cannot block it.
        let start = @stack.last().map_or(0, |j| j + 1)~stack.last().copied().unwrap_or(0)~stack.first().map_or(0, |j| j + 1)~stack.last().map_or(i, |j| j + 1)@; // Start immediately after the nearest larger blocker.
        spans.push((@i + 1 - start~i - start~start~i + 1@) as i64); // Count both the starting position and the current reading.
        stack.push(@i~0~i.saturating_sub(1)~start@); // This position can block a later, lower reading.
    }
    spans`,
  xs => xs.map((x,i)=>i-xs.slice(0,i).findLastIndex(y=>y>x)),[[0,1,2,4,3]]),
stage('warmer','Next greater element',
  'For each position return the distance to the first strictly larger future reading. Use zero when none exists.',
  'Scan right to left. A nearer reading eliminates every no-larger candidate behind it, leaving the closest strictly greater neighbor on top.',
  'Amortized O(n) time and O(n) space.',
`    let mut future = Vec::<usize>::new();
    let mut waits = vec![0; input.len()];
    for i in @(0..input.len()).rev()~(0..input.len()).rev().skip(1)~(1..input.len()).rev()~(0..input.len()).rev().step_by(2)@ { // Process the entire future before each earlier position.
        while future.last().is_some_and(|&j| @input[j] <= input[i]~input[j] < input[i]~input[j] > input[i]~input[j] == input[i]@) { future.pop(); } // Remove candidates that fail the strict increase.
        if let Some(&j) = @future.last()~future.first()~future.get(1)~future.iter().rev().nth(1)@ { // The most recently pushed survivor is closest.
            waits[i] = @j as i64 - i as i64~j as i64~1~j as i64 - i as i64 + 1@; // Distance counts steps between indices.
        }
        future.push(@i~0~input.len() - 1~i.saturating_sub(1)@); // Retain this candidate for earlier readings.
    }
    waits`,
  xs => xs.map((x,i)=>1+xs.slice(i+1).findIndex(y=>y>x))),

stage('once','Frequency filtering',
  'Keep the values that occur exactly once in the entire input. Preserve their arrival order.',
  'A second encounter can invalidate the first. Count before emitting, then replay the original slice for stable order.',
  'Expected O(n) time and O(n) space.',
`    let mut counts = std::collections::HashMap::new();
    for &x in @input.iter()~input.iter().skip(1)~input.iter().step_by(2)~input.iter().take(3)@ { // Count even the last occurrence before filtering.
        let n = counts.entry(@x~x.abs()~x % 2~x + 1@).or_insert(0); // Signed value identity defines the key.
        @*n += 1~*n = 1~*n += 3~*n ^= 1@; // Preserve multiplicity beyond the second encounter.
    }
    let feed = input.iter().@copied()~rev().copied()~skip(1).copied()~take(2).copied()@; // Replay all original positions in order.
    feed.filter(|x| @counts.get(x) == Some(&1)~counts.contains_key(x)~counts.get(x) == Some(&2)~counts.get(x) != Some(&1)@).collect() // A count of one rules out every repeated key.`,
  xs => xs.filter(x=>xs.indexOf(x)===xs.lastIndexOf(x))),
stage('smooth','Integer smoothing',
  'For each full sliding triple (a,b,c), emit (a + 2b + c) / 4, truncating the final quotient toward zero.',
  'Delay division so the fractional contributions can accumulate. Rust integer division truncates signed quotients toward zero.',
  'O(n) time and O(n) output space.',
`    let mut result = Vec::new();
    for p in input.@windows(3)~chunks_exact(3)~windows(3).rev()~windows(4)@ { // Overlap successive samples by two positions.
        let ends = @p[0] + p[2]~p[0] + p[1]~p[2] - p[0]~(p[0] + p[2]) / 2@; // Both outer observations have weight one.
        let total = @ends + 2 * p[1]~ends + p[1]~2 * ends + p[1]~ends + 2 * p[2]@; // Weight the center twice before rounding.
        let mean = @total / 4~total.div_euclid(4)~total / 3~(total + 2) / 4@; // The sum of weights is four, even for negative totals.
        @result.push(mean)~result.push(mean.abs())~result.push(mean.min(0))~result.push(mean.max(0))@; // Emit one signed mean per window in arrival order.
    }
    result`,
  xs => xs.slice(2).map((x,i)=>Math.trunc((xs[i]+2*xs[i+1]+x)/4))),
stage('undo','Rollback log',
  'Interpret each positive number as a push, zero as a checkpoint, and any negative number as rollback to the latest unconsumed checkpoint. A rollback consumes that checkpoint. Ignore rollback if none remains. Return the surviving stack from bottom to top.',
  'Save stack lengths at checkpoints. Nested rollbacks restore earlier lengths in reverse order while retaining outer checkpoints.',
  'Amortized O(n) time and O(n) space.',
`    let mut live = Vec::new();
    let mut checkpoints = Vec::<usize>::new();
    for &event in @input.iter()~input.iter().rev()~input.iter().skip(1)~input.iter().step_by(2)@ { // Replay the log in sequence.
        if @event > 0~event >= 0~event > 1~event != 0@ { // A zero is control data and a negative requests rollback.
            live.push(event);
        } else if event == 0 {
            checkpoints.push(@live.len()~live.len() + 2~live.len() / 2~0@); // Store the exact surviving prefix length.
        } else if let Some(n) = @checkpoints.pop()~checkpoints.last().copied()~checkpoints.first().copied()~checkpoints.get(1).copied()@ { // Consume only the innermost pending checkpoint.
            live.truncate(@n~n + 1~n.saturating_sub(1)~0@); // Drop all pushes after that checkpoint.
        }
    }
    live`,
  xs => {let live=[];const saves=[]; for(const x of xs) if(x>0) live.push(x); else if(!x) saves.push([...live]); else if(saves.length) live=saves.pop();return live;}),
stage('blocks','Chunk reduction',
  'Partition the stream into consecutive groups of three, keeping a shorter final group. For each group return its sum minus its smallest value, discarding only one occurrence of that minimum.',
  'Use chunks to retain the incomplete tail. Subtract the minimum once after summing, even when several entries tie.',
  'O(n) time and O(n) output space.',
`    let mut batches = Vec::new();
    for part in input.@chunks(3)~chunks_exact(3)~windows(3)~chunks(2)@ { // The last one or two samples still form a group.
        let total: i64 = @part.iter().sum()~part.iter().skip(1).sum()~part.iter().map(|x| x.abs()).sum()~part.iter().take(2).sum()@; // Every signed value enters the provisional sum.
        let discount = @part.iter().min()~part.iter().max()~part.first()~part.last()@.unwrap(); // Each yielded chunk is nonempty and has a numeric minimum.
        let net = @total - discount~total + discount~total - discount.abs()~total - discount.max(&0)@; // Remove one signed contribution regardless of ties.
        @batches.push(net)~batches.insert(0, net)~batches.push(net.abs())~batches.push(net.max(0))@; // Emit one net amount for each original group.
    }
    batches`,
  xs => Array.from({length:Math.ceil(xs.length/3)},(_,i)=>xs.slice(3*i,3*i+3).sort((a,b)=>a-b).slice(1).reduce((a,b)=>a+b,0)),[[0,2,1,3,4]]),

stage('zigzag','Signed decoding',
  'Read each input magnitude as an unsigned ZigZag code. Decode 0,1,2,3,4,5 to 0,−1,1,−2,2,−3 respectively, continuing the pattern.',
  'The low bit indicates negativity. XOR the remaining bits with an all-ones mask for odd codes to obtain the negative value.',
  'O(n) time and O(n) output space.',
`    let codes = input.iter().map(|x| @x.abs()~*x~x.max(&0).to_owned()~x.abs() + 1@); // The code is the magnitude even for a negative input.
    codes.map(|bits| {
        let low = @bits & 1~bits & 2~bits >> 1~1 - (bits & 1)@; // Isolate the least significant bit.
        let mask = @-low~low~!low~low + 1@; // Negation expands one to all ones and zero to all zeros.
        let payload = @bits >> 1~bits >> 2~bits & !1~bits@; // Drop the sign bit by shifting exactly once.
        @payload ^ mask~payload|mask~payload + mask~payload&mask@ // Complement every payload bit for a negative result.
    }).collect()`,
  xs => xs.map(Math.abs).map(n=>n%2?-(n+1)/2:n/2), [[0,1,3,2,4],[0,3,1,2,4]]),
stage('hysteresis','Hysteresis',
  'Start an alarm off. A sample at least 3 switches it on. A sample at most −2 switches it off. Otherwise retain its state. Emit 1 for on or 0 for off after each sample.',
  'Two thresholds give the state memory. Inside the dead band, reuse the last state instead of comparing to a single cutoff.',
  'O(n) time and O(n) output space.',
`    let mut on = @false~true~input.last().is_some_and(|x| *x > 0)~input.contains(&3)@; // Initialize each stream with the alarm off.
    input.iter().map(|&x| {
        on = if @x >= 3~x > 3~x >= 2~x >= 0@ { // The upper switch includes exactly three.
            true
        } else if @x <= -2~x < -2~x <= -1~x== -2@ { // The lower switch includes every value at or below minus two.
            false
        } else {
            @on~!on~false~true@ // Neither threshold fired, so keep the previous state.
        };
        @i64::from(on)~i64::from(!on)~i64::from(x >= 3)~i64::from(x > 0)@ // Publish the updated state after both threshold tests.
    }).collect()`,
  xs => {let bit=0;return xs.map(x=>bit=x>=3?1:x<=-2?0:bit);}),
stage('changes','Change points',
  'Discard adjacent duplicates, then return the signed step from each distinct run to the next. A constant stream has no steps.',
  'Discard consecutive repetitions before differencing. Taking differences first and removing repeated differences would lose identical consecutive steps.',
  'O(n) time and O(n) space.',
`    let mut runs: Vec<i64> = @input.to_vec()~input.iter().rev().copied().collect()~input.iter().map(|x| x.abs()).collect()~input.iter().skip(1).copied().collect()@; // Preserve the signed chronology.
    runs.@dedup()~sort_unstable()~dedup_by_key(|x| x.abs())~reverse()@; // Collapse adjacent equal values only.
    let steps = runs.@windows(2)~windows(3)~chunks_exact(2)~windows(2).rev()@; // Adjacent changes share their middle endpoint.
    let signed = steps.map(|p| @p[1] - p[0]~p[0] - p[1]~p[0] + p[1]~(p[1] - p[0]).abs()@); // Positive means an increase from the earlier run.
    signed.@collect()~skip(1).collect()~filter(|x| *x > 0).collect()~take(1).collect()@ // Keep every transition, including repeated steps.`,
  xs => xs.slice(1).map((x,i)=>x-xs[i]).filter(Boolean)),
stage('prefix','Prefix parity',
  'After each input emit how many distinct values have appeared an odd number of times so far. Treat opposite signs as different keys.',
  'Maintain a set of unmatched occurrences. If insertion finds a resident key, the new occurrence completes a pair and removes it.',
  'Expected O(n) time and O(n) space.',
`    let mut odd = std::collections::HashSet::<i64>::new();
    let mut sizes = Vec::new();
    for &x in @input.iter()~input.iter().rev()~input.iter().skip(1)~input.iter().step_by(2)@ { // Visit every occurrence in input order.
        let key = @x~x.abs()~x.signum()~x % 2@; // Exact signed identity defines a pair.
        if @!odd.insert(key)~odd.insert(key)~!odd.contains(&key)~odd.contains(&key)@ { // Insertion returns false for an already unmatched occurrence.
            odd.remove(@&key~&(key + 1)~&key.abs()~&0@); // The second occurrence cancels precisely this key.
        }
        sizes.push(@odd.len() as i64~i64::from(odd.contains(&key))~sizes.len() as i64~odd.len() as i64 % 2@); // Count all currently unpaired keys after cancellation.
    }
    sizes`,
  xs => xs.map((_,i)=>{const a=xs.slice(0,i+1);return [...new Set(a)].filter(x=>a.filter(y=>y===x).length%2).length;})),

stage('prefix-max','Record highs',
  'Emit the zero-based indices of all strict record highs in chronological order. The first reading is always a record.',
  'Represent the missing initial record explicitly. Compare before replacing the record, so ties do not create duplicate events.',
  'O(n) time and O(n) output space.',
`    let mut high: Option<i64> = @None~Some(0)~Some(1)~input.first().copied()@; // Even a negative first sample establishes a record.
    let mut records = Vec::new();
    for (i, &x) in input.iter().@enumerate()~rev().enumerate()~skip(1).enumerate()~step_by(2).enumerate()@ { // Enumerate every original index.
        if high.is_none_or(|h| @x > h~x >= h~x < h~x > h + 1@) { // A tie preserves the earlier record.
            high = @Some(x)~Some(i as i64)~Some(x.abs())~None@; // Save the signed value as the threshold for the next record.
            records.push(@i as i64~x~i as i64 + 1~records.len() as i64@); // Emit the original position of this first strict high.
        }
    }
    records`,
  xs => xs.flatMap((x,i)=>x>Math.max(...xs.slice(0,i))?[i]:[]), [[0,1,2,4,3]]),
stage('zig','Column traversal',
  'Lay out the input in consecutive rows of width three, with a possibly short final row. Read columns left to right. Within even columns travel downward, within odd columns upward. Columns start at zero.',
  'Start each column at its own offset and step by the row width. Reverse only the odd columns after gathering them, preserving short rows.',
  'O(n) time and O(n) space.',
`    let mut scan = Vec::new();
    for col in @0..3~1..3~0..2~(0..3).rev()@ { // Visit all three columns in ascending order.
        let lane = input.iter().skip(@col~col + 1~0~col * 3@); // The first row stores this column at its zero-based offset.
        let mut items: Vec<_> = lane.step_by(@3~2~4~1@).copied().collect(); // Advancing one row moves three positions.
        if @col % 2 == 1~col % 2 == 0~col != 0~col == 2@ { items.reverse(); } // Only odd columns run upward.
        @scan.extend(items)~scan.extend(items.iter().map(|x| x.abs()))~scan.extend(items.into_iter().take(1))~scan.extend(items.into_iter().skip(1))@; // Append the full oriented lane.
    }
    scan`,
  xs => [0,1,2].flatMap(c=>{const a=xs.filter((_,i)=>i%3===c);return c%2?a.reverse():a;})),
];
