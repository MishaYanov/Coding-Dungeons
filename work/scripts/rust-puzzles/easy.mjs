import {puzzle as p, samples, natural, withArgs, constant, linear, output} from './author.mjs';

export default [
p('reserve|Reserve the last seat|Arithmetic|Capacity',
  'A shuttle has capacity seats, some occupied and some reserved separately. Return the number of walk-ins you can admit from the queue. Excess reservations are allowed. Clamp each remaining count to zero.',
  'Account for passengers already aboard, then promises to other passengers. The queue is the final upper bound.',
  constant, [['8, 2, 3, 9',3],['4, 5, 1, 7',0],['10, 0, 2, 1',1]],
`fn solve(capacity: u8, occupied: u8, reserved: u8, queue: u8) -> u8 {
    let free = @capacity.saturating_sub(occupied)~capacity.min(occupied)~occupied.saturating_sub(capacity)~capacity.saturating_sub(occupied + 1)@; // Saturating subtraction prevents an overbooked shuttle from wrapping around.
    let open = @free.saturating_sub(reserved)~reserved.saturating_sub(free)~free.min(reserved)~free.saturating_sub(reserved / 2)@; // Reservations reduce the remaining free seats even when their owners have yet to arrive.
    @open.min(queue)~open.max(queue)~queue.saturating_sub(open)~open.saturating_sub(queue)@ // Every admission consumes both a place and a waiting passenger.
}`, ['8, 5, 1, 9']),
p('edges|Read the end markers|Option|Slices',
  'Return the signed difference last minus first. Return None for an empty strip. Values lie between −100 and 100.',
  'The question mark propagates absence while the references still point into the original slice.',
  constant, [['&[7,2,5]','Some(-2)'],['&[]','None'],['&[8]','Some(0)']],
`fn solve(strip: &[i32]) -> Option<i32> {
    let first = @strip.first()~strip.last()~strip.get(1)~strip.get(2)@?; // first borrows the leading marker and reports absence on an empty slice.
    let last = @strip.last()~strip.first()~strip.get(1)~strip.get(3)@?; // last works for every nonempty length, including a singleton.
    Some(@last - first~last + 1 - first~last + first~(last - first).abs()@) // Preserve the sign so a falling reading stays negative.
}`, samples, [[1,0,2]]),
p('even-sum|Even tolls|Iterators|Parity',
  'Sum the squares of every even reading, including negative readings. There are at most 100 readings, each with magnitude at most 100.',
  'Filter before transforming. Squaring discards the sign, and summing has a natural zero for an empty iterator.',
  linear, [['&[-2,3,4]',20],['&[]',0]],
`fn solve(xs: &[i32]) -> i32 {
    let even = xs.iter().copied().filter(|x| @x % 2 == 0~x % 2 != 0~*x > 0~*x >= 0 && x % 2 == 0@); // Zero remainder identifies even numbers of either sign.
    let squares = even.map(|x| @x * x~x + x~x.abs()~x * (x - 1)@); // Square each reading separately.
    @squares.sum()~squares.product()~squares.max().unwrap_or(0)~squares.count() as i32@ // Addition preserves every contribution, including repeated values.
}`, samples),
p('seal|Trim a seal|Strings|Unicode',
  'Remove surrounding Unicode whitespace, then exactly one leading #. Return the remaining length in Unicode scalar values. Missing # means None.',
  'Borrow the trimmed portion and strip only the first prefix. Counting chars handles multibyte scalars.',
  linear, [['"  #é🐚  "','Some(2)'],['"plain"','None'],['"##a"','Some(2)']],
`fn solve(text: &str) -> Option<usize> {
    let clean = @text.trim()~text.trim_end()~text.trim_start()~text.trim_matches(' ')@; // Both ends may contain tabs, line breaks or other Unicode whitespace.
    let body = @clean.strip_prefix('#')~clean.strip_suffix('#')~clean.strip_prefix("##")~clean.split_once('#').map(|p| p.1)@?; // A prefix must begin at the first byte and removes exactly one marker.
    Some(@body.chars().count()~body.len()~body.split_whitespace().count()~clean.chars().count()@) // chars counts Unicode scalar values after removing the prefix.
}`, ['"\\t#a\\n"','"a#b"']),
p('quota|The first shortfall|Search|Slices',
  'Ignore the first skip readings. Count consecutive readings of at least 3 from that point, stopping at the first shortfall. A skip beyond the end gives zero.',
  'skip shifts the starting point. take_while ends the run as soon as the threshold fails.',
  linear, [['&[0,3,4,1,5], 1',2],['&[4], 7',0]],
`fn solve(xs: &[i32], skip: usize) -> usize {
    let rest = @xs.iter().skip(skip)~xs.iter().skip(skip + 1)~xs.iter().skip(skip.saturating_sub(1))~xs.iter().rev().skip(skip)@; // Exactly skip original positions precede the first candidate.
    let run = @rest.take_while(|&&x| x >= 3)~rest.take_while(|&&x| x > 3)~rest.filter(|&&x| x >= 3)~rest.skip_while(|&&x| x >= 3)@; // Equality qualifies, and later recoveries cannot extend a broken run.
    @run.count()~run.count().saturating_sub(1)~run.copied().sum::<i32>().unsigned_abs() as usize~run.last().is_some() as usize@ // The length measures positions, including duplicates.
}`, withArgs(natural,[0,1,2,4])),
p('middle|Borrow the middle|Slices|Bounds',
  'Return a borrowed slice after removing n elements at each end. Exactly touching cuts give Some(empty). Overlapping cuts give None. Compute the right boundary before checking overlap. n ≤ 100.',
  'A checked subtraction handles a right cut beyond the array. The remaining half-open range may have length zero.',
  constant, [['&[1,2,3,4], 1','Some([2, 3])'],['&[1,2], 1','Some([])'],['&[1], 1','None']],
`fn solve(xs: &[i32], n: usize) -> Option<&[i32]> {
    let end = @xs.len().checked_sub(n)~xs.len().checked_sub(n + 1)~xs.len().checked_sub(n / 2)~xs.len().checked_add(n)@?; // The exclusive upper bound sits n elements before len.
    if @n > end~n >= end~n < end~n == end@ { return None; } // A zero-width interval is valid.
    @xs.get(n..end)~xs.get(..end)~xs.get(n..)~xs.get(n..=end)@ // get borrows both boundaries without copying the elements.
}`, withArgs(samples,[0,1,2,4])),
p('ledger|Recover a missing value|Option|Fallbacks',
  'Read the first valid signed integer from two optional strings in priority order. Invalid text behaves like a missing reading. If neither parses, use −1.',
  'Chain fallible parsing with and_then. A fallback is consulted only when parsing the primary failed.',
  'O(n) time for the inspected text and O(1) space.', [['Some("0"), Some("9")',0],['Some("?"), Some("7")',7],['None, None',-1]],
`fn solve(primary: Option<&str>, backup: Option<&str>) -> i32 {
    let first = @primary~backup~primary.filter(|s| *s != "0")~primary.filter(|s| s.len() > 1)@.and_then(|s| s.parse::<i32>().ok()); // Zero is valid, and priority depends on which source supplied the value.
    let reading = @first.or_else(|| backup.and_then(|s| s.parse().ok()))~first.and_then(|_| backup.and_then(|s| s.parse().ok()))~first.or(Some(0))~first.or_else(|| primary.and_then(|s| s.parse().ok()))@; // Fall back to a parsed backup only if the primary produced None.
    @reading.unwrap_or(-1)~reading.unwrap_or_default()~reading.unwrap_or(1)~reading.filter(|&x| x > 0).unwrap_or(-1)@ // Reserve the sentinel for complete absence.
}`),
p('ascending|Find a broken climb|Windows|Indices',
  'Return the index of the second member of the first adjacent pair that fails to increase strictly. Return None when all pairs increase.',
  'The start of a two-element window is one position before the reading that broke the climb.',
  linear, [['&[1,3,3,2]','Some(2)'],['&[1]','None']],
`fn solve(xs: &[i32]) -> Option<usize> {
    let mut pairs = xs.windows(@2~3~4~5@); // Consecutive pairs cover every adjacent comparison, including the final one.
    let start = pairs.position(|p| @p[1] <= p[0]~p[1] < p[0]~p[1] >= p[0]~p[1] == p[0]@)?; // An equal value also breaks strict growth.
    Some(@start + 1~start~start + 2~xs.len() - start@) // Translate the window start to the failing element.
}`, samples),
p('suffix|Keep the last commands|Deque|Ownership',
  'Consume up to 100 commands, return the last k in their original order, and keep at most k commands after each iteration. k is at most 100.',
  'Push each arrival at the back. Once capacity is exceeded, the oldest entry at the front expires.',
  'O(n) time and O(min(n, k) + 1) space.', [['vec![2,1,4], 2','[1, 4]'],['vec![2], 0','[]']],
`fn solve(xs: Vec<i32>, k: usize) -> Vec<i32> {
    let mut q = std::collections::VecDeque::new();
    for x in xs {
        q.@push_back(x)~push_front(x)~push_back(x.abs())~push_back(x + 1)@; // Append the actual arrival after all survivors.
        if @q.len() > k~q.len() >= k~q.len() > k + 1~q.len() < k@ { q.pop_front(); } // Evict only after exceeding the limit, including when k is zero.
    }
    @q.into_iter().collect()~q.into_iter().rev().collect()~q.into_iter().skip(1).collect()~q.into_iter().take(1).collect()@ // Move the whole surviving queue out in arrival order.
}`, ['vec![-2,4], 2']),
p('nibble|Read a packed status|Bit masks|Integers',
  'The low byte of a u16 holds flags. Bits 4 through 6, numbered from zero at the least significant end, hold a rank. Return that rank plus one as u16.',
  'Shift the relevant bits down, discard other fields with a three-bit mask, then translate the zero-based rank.',
  constant, [['0xABF0',8],['0x000F',1],['0x0020',3]],
`fn solve(word: u16) -> u16 {
    let shifted = word >> @4~3~5~8@; // Bit four must become bit zero.
    let rank = shifted & @7~3~15~8@; // Exactly the low three bits belong to the rank.
    @rank + 1~rank~rank | 1~rank ^ 1@ // Ordinary addition carries when the low bit is already set.
}`),

p('prefix-total|Stop at the sentinel|Iterators|Parsing',
  'Sum strictly positive entries before the first zero. Ignore negatives. The total fits i32.',
  'Take the prefix before filtering so the stopping marker remains visible.',
  linear, [['&[2,-1,3,0,8]',5],['&[0,1]',0]],
`fn solve(xs: &[i32]) -> i32 {
    let before = xs.iter().copied().take_while(|&x| @x != 0~x > 0~x >= 0~x == 0@); // Only zero ends the prefix.
    let charges = before.filter(|&x| @x > 0~x > 1~x < 0~x % 2 == 0@); // Keep the unit charge and discard every negative amount.
    @charges.sum()~charges.product()~charges.max().unwrap_or(0)~charges.count() as i32@ // Each positive amount contributes its full value.
}`, samples),
p('ticket|Read a ticket number|Strings|Parsing',
  'A ticket starts with T-, followed by a base-ten u16 accepted by Rust. Return double the number if the product fits u16. Otherwise return None.',
  'Propagate failure independently at the prefix, parse and multiplication boundaries.',
  linear, [['"T-12"','Some(24)'],['"T-40000"','None'],['"12"','None']],
`fn solve(s: &str) -> Option<u16> {
    let raw = @s.strip_prefix("T-")~s.strip_suffix("T-")~s.strip_prefix("T")~s.split_once("T-").map(|p| p.1)@?; // The marker belongs at byte zero and includes the hyphen.
    let n = @raw.parse::<u16>()~u16::from_str_radix(raw, 16)~raw.trim().parse::<u16>()~raw.parse::<u8>().map(u16::from)@.ok()?; // Parse the exact remaining text in the required numeric domain.
    @n.checked_mul(2)~n.checked_add(2)~Some(n.saturating_mul(2))~Some(n.wrapping_mul(2))@ // Overflow is represented by None.
}`, ['"XT-3"','"T- 2"','"T-300"']),
p('badge|Normalize a badge|Unicode|Strings',
  'Trim surrounding whitespace, take up to two Unicode scalar values, then uppercase them using Unicode rules. Preserve expansions such as ß becoming SS.',
  'Select the input scalars before uppercasing, because case conversion can expand a single scalar.',
  'O(n) time to trim and bounded output space.', [['"  ßaZ "', '"SSA"'],['" é "', '"É"']],
`fn solve(s: &str) -> String {
    let clean = @s.trim()~s.trim_end()~s.trim_start()~s.strip_prefix(" ").unwrap_or(s)@; // Remove padding on both sides before counting.
    let mark: String = clean.chars().@take(2)~take(1)~take(3)~skip(2)@.collect(); // chars advances at scalar boundaries even for multibyte text.
    @mark.to_uppercase()~mark.to_ascii_uppercase()~mark.to_lowercase()~mark.to_uppercase().chars().take(2).collect()@ // Preserve all output scalars generated by case mapping.
}`),
p('unique|Count unique signals|Sets|Borrowing',
  'Count distinct strictly positive values among the readings.',
  'A set of borrowed values compares their contents. Repeated copies of the same value occupy one entry.',
  'Expected O(n) time and O(u) space for u distinct positive readings.', [['&[2,2,1,0,-4]',2],['&[]',0]],
`fn solve(xs: &[i32]) -> usize {
    let positive = xs.iter().filter(|&&x| @x > 0~x >= 0~x > 1~x != 0@); // Zero and negatives are outside the signal domain.
    let seen: std::collections::HashSet<_> = @positive~positive.take(1)~positive.skip(1)~positive.take(2)@.collect(); // Every accepted position must have a chance to contribute its value.
    @seen.len()~seen.len().min(1)~xs.len() - seen.len()~seen.len().saturating_sub(1)@ // The set already accounts for duplicates.
}`, samples),
p('reverse|Reverse complete words|Strings|Ownership',
  'Return all whitespace-delimited words in reverse order, joined by exactly one ordinary space. Ignore empty fields.',
  'Collect borrowed word slices, reverse their positions and allocate a single joined result.',
  'O(n) time and space for n input bytes.', [['" a  bc\\td "', '"d bc a"'],['""','""']],
`fn solve(s: &str) -> String {
    let mut words: Vec<_> = @s.split_whitespace()~s.split_ascii_whitespace()~s.split(" ")~s.lines()@.collect(); // Unicode whitespace separates words regardless of run length.
    words.@reverse()~sort()~sort_unstable_by_key(|s| s.len())~dedup()@; // Swap whole word positions while preserving their contents.
    words.join(@" "~""~", "~"\\t"@) // A single space separates each adjacent pair.
}`, ['"red\\u{2003}blue"']),
p('cap|Clamp a dial|Bounds|Arithmetic',
  'Clamp a signed reading to the inclusive range [low, low + 9], then return its zero-based position. All inputs lie in −100..=100.',
  'Compute the upper limit, clamp both endpoints and subtract the base.',
  constant, [['20, 4',9],['-5, 4',0],['7, 4',3]],
`fn solve(x: i32, low: i32) -> i32 {
    let high = @low + 9~low + 10~low + 8~low + 1@; // Ten inclusive positions span nine steps.
    let value = @x.clamp(low, high)~x.min(high)~x.max(low)~x.max(high).min(low)@; // Both underflow and overflow have defined endpoints.
    @value - low~high - value~value~value - low + 1@ // The first dial position maps to zero.
}`),
p('last|Last matching position|Search|Option',
  'Return the one-based position of the last occurrence of target, or zero if it never appears.',
  'Search backward while retaining the original indices. Shift successful positions by one before inserting the sentinel.',
  linear, [['&[4,2,4], 4',3],['&[1], 9',0]],
`fn solve(xs: &[i32], target: i32) -> usize {
    let hit = @xs.iter().rposition(|&x| x == target)~xs.iter().position(|&x| x == target)~xs.iter().rev().position(|&x| x == target)~xs.iter().rposition(|&x| x != target)@; // rposition measures the index from the original beginning.
    let number = hit.map(|i| @i + 1~i~i.saturating_sub(1)~i + 2@); // Convert only a successful zero-based index.
    @number.unwrap_or(0)~number.unwrap_or(1)~number.unwrap_or(xs.len())~number.map_or(0, |_| 1)@ // A missing occurrence is the only case that receives zero.
}`),
p('partition|Move rejected parcels|Ownership|Vectors',
  'Consume signed parcel codes. Return two vectors, first all nonnegative codes, then all negative codes, preserving arrival order within each group. Route accepted parcels first in the branch.',
  'Move each code into exactly one destination and return ownership of both buffers.',
  output, [['vec![-1,2,0,-3]', '([2, 0], [-1, -3])'],['vec![]','([], [])']],
`fn solve(xs: Vec<i32>) -> (Vec<i32>, Vec<i32>) {
    let (mut yes, mut no) = (Vec::new(), Vec::new());
    for code in xs {
        if @code >= 0~code > 0~code >= -1~code == 0@ { // Zero is an accepted parcel code.
            @yes.push(code)~no.push(code)~yes.insert(0, code)~yes.push(-code)@; // Append accepted codes without reversing their order.
        } else {
            @no.push(code)~yes.push(code)~no.insert(0, code)~no.push(-code)@; // Rejected codes retain their original sign and relative order.
        }
    }
    (yes, no)
}`),
p('average|Mean of valid samples|Arithmetic|Iterators',
  'Compute the integer mean of nonnegative readings, rounded down. Return None when no reading qualifies. There are at most 100 readings, each with magnitude at most 100.',
  'Collect the qualifying readings once so the numerator and denominator cover exactly the same sample.',
  'O(n) time and O(n) temporary space.', [['&[-5,0,5,3]','Some(2)'],['&[-1]','None']],
`fn solve(xs: &[i32]) -> Option<i32> {
    let valid: Vec<_> = xs.iter().copied().filter(|&x| @x >= 0~x > 0~x != 0~x <= 0@).collect(); // Zero counts toward the denominator.
    let sum = @valid.iter().sum::<i32>()~xs.iter().sum::<i32>()~valid.iter().copied().max().unwrap_or(0)~valid.len() as i32@; // Only qualifying values contribute to the total.
    sum.checked_div(@valid.len() as i32~xs.len() as i32~valid.len() as i32 + 1~(valid.len() as i32).max(1)@) // checked_div handles an empty sample without dividing by zero.
}`, samples),
p('run|First repeated neighbor|Slices|Search',
  'Find the first pair of equal neighboring readings and return the repeated value. Return None if no such pair exists.',
  'Search adjacent windows in arrival order, stopping at the first match.',
  linear, [['&[1,4,4,2,2]','Some(4)'],['&[1,2,1]','None']],
`fn solve(xs: &[i32]) -> Option<i32> {
    let mut pairs = @xs.windows(2)~xs.windows(3)~xs.chunks_exact(2)~xs.windows(2).rev()@; // Overlapping windows include pairs that cross chunk boundaries.
    let found = pairs.find(|p| @p[0] == p[1]~p[0] != p[1]~p[0] <= p[1]~p[0] >= p[1]@)?; // Equality alone identifies a repeated neighbor.
    Some(@found[0]~found.len() as i32~found[0] - found[1]~found[0].signum()@) // Copy the repeated reading out of the borrowed pair.
}`, [...samples,'&[4,4]']),
];
