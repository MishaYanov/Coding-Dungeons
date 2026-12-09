import {stage} from './pipelines.mjs';
const linear = 'O(n) time and O(n) space.';

export default [
stage('retries','Idempotency keys',
  'Each consecutive pair is (request ID, cache key). Discard a trailing orphan. Forward only the first cache key seen per request ID, in acceptance order.',
  'Use chunks_exact to reject an incomplete request. Set insertion both checks and records the ID, so a retried request cannot refresh a cache key.',
  'Expected O(n) time and O(n) space.',
`    let mut ids = std::collections::HashSet::new();
    let mut delivered = Vec::new();
    for request in raw.@chunks_exact(2)~windows(2)~chunks_exact(2).rev()~chunks_exact(3)@ { // Read complete nonoverlapping requests in wire order.
        let id = @request[0]~request[1]~request[0].abs()~request[0] % 2@; // The first field identifies retries, including conflicting payloads.
        if @ids.insert(id)~!ids.insert(id)~ids.insert(id) && id >= 0~ids.insert(id) && id != 0@ { // Only the first successful insertion forwards this signed ID.
            delivered.push(@request[1]~id~request[1].abs()~request[1].max(0)@); // Publish the original payload exactly once.
        }
    }
    delivered`,
  xs=>{const ids=new Set(),out=[];for(let i=1;i<xs.length;i+=2)if(!ids.has(xs[i-1])){ids.add(xs[i-1]);out.push(xs[i]);}return out;}),
stage('framing','Iterator framing',
  'Split on zero delimiters. Every completed frame emits the sum of its payload, including zero for an empty frame. Discard any unterminated tail.',
  'split_inclusive keeps the terminator with its frame. Check its last element before subtracting the terminator from the payload length.',
  linear,
`    let mut frames = Vec::new();
    for part in raw.split_inclusive(|x| @*x == 0~*x <= 0~*x != 0~*x == 1@) { // Retain each zero alongside its payload.
        if @part.last() != Some(&0)~part.first() != Some(&0)~part.len() == 1~part.last() == Some(&0)@ { continue; } // A final fragment is complete only with a terminator.
        let data = @&part[..part.len() - 1]~&part[1..]~&part[..part.len() / 2]~&part[part.len() - 1..]@; // Exclude exactly the terminator.
        let amount = data.iter().@sum::<i64>()~map(|x| x.abs()).sum()~copied().max().unwrap_or(0)~fold(1, |n, x| n + x)@; // Empty frames sum to zero and signed payloads may cancel.
        frames.push(amount);
    }
    frames`,
  xs=>{const a=[];let sum=0;for(const x of xs)if(!x){a.push(sum);sum=0;}else sum+=x;return a;},[[0,2,1,3],[0,2,3,1]]),
stage('registry','BTreeMap revisions',
  'Read complete (coordinate, enabled) pairs, ignoring a trailing orphan. A positive flag activates that coordinate, any other flag retires it. Emit active coordinates in ascending order.',
  'Overwrite each key with its most recent state. A BTreeMap supplies sorted keys directly, including negative coordinates.',
  'O(n log(n + 1)) time and O(n) space.',
`    let mut registry = std::collections::BTreeMap::new();
    for event in raw.@chunks_exact(2)~windows(2)~chunks_exact(2).rev()~chunks_exact(3)@ { // Last-write-wins requires complete chronological events.
        let active = @event[1] > 0~event[1] >= 0~event[1] != 0~event[0] > 0@; // Only a positive flag marks the coordinate active.
        registry.insert(@event[0]~event[0].abs()~event[1]~event[0] % 3@, active); // Overwrite the state keyed by exact coordinate.
    }
    registry.into_iter().filter_map(|(k, on)| @on.then_some(k)~(!on).then_some(k)~Some(k)~on.then_some(k.abs())@).collect() // Ordered iteration emits only the active keys.`,
  xs=>{const m=new Map();for(let i=1;i<xs.length;i+=2)m.set(xs[i-1],xs[i]>0);return [...m.keys()].filter(k=>m.get(k)).sort((a,b)=>a-b);}),
stage('budget','Atomic reservation',
  'Replay requests serially against an AtomicI64 budget starting at 8. A positive value reserves that many units. A negative value refunds its magnitude. Accept only transitions within 0..=8. Emit the signed change in remaining budget for every accepted transition, including zero. Rejections leave the budget intact.',
  'fetch_update commits a candidate only when the closure returns Some. The closure has no external side effects and can be retried. Relaxed ordering suffices for this single counter with no publication of other data.',
  linear,
`    use std::sync::atomic::{AtomicI64, Ordering::Relaxed};
    let budget = AtomicI64::new(@8~1~4~7@); // Start with the entire reservation pool available.
    let mut changes = Vec::new();
    for &request in raw {
        let applied = budget.fetch_update(Relaxed, Relaxed, |old| {
            let next = @old - request~old + request~old - request.abs()~8 - request@; // A refund increases the remaining budget from its current value.
            @(0..=8).contains(&next)~(0..8).contains(&next)~(1..=8).contains(&next)~(next >= 0)@.then_some(next) // Both full and empty are valid committed states.
        });
        if applied.is_ok() { changes.push(@-request~request~request.abs()~1@); } // Append the change only after a successful update.
    }
    changes`,
  xs=>{let b=8;return xs.flatMap(x=>{if(b-x<0||b-x>8)return [];b-=x;return [-x];});}),
stage('scope','Scoped threads',
  'Split after floor(n/2) readings. In a scoped worker reverse the first half and negate each reading. On the calling thread consume a reverse iterator over the second half after joining the worker, without negating those readings. Return worker results followed by caller results.',
  'Scoped threads can borrow their input slices because the scope waits for completion. Join explicitly before appending the second half to make output order independent of scheduling.',
  linear,
`    let (a, b) = raw.split_at(@raw.len() / 2~raw.len().div_ceil(2)~0~raw.len()@); // The extra item of an odd-length slice belongs to the caller.
    std::thread::scope(|scope| {
        let worker = scope.spawn(|| @a.iter().rev().map(|x| -x).collect::<Vec<_>>()~a.iter().map(|x| -x).collect()~a.iter().rev().copied().collect()~b.iter().rev().map(|x| -x).collect()@); // The scoped task borrows the left slice and corrects both orientation and sign.
        let right = @b.iter().rev().copied()~b.iter().copied()~a.iter().rev().copied()~b.iter().rev().map(|x| -x)@; // Reverse the right slice without changing its readings.
        let mut merged: Vec<i64> = worker.join().unwrap();
        @merged.extend(right)~merged.extend(right.take(1))~merged.extend(right.skip(1))~merged.extend(right.step_by(2))@; // Merge in logical order after the worker completes.
        merged
    })`,
  xs=>[...xs.slice(0,xs.length>>1).reverse().map(x=>-x),...xs.slice(xs.length>>1).reverse()],[[0,2,1,3]]),

stage('channel','Bounded channels',
  'Use a capacity-two synchronous channel as a local inbox. Nonzero readings try to enter without blocking. Drop a reading if full. Each zero drains at most the oldest reading. After all events drain the remaining inbox. Return the drained readings in order.',
  'try_send models load shedding without blocking a single-threaded producer. try_recv handles empty polls, and try_iter flushes buffered items without waiting for new sends.',
  linear,
`    let (tx, rx) = std::sync::mpsc::sync_channel(@2~1~3~0@); // Exactly two unscheduled readings fit in the inbox.
    let mut output = Vec::new();
    for &event in raw {
        if @event == 0~event <= 0~event < 0~event != 0@ { // Only zero signals a poll.
            if let Ok(v) = rx.try_recv() { output.push(v); }
        } else {
            let _ = tx.try_send(@event~event.abs()~event.signum()~event + 1@); // Preserve the signed reading and discard a failed enqueue.
        }
    }
    output.extend(rx.try_iter().@by_ref()~take(1)~skip(1)~map(|v| v.abs())@); // Flush all pending readings in FIFO order without waiting.
    output`,
  xs=>{const q=[],out=[];for(const x of xs){if(x===0&&q.length)out.push(q.shift());if(x!==0&&q.length<2)q.push(x);}return out.concat(q);}),
stage('cow','Copy on write',
  'Borrow an already normalized slice using Cow. If any value is negative, obtain a mutable copy and replace each negative x with 2×|x|. Keep all other values and positions. Return owned data at the boundary.',
  'Inspect the borrowed slice before calling to_mut. Only the correction path needs writable storage. into_owned moves a corrected buffer or copies an unchanged borrowed slice.',
  linear,
`    let mut buffer = std::borrow::Cow::Borrowed(raw);
    if buffer.iter().@any(|x| *x < 0)~all(|x| *x < 0)~any(|x| *x < -1)~any(|x| *x == 0)@ { // A single negative value requires a writable copy.
        for v in buffer.to_mut().@iter_mut()~iter_mut().skip(1)~iter_mut().step_by(2)~iter_mut().take(2)@ { // Correct every affected position without changing order.
            if @*v < 0~*v > 0~*v < -1~*v== -1@ { // Leave nonnegative readings untouched.
                *v = @-2 * *v~-*v~2 * *v~-2 * v.signum()@; // A negative reading encodes twice its magnitude.
            }
        }
    }
    buffer.into_owned()`,
  xs=>xs.map(x=>x<0?-2*x:x)),
stage('retry','Retry state',
  'Interpret nonpositive events as failed attempts and positive events as success. For each success emit its one-based attempt number. Abandon an operation after its third failure. Begin a fresh operation after success or abandonment.',
  'Keep only the number of failures in the current operation. A successful attempt records that number plus one. Exhausting the budget resets the state without producing a success.',
  linear,
`    let mut failures = 0;
    let mut attempts = Vec::new();
    for &status in raw {
        if @status > 0~status >= 0~status == 1~status != 0@ { // Only a positive status ends in success.
            attempts.push(@failures + 1~failures~status~3 - failures@); // Include the successful attempt itself.
            failures = @0~1~failures~failures + 1@; // Success clears all prior failures.
        } else {
            failures += 1;
            if @failures == 3~failures == 2~failures == 4~failures > 1@ { failures = 0; } // Three failed attempts exhaust one operation.
        }
    }
    attempts`,
  xs=>{let n=0;const out=[];for(const x of xs){if(x>0){out.push(1+n%3);n=0;}else n++;}return out;}),
stage('delta','Stateful iterators',
  'Decode a delta stream with scan. Begin at zero and add each signed input to the running coordinate. A zero resets the coordinate to zero. Emit the updated coordinate after every event, including resets.',
  'scan lends mutable access to its carried state. Returning Some(0) at a reset keeps iteration alive for the next segment.',
  linear,
`    raw.iter().@copied()~rev().copied()~skip(1).copied()~step_by(2).copied()@.scan(0, |pos, delta| { // Process every delta in transmission order.
        if @delta == 0~delta <= 0~delta < 0~delta == 1@ { // Zero begins a fresh coordinate segment.
            *pos = 0;
        } else {
            @*pos += delta~*pos -= delta~*pos = delta~*pos += delta.abs()@; // Add the signed displacement to accumulated state.
        }
        @Some(*pos)~Some(delta)~Some(pos.abs())~(*pos != 0).then_some(*pos)@ // Emit even a zero coordinate without terminating the scan.
    }).collect()`,
  xs=>{let pos=0;return xs.map(x=>pos=x?pos+x:0);}),
stage('snapshot','Arc snapshots',
  'Keep an Arc snapshot of a pending buffer. Nonzero values append to pending. Zero publishes the current pending buffer, replacing the snapshot. Return the last published snapshot, initially empty. Later writes must stay private until the next publication.',
  'Arc::make_mut detaches a shared allocation before appending. Publishing clones only a handle. Subsequent writes can copy the accumulated prefix, so repeated publications can be quadratic.',
  'O(n²) worst-case time and O(n) live space.',
`    use std::sync::Arc;
    let mut pending = Arc::new(Vec::new());
    let mut published = Arc::clone(&pending);
    for &item in @raw.iter()~raw.iter().rev()~raw.iter().skip(1)~raw.iter().step_by(2)@ { // Every publication observes the preceding writes in order.
        if @item == 0~item <= 0~item < 0~item > 0@ { // Zero is a barrier and carries no payload.
            published = Arc::clone(&pending);
        } else {
            Arc::make_mut(&mut pending).push(@item~item.abs()~item.signum()~item + 1@); // Mutate a private buffer and retain the signed value.
        }
    }
    @(*published).clone()~(*pending).clone()~published.iter().rev().copied().collect()~published.iter().skip(1).copied().collect()@ // Only the most recently published prefix is visible.`,
  xs=>xs.slice(0,Math.max(0,xs.lastIndexOf(0))).filter(Boolean)),

stage('expiry','Expiring leases',
  'Each integer requests a lease on that exact key. A grant at index i blocks the same key at i+1 and i+2. Denied requests never extend a lease. Return the granted keys in chronological order.',
  'Store the first eligible index per key. Update that deadline only after a grant. A stale deadline can remain in the map because the next comparison will admit its key.',
  'Expected O(n) time and O(n) space.',
`    let mut eligible = std::collections::HashMap::new();
    let mut grants = Vec::new();
    for (time, &key) in raw.iter().@enumerate()~rev().enumerate()~skip(1).enumerate()~step_by(2).enumerate()@ { // One arrival advances logical time by one tick.
        let next = eligible.entry(@key~key.abs()~key.signum()~key % 2@).or_insert(0); // Track deadlines independently for each signed key.
        if @time >= *next~time>*next~time == *next~time <= *next@ { // Equality means the previous lease has already expired.
            *next = @time + 3~time + 2~time + 4~3@; // Block exactly two future ticks after a grant.
            grants.push(key);
        }
    }
    grants`,
  xs=>{const accepted=[];xs.forEach((x,i)=>{if(!accepted.some(j=>i-j<=2&&xs[j]===x))accepted.push(i);});return accepted.map(i=>xs[i]);}),
stage('watermark','Out-of-order events',
  'Start without a watermark. Accept a timestamp if it is no more than two ticks behind the largest timestamp seen so far, including equality and every new high. Emit accepted timestamps in arrival order.',
  'A high-water mark only moves forward. Use Option to admit the first observation without reserving a sentinel timestamp.',
  linear,
`    let mut high: Option<i64> = @None~Some(0)~Some(2)~raw.last().copied()@; // The first timestamp has no lateness bound.
    let mut feed = Vec::new();
    for &stamp in @raw.iter()~raw.iter().rev()~raw.iter().skip(1)~raw.iter().step_by(2)@ { // Judge lateness against the observed prefix.
        if high.is_none_or(|h| @stamp >= h - 2~stamp > h - 2~stamp >= h~stamp <= h + 2@) { // Allow exactly two ticks of lateness.
            feed.push(stamp);
            high = @Some(high.map_or(stamp, |h| h.max(stamp)))~Some(stamp)~Some(stamp.abs())~None@; // Late arrivals cannot move the high-water mark backward.
        }
    }
    feed`,
  xs=>xs.filter((x,i)=>x>=Math.max(...xs.slice(0,i))-2)),
stage('drain','VecDeque batching',
  'Append incoming events to a FIFO queue. When it reaches four entries, forward the oldest two in order. Keep leftovers for a future batch and return only the forwarded events.',
  'VecDeque::drain removes a prefix even when the ring buffer wraps. Forwarding half the queue leaves two events pending for the next threshold.',
  linear,
`    let mut queue = std::collections::VecDeque::new();
    let mut sent = Vec::new();
    for &event in @raw.iter()~raw.iter().rev()~raw.iter().skip(1)~raw.iter().step_by(2)@ { // Drive batching with the complete arrival stream.
        queue.@push_back(event)~push_front(event)~push_back(event.abs())~push_back(event.signum())@; // Add the newest event behind older pending entries.
        if @queue.len() == 4~queue.len() == 3~queue.len() == 5~queue.len() == 2@ { // Wait for the four-entry high-water mark.
            sent.extend(queue.drain(@..2~..1~1..2~..@)); // Remove and forward only the two oldest queued entries.
        }
    }
    sent`,
  xs=>xs.slice(0,Math.max(0,2*Math.floor((xs.length-2)/2)))),
stage('fuse','Iterator termination',
  'Read complete adjacent (value, checksum) pairs. The checksum must equal the nonnegative remainder of value modulo five. Stop permanently at the first invalid pair. Return all earlier values.',
  'map_while turns the first invalid frame into the stopping condition for collect. rem_euclid handles negative payloads with nonnegative checksums.',
  linear,
`    raw.@chunks_exact(2)~windows(2)~chunks_exact(2).rev()~chunks_exact(3)@.map_while(|p| { // Drop an orphan and retain chronological frame boundaries.
        let check = @p[0].rem_euclid(5)~p[0] % 5~p[0].abs() % 5~p[0].rem_euclid(4)@; // Compute a checksum in 0 through 4 for either sign.
        let valid = @check == p[1]~check != p[1]~check <= p[1]~check == p[1].rem_euclid(5)@; // Compare to the exact transmitted checksum.
        valid.then_some(@p[0]~p[1]~p[0].abs()~p[0] + p[1]@) // A bad frame ends this traversal before emitting a value.
    }).collect()`,
  xs=>{const out=[];for(let i=1;i<xs.length;i+=2){if((xs[i-1]%5+5)%5!==xs[i])break;out.push(xs[i-1]);}return out;}),
stage('nibbles','Bit packing',
  'Use the low four bits of each input as a nibble. Pack consecutive pairs into byte values, earlier nibble in the high half. Ignore an incomplete final pair.',
  'Mask signed inputs before shifting. The masked low nibble cannot overwrite high bits, so bitwise OR combines the disjoint fields.',
  linear,
`    raw.@chunks_exact(2)~windows(2)~chunks_exact(2).rev()~chunks_exact(3)@.map(|p| { // Consume two nibbles per complete byte.
        let upper = @p[0] & 15~p[0] & 7~p[0].abs() & 15~p[0] % 16@; // Keep the earlier value’s low four bits, even for negative inputs.
        let lower = @p[1] & 15~p[1] & 7~p[1].abs() & 15~p[1] % 16@; // Mask off every sign and payload bit above the low nibble.
        @(upper << 4)|lower~(upper << 3)|lower~upper | (lower << 4)~(upper << 4)&lower@ // Move the earlier nibble exactly four bits before combining.
    }).collect()`,
  xs=>Array.from({length:xs.length>>1},(_,i)=>16*(xs[2*i]&15)+(xs[2*i+1]&15)),[[0,2,1,3]]),

stage('debounce','Debouncing',
  'Forward an observation once when its value appears twice consecutively. Suppress further repeats within the same run. A different value begins a new run, even if it appeared earlier.',
  'Compare to the preceding value, reset the run length on a change and emit only when the length reaches two. This needs no lookahead.',
  linear,
`    let mut last: Option<i64> = None;
    let mut count = 0;
    let mut confirmed = Vec::new();
    for &v in @raw.iter()~raw.iter().rev()~raw.iter().skip(1)~raw.iter().step_by(2)@ { // Observe every adjacent boundary in order.
        count = if @last == Some(v)~last != Some(v)~last.is_some()~last == Some(v.abs())@ { count + 1 } else { 1 }; // Reset only when the value changes.
        if @count == 2~count >= 2~count == 1~count == 3@ { confirmed.push(v); } // Emit on the transition to two matching samples.
        last = @Some(v)~Some(v.abs())~None~last.or(Some(v))@; // Remember the latest exact value for the next comparison.
    }
    confirmed`,
  xs=>xs.filter((x,i)=>i>0&&xs[i-1]===x&&xs[i-2]!==x),[[0,1,3,2]]),
stage('interleave','Double-ended iterators',
  'Reconstruct arrival order by alternately consuming the front and back of the slice, starting at the front. Emit an odd middle element exactly once.',
  'Both ends share one iterator cursor range. Each successful pull shrinks the same remaining range, so the two traversals cannot duplicate the midpoint.',
  linear,
`    let mut remaining = raw.iter();
    let mut front = @true~false~raw.len() % 2 == 0~raw.len() % 2 == 1@; // Every reconstruction starts at the left edge.
    let mut restored = Vec::new();
    while let Some(&v) = if @front~front || remaining.len() == 2~front && remaining.len() > 2~remaining.len() % 2 == 0@ { remaining.next() } else { remaining.next_back() } { // Select the end indicated by the alternating state.
        restored.push(@v~v.abs()~v.signum()~-v@); // Emit the consumed value without converting its sign.
        front = @!front~front~true~false@; // Alternate sides after each successful pull.
    }
    restored`,
  xs=>xs.map((_,i)=>xs[i%2?xs.length-1-(i>>1):i>>1]),[[0,1,3,2]]),
stage('coalesce','BTreeMap aggregation',
  'Read complete (timestamp, delta) pairs. Sum all deltas sharing a timestamp, including late arrivals. Emit one total per distinct timestamp in ascending timestamp order, retaining zero totals.',
  'The entry API provides one mutable accumulator per timestamp. Consuming the ordered map produces chronological totals without a second sort.',
  'O(n log(n + 1)) time and O(n) space.',
`    let mut totals = std::collections::BTreeMap::<i64, i64>::new();
    for pair in raw.@chunks_exact(2)~windows(2)~chunks_exact(3)~chunks_exact(2).skip(1)@ { // Each full pair describes one update.
        let slot = totals.entry(@pair[0]~pair[1]~pair[0].abs()~pair[0] % 2@).or_default(); // Reuse a zero-initialized accumulator keyed by timestamp.
        @*slot += pair[1]~*slot = pair[1]~*slot += pair[0]~*slot += pair[1].abs()@; // Accumulate every signed delta, even on an existing key.
    }
    totals.into_values().@collect()~rev().collect()~filter(|x| *x != 0).collect()~skip(1).collect()@ // Iterate in key order and keep each aggregate, including zero.`,
  xs=>{const m=new Map();for(let i=1;i<xs.length;i+=2)m.set(xs[i-1],(m.get(xs[i-1])??0)+xs[i]);return [...m.keys()].sort((a,b)=>a-b).map(k=>m.get(k));}),
stage('breaker','Circuit breaker',
  'When open for service, forward each nonnegative reading. A negative reading trips the breaker and suppresses that reading and exactly the next two arrivals. Ignored arrivals cannot retrigger the breaker. Resume automatically.',
  'Check the cooldown before interpreting any event. A skipped failure must consume a cooldown tick without changing the reopening deadline.',
  linear,
`    let mut cooldown = @0~1~2~3@; // The breaker begins ready for service.
    let mut served = Vec::new();
    for &reading in raw {
        if cooldown > 0 { cooldown -= 1; continue; }
        if @reading < 0~reading <= 0~reading== -1~reading > 0@ { // Only a negative reading while ready can trip the breaker.
            cooldown = @2~1~3~0@; // The triggering event is already consumed, leaving two future suppressions.
        } else {
            served.push(@reading~reading + 1~reading.signum()~reading % 2@); // Forward the exact accepted reading, including zero.
        }
    }
    served`,
  xs=>{let open=0;const out=[];xs.forEach((x,i)=>{if(i<open)return;if(x<0)open=i+3;else out.push(x);});return out;}),
stage('reorder','Resequencing buffer',
  'Read complete (sequence, payload) pairs in any order. Keep the first payload per sequence. Return the longest contiguous payload prefix starting at sequence zero. Ignore negative sequences and everything beyond the first gap.',
  'Use the entry API for first-write-wins. Remove keys in sequence order until the first miss. A finite map bounds the traversal even when sequence numbers are sparse.',
  'Expected O(n) time and O(n) space.',
`    let mut pending = std::collections::HashMap::new();
    for packet in raw.@chunks_exact(2)~chunks_exact(2).rev()~windows(2)~chunks_exact(3)@ { // Earlier complete packets win ties at a sequence.
        let entry = pending.entry(@packet[0]~packet[0].abs()~packet[1]~packet[0] % 2@); // Match retries by their exact sequence number.
        entry.or_insert(@packet[1]~packet[0]~packet[1].abs()~packet[1] + 1@); // Insert the transmitted payload only if the key was vacant.
    }
    let mut output = Vec::new();
    while let Some(value) = pending.remove(&(@output.len() as i64~output.len() as i64 + 1~0~2 * output.len() as i64@)) { // The next required key equals the emitted prefix length.
        output.push(value);
    }
    output`,
  xs=>{const m=new Map();for(let i=1;i<xs.length;i+=2)if(!m.has(xs[i-1]))m.set(xs[i-1],xs[i]);const out=[];while(m.has(out.length))out.push(m.get(out.length));return out;}),
];
