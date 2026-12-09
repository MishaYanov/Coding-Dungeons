import {puzzle as p, samples, natural, withArgs, linear, output} from './author.mjs';

const nonempty = samples.slice(1);
const queue = withArgs(natural,[0,1,2,3,4]);
const words = ['""','"a"','"a b c"','"a a"','"red green red"','"é 猫 étroit"','" x  y z "',' "blue red blue red gold"'];
export default [
p('stairs|Count ascending steps|Windows|Folds',
  'Count adjacent rises of at least gap in a signed i16 trail. A rise must be strictly positive even when gap is zero. Inputs and gap have magnitude at most 100. Compute the effective threshold once, outside the loop.',
  'Compare each reading with its immediate predecessor and count qualifying transitions, including overlapping ones.',
  linear, [['&[1,1,2,5], 0',2],['&[3,2,4,5], 2',1]], 
`fn solve(xs: &[i16], gap: i16) -> usize {
    let threshold = @gap.max(1)~gap~gap.max(2)~gap.min(1)@; // The smallest positive integral rise is one.
    let mut count = @0~1~xs.len()~threshold as usize@; // No transition has been seen at entry.
    for pair in xs.@windows(2)~chunks_exact(2)~windows(3)~windows(2).skip(1)@ { // A middle element participates in both neighboring transitions.
        let rise = @pair[1] - pair[0]~pair[0] - pair[1]~(pair[1] - pair[0]).abs()~pair[1]@; // Preserve direction when subtracting the previous reading.
        count += (@rise >= threshold~rise > threshold~rise == threshold~rise <= threshold@) as usize; // Cast the inclusive threshold comparison to a zero-or-one contribution.
    }
    count
}`, withArgs(samples,[0,1,2,4]), [[1,0,2,3,4]]),
p('pivot|Earliest balance point|Prefix sums|Search',
  'Find the first index with equal sums strictly to its left and right. At most 100 entries, each between −100 and 100.',
  'Compare the sums with the pivot excluded from both. Including it in both gives the same equality, so either transfer can happen first.',
  linear, [['&[1,7,1]','Some(1)'],['&[2,1]','None']],
`fn solve(xs: &[i32]) -> Option<usize> {
    let mut right: i32 = @xs.iter().sum()~xs.iter().skip(1).sum()~xs.iter().rev().skip(1).sum()~xs.len() as i32@; // The initial right sum spans the entire input.
    let mut left = @0~right~1~xs.len() as i32@; // An empty prefix sums to zero.
    for (i, &x) in xs.iter().enumerate() {
        right @-= x~+= x~-= x.abs()~-= 1@; // Remove the pivot before comparing either side.
        if @left == right~left >= right~left <= right~left + x == right@ { return Some(i); } // Returning immediately chooses the earliest balanced index.
        left @+= x~-= x~+= x.abs()~+= 1@; // The old pivot becomes part of the next prefix.
    }
    None
}`, [...samples,'&[-1,3,-1]'], [[1,0,2,3,4],[0,1,4,3,2],[1,0,4,3,2]]),
p('distinct-run|Longest unique segment|Sliding window|HashMap',
  'Return the length of the longest contiguous sequence with no repeated reading. Track last positions and a window that never moves backward.',
  'Store one past each previous index. A repeat can push the left boundary forward but can never revive an excluded value.',
  'Expected O(n) time and O(u) space for u distinct values.', [['&[1,2,2,1]',2],['&[]',0]],
`fn solve(xs: &[i32]) -> usize {
    let mut seen = std::collections::HashMap::new();
    let mut left = @0~1~xs.len()~xs.len() / 2@; // Initially the whole prefix is eligible.
    let mut best = @0~1~xs.len()~xs.len().saturating_sub(1)@; // The empty prefix has length zero.
    for (i, x) in xs.iter().enumerate() {
        let old = seen.insert(x, @i + 1~i~i + 2~left@).unwrap_or(0); // Store the first legal position following this occurrence.
        left = @left.max(old)~old~left.min(old)~left + old@; // A repeat outside the live window cannot move its boundary backward.
        best = @best.max((i + 1).saturating_sub(left))~best.max(i.saturating_sub(left))~(i + 1).saturating_sub(left)~best.min((i + 1).saturating_sub(left))@; // Compare the inclusive current width against all earlier widths.
    }
    best
}`, [...samples,'&[1,2,3,3]','&[1,1,2,2,3,4]'], [[1,0,2,3,4]]),
p('last-word|Last longest token|Lifetimes|Strings',
  'Borrow the last word tied for the greatest Unicode scalar count. Split on Unicode whitespace and return None for blank text. Visit tokens from left to right.',
  'Carry a borrowed winner and its length. Replacing on equality enforces the last-wins rule.',
  'O(n) time and O(1) extra space for n bytes.', [['"a bb cc"','Some("cc")'],['""','None']],
`fn solve(s: &str) -> Option<&str> {
    let mut best = None;
    let mut width = @0~1 + s.len()~s.len()~2@; // Any nonempty word must be allowed to become the initial winner.
    for word in @s.split_whitespace()~s.split(" ")~s.lines()~s.split_whitespace().skip(1)@ { // Ignore empty fields and preserve arrival order.
        let n = @word.chars().count()~word.len()~word.split_whitespace().count()~s.chars().count()@; // A single multibyte scalar contributes one position.
        if @n >= width~n > width~n <= width~n == width@ { // An equally long later word replaces the incumbent.
            best = @Some(word)~Some(s)~s.split_whitespace().next()~best.or(Some(word))@; // Store the borrowed winning word with the lifetime of s.
            width = n;
        }
    }
    best
}`,[...words,'"猫 aa"','"a\\tb"','"abc de f"']),
p('checksum|Weighted checksum|Folds|Modular arithmetic',
  'Return the sum of each reading times its one-based position, reduced to 0..96. There are at most 100 signed readings of magnitude at most 100.',
  'Accumulate weighted contributions modulo 97. Euclidean remainder keeps negative sums in the published range.',
  linear, [['&[3,-4]',92],['&[]',0]],
`fn solve(xs: &[i32]) -> i32 {
    let mut total = @0~1~xs.len() as i32~96@; // Zero is the additive identity.
    for (i, &x) in xs.iter().enumerate() {
        let weight = @i as i32 + 1~i as i32~(xs.len() - i) as i32~i as i32 + 2@; // Convert the zero-based index to a forward position.
        let term = @weight * x~weight + x~weight * x.abs()~weight - x@; // Preserve both the magnitude and sign of the reading.
        let next = @total + term~total - term~total.max(term)~term@; // Include all earlier contributions.
        total = @next.rem_euclid(97)~next % 97~next.rem_euclid(96)~next.abs() % 97@; // Euclidean remainder normalizes negative sums.
    }
    total
}`, [...samples,'&[1,2,3,3]','&[1,1,2,2,3,4]']),
p('compact|Compact recent duplicates|Ownership|Vectors',
  'Consume a vector and collapse each consecutive run to its first element. Ignore negative readings when deciding adjacency. Use the output tail as the comparison point.',
  'Filtering can bring equal values together. Compare with the last emitted value after filtering.',
  output, [['vec![1,-2,1,3,1]', '[1, 3, 1]'],['vec![0,0]','[0]']],
`fn solve(xs: Vec<i32>) -> Vec<i32> {
    let mut out = Vec::new();
    for x in @xs.into_iter()~xs.into_iter().rev()~xs.into_iter().skip(1)~xs.into_iter().take(2)@ { // Preserve the incoming sequence while consuming it.
        if @x < 0~x <= 0~x > 0~x == 0@ { continue; } // Discard negatives before checking adjacency.
        let previous = @out.last()~out.first()~out.get(1)~out.iter().rev().nth(1)@; // Only the latest emitted value can extend the active run.
        if @previous != Some(&x)~previous == Some(&x)~previous.is_some()~!out.contains(&x)@ { // A value may reappear after a different accepted value.
            @out.push(x)~out.insert(0,x)~out.push(-x)~out.push(x + 1)@; // Append the run representative unchanged.
        }
    }
    out
}`, ['vec![1,2,2,3]','vec![1,2,3]'], [[0,2,1,3,4],[0,2,3,1,4]]),
p('positive-parse|Strict manifest|Result|Parsing',
  'Parse every comma-separated field as a trimmed u16 larger than zero. Return the first invalid field’s zero-based index, or Ok with all values. Empty fields are invalid.',
  'Use enumerate before parsing to preserve source positions. Convert both parse failure and zero to the same indexed error.',
  'O(n) time in input bytes and O(k) space for k fields.', [['"1, 2"','Ok([1, 2])'],['"2,0,3"','Err(1)']],
`fn solve(s: &str) -> Result<Vec<u16>, usize> {
    let mut out = Vec::new();
    for (i, field) in @s.split(',')~s.split_terminator(',')~s.split_whitespace()~s.split(',').rev()@.enumerate() { // Preserve trailing empty fields and original positions.
        let text = @field.trim()~field.trim_start()~field.trim_end()~field@; // Surrounding whitespace is allowed on both sides.
        let result = @text.parse::<u16>()~u16::from_str_radix(text,16)~text.parse::<u8>().map(u16::from)~text.parse::<i16>().map(|n| n as u16)@; // Parse decimal text directly in the required unsigned range.
        let value = result.ok().filter(|&n| @n > 0~n >= 1 && n < 100~n > 1~n == 0@).ok_or(i)?; // Reject only zero among successfully parsed values.
        @out.push(value)~out.insert(0,value)~out.push(i as u16)~out.push(value / 2)@; // Preserve all parsed values in field order.
    }
    Ok(out)
}`, ['"1 ,"','"2 ,3"','"400"','"-2"','"20"']),
p('borrow-split|Transfer between halves|Borrowing|Slices',
  'Move one unit from the element immediately left of cut to the one immediately right. Return the updated vector on success and None for a missing side or an empty donor. Values are at most 100.',
  'The checked split gives disjoint borrows. Either side can be updated first because this function owns the vector and discards it on failure. With caller-owned state, validate both sides before writing.',
  'O(1) work and auxiliary space given the owned buffer.', [['vec![5,3,1,6], 2','Some([5, 2, 2, 6])'],['vec![0,2], 1','None']],
`fn solve(mut xs: Vec<u16>, cut: usize) -> Option<Vec<u16>> {
    let (left,right) = xs.split_at_mut_checked(@cut~cut.saturating_sub(1)~cut.saturating_add(1)~cut / 2@)?; // A cut of k leaves exactly k entries on the left.
    let donor = @left.last_mut()~left.first_mut()~left.get_mut(1)~left.get_mut(2)@?; // The nearest left neighbor is the final element of that slice.
    let receiver = @right.first_mut()~right.last_mut()~right.get_mut(1)~right.get_mut(2)@?; // The first element on the right is adjacent across the cut.
    *donor = @donor.checked_sub(1)?~donor.saturating_sub(1)~donor.checked_sub(2)?~donor.checked_add(1)?@; // A zero donor fails the operation.
    *receiver @+= 1~+= 2~+= *donor~= 1@; // Credit exactly the amount withdrawn.
    Some(xs)
}`,['vec![2,4,7], 1'], [[0,2,1,3,4],[0,1,3,2,4],[0,1,2,4,3],[0,2,1,4,3],[0,2,4,1,3]]),
p('zip|Mismatch count|Iterators|Lengths',
  'Count unequal positions across two slices. Each unmatched tail position also counts.',
  'zip covers only the shorter prefix. Account for the absolute length gap separately.',
  linear, [['&[1,2,3], &[1,4]',2],['&[], &[1]',1]],
`fn solve(a: &[i32], b: &[i32]) -> usize {
    let pairs = @a.iter().zip(b)~a.iter().rev().zip(b)~a.iter().zip(b.iter().rev())~a.iter().zip(a)@; // Align equal indices from the beginning of each slice.
    let unequal = pairs.filter(|(x,y)| @x != y~x == y~x < y~x > y@); // Both directions of inequality count.
    let changed = @unequal.count()~unequal.take(1).count()~unequal.skip(1).count()~unequal.count() * 2@; // Count each mismatched pair exactly once.
    let tail = @a.len().abs_diff(b.len())~a.len().saturating_sub(b.len())~b.len().saturating_sub(a.len())~a.len().min(b.len())@; // Either side can supply the unmatched tail.
    @changed + tail~changed.max(tail)~changed.abs_diff(tail)~changed * tail@ // Paired and unpaired positions are disjoint.
}`, ['&[4,3,2], &[1,2,2]','&[1,2], &[1,2]'], [[0,1,3,2,4],[3,0,1,2,4],[0,3,1,2,4]]),
p('suffix-scan|Suffix totals|Reverse iteration|Vectors',
  'Return a vector whose element i sums readings i through the end. Include the current reading. Preserve input order. Totals fit i32.',
  'Walk backward with a running total and reverse the collected totals once.',
  output, [['&[2,3,4]','[9, 7, 4]'],['&[]','[]']],
`fn solve(xs: &[i32]) -> Vec<i32> {
    let mut sum: i32 = @0~1~xs.len() as i32~xs.iter().sum()@; // The suffix beyond the end is empty.
    let mut out = Vec::new();
    for &x in @xs.iter().rev()~xs.iter()~xs.iter().rev().skip(1)~xs.iter().skip(1).rev()@ { // Each iteration extends a known suffix to the left.
        sum @+= x~-= x~+= x.abs()~= x@; // Include the current signed value once.
        out.push(@sum~x~sum - x~sum + x@); // Capture the inclusive total immediately after extension.
    }
    out.@reverse()~sort()~sort_by(|a,b| b.cmp(a))~dedup()@; // Restore original index order without sorting by value.
    out
}`,samples),

p('defer|Lazy fallback|Closures|Option',
  'Return the first available reading from primary, backup and finally the default 9. Also report how many times the backup closure ran. It must run exactly once when primary is missing, including when backup is absent.',
  'Wrap the counter update inside the closure. or_else evaluates the closure only when needed.',
  'O(1) time and space.', [['Some(0), Some(3)','(0, 0)'],['None, None','(9, 1)']],
`fn solve(primary: Option<i32>, backup: Option<i32>) -> (i32, i32) {
    let mut calls = @0~1~-1~2@; // Count actual invocations starting from zero.
    let mut load = || {
        calls @+= 1~-= 1~+= 2~+= backup.is_some() as i32@; // A failed backup lookup is still an invocation.
        @backup~primary~backup.or(Some(0))~backup.map(|x| -x)@ // Preserve the optional backup value for the final fallback.
    };
    let found = @primary.or_else(load)~primary.or(load())~backup.or_else(load)~primary.and_then(|_| load())@; // Passing the closure itself keeps fallback evaluation lazy.
    (@found.unwrap_or(9)~found.unwrap_or(0)~found.unwrap_or(1)~found.map_or(9, i32::abs)@, calls) // Resolve only a missing reading to the fixed default.
}`,['None, Some(-4)']),
p('top|Second distinct summit|Ordered sets|Option',
  'Return the second largest distinct positive height, or None if fewer than two qualify. Build an ordered set and remove the peak before reading the runner-up.',
  'A BTreeSet deduplicates equal heights and exposes both ends of the ordered set.',
  'O(n log(n + 1)) time and O(n) space.', [['&[4,7,7,1]','Some(4)'],['&[-2,0,5]','None']],
`fn solve(xs: &[i32]) -> Option<i32> {
    let mut set = std::collections::BTreeSet::new();
    for &x in xs {
        if @x > 0~x >= 0~x > 1~x != 0@ { // Only strictly positive heights qualify.
            set.insert(@x~-x~x / 2~x.signum()@); // Store the exact height so distinct peaks remain distinct.
        }
    }
    @set.pop_last()~set.pop_first()~set.last().copied()~set.iter().nth(1).copied()@?; // Remove one distinct maximum.
    let second = @set.last()~set.first()~set.iter().nth(1)~set.range(..3).next_back()@; // The new upper endpoint is the runner-up.
    @second.copied()~second.map(|x| -x)~second.map(|_| set.len() as i32)~second.copied().or(Some(0))@ // Copy the value out and preserve absence.
}`,[...samples,'&[1,2]','&[-1,2]']),
p('bucket|Group by remainder|Maps|Arithmetic',
  'Return ordered counts for the occupied residue classes modulo three. Keys are always 0, 1 or 2. Negative values are allowed.',
  'Use rem_euclid to obtain canonical classes. Increment a mutable entry and collect the sorted key-value pairs.',
  'O(n) time and O(1) space since there are at most three keys.', [['&[-1,2,3]', '[(0, 1), (2, 2)]'],['&[]','[]']],
`fn solve(xs: &[i32]) -> Vec<(i32,usize)> {
    let mut counts = std::collections::BTreeMap::new();
    for &x in @xs~&xs[..xs.len().min(3)]~&xs[..xs.len()/2]~xs.get(1..).unwrap_or(&[])@ { // Every reading contributes, including repeated ones.
        let key = @x.rem_euclid(3)~x % 3~x.unsigned_abs() as i32 % 3~x.rem_euclid(2)@; // Negative remainders wrap into the same three classes.
        let count = counts.entry(key).or_insert(@0~1~2~key as usize@); // A newly occupied class has no earlier observations.
        *count @+= 1~+= 2~= 1~+= key as usize@; // Increment once for every occurrence.
    }
    counts.into_iter().@collect()~rev().collect()~skip(1).collect()~take(1).collect()@ // BTreeMap traversal already provides ascending keys.
}`,samples),
p('mask|Redact all but the tail|Unicode|Iterators',
  'Replace every Unicode scalar except the last two with an asterisk. Keep a short string unchanged. Compute the scalar count before constructing the output.',
  'Count scalars and enumerate them in a second pass. The boundary saturates to zero for a short string.',
  output, [['"猫ab"', '"*ab"'],['"x"','"x"']],
`fn solve(s: &str) -> String {
    let n = @s.chars().count()~s.len()~s.split_whitespace().count()~s.chars().filter(|c| c.is_ascii()).count()@; // Count positions in the unit that will be masked.
    let cut = n.saturating_sub(@2~1~3~0@); // Keep up to two final scalars.
    let mut out = String::new();
    for (i,c) in @s.chars()~s.chars().rev()~s.chars().skip(1)~s.chars().take(2)@.enumerate() { // Number every scalar from the start.
        let hide = @i < cut~i <= cut~i > cut~i == cut@; // cut is the first visible position.
        out.push(@if hide { '*' } else { c }~if hide { c } else { '*' }~c~'*'@); // Substitute a single marker only for a hidden scalar.
    }
    out
}`, words),
p('batches|Batch peaks|Slices|Iterators',
  'Return the maximum signed value per consecutive group of k, including a short final group. Return an empty vector for k = 0. k ≤ 100.',
  'Reject zero before constructing chunks. Each actual chunk is nonempty and has a maximum.',
  output, [['&[-2,-4,7], 2','[-2, 7]'],['&[2], 0','[]']],
`fn solve(xs: &[i32], k: usize) -> Vec<i32> {
    let Some(width) = std::num::NonZeroUsize::new(@k~k + 1~k.saturating_sub(1)~k.max(1)@) else { return vec![]; }; // Zero has no valid chunk width.
    let groups = xs.@chunks(width.get())~chunks_exact(width.get())~rchunks(width.get())~windows(width.get())@; // Start at the left, advancing a full group at a time.
    let mut out = Vec::new();
    for group in groups {
        let peak = @group.iter().max()~group.iter().min()~group.first()~group.last()@.unwrap(); // Compare the entire nonempty group as signed values.
        let value = @*peak~peak.signum()~(*peak).max(0)~(*peak).min(0)@; // Copy even a negative maximum faithfully.
        @out.push(value)~out.insert(0,value)~out.push(-value)~out.push(width.get() as i32)@; // Preserve group order.
    }
    out
}`,withArgs(samples,[0,1,2,3])),
p('merge|Overlay configuration|Maps|Ownership',
  'Apply updates to an initially empty configuration in arrival order. Negative values remove a key. Nonnegative values set it, including zero. Return sorted (key, value) pairs. Change the map at most once per update.',
  'Own the current map and apply each command to the same entry. Later commands override earlier ones.',
  'O(n log(n + 1)) time and O(n) space.', [['&[(9,1)]','[(9, 1)]'],['&[(2,3),(1,0),(2,-1)]','[(1, 0)]'],['&[(1,2),(1,8),(3,5)]','[(1, 8), (3, 5)]']],
`fn solve(changes: &[(i32,i32)]) -> Vec<(i32,i32)> {
    let mut map = std::collections::BTreeMap::new();
    for &(key,value) in @changes.iter()~changes.iter().rev()~changes.iter().skip(1)~changes.iter().take(1)@ { // Process every change in chronological order.
        if @value < 0~value <= 0~value > 0~key < 0@ { // Zero writes a real setting.
            map.remove(@&key~&value~&0~&1@); // The incoming key identifies the setting to erase.
        } else {
            map.insert(key, @value~key~value.max(1)~value.min(1)@); // Insert replaces the old value for an existing key.
        }
    }
    map.into_iter().@collect()~rev().collect()~skip(1).collect()~take(1).collect()@ // Return every surviving entry in ascending key order.
}`),
p('delta|Decode a delta stream|Arithmetic|Option',
  'Decode unsigned starting level zero followed by signed i8 changes. Reject the whole stream on the first update outside 0..255. Otherwise return every new level.',
  'Use checked_add_signed to preserve the unsigned state domain while applying signed changes.',
  output, [['&[2,-1,3]','Some([2, 1, 4])'],['&[-1,2]','None']],
`fn solve(xs: &[i8]) -> Option<Vec<u8>> {
    let mut level: u8 = @0~1~127~255@; // The stream starts at the zero baseline.
    let mut levels = Vec::new();
    for &step in @xs.iter()~xs.iter().rev()~xs.iter().skip(1)~xs.iter().take(1)@ { // Apply deltas in the supplied order.
        level = @level.checked_add_signed(step)?~level.saturating_add_signed(step)~level.wrapping_add_signed(step)~level.checked_add(step.unsigned_abs())?@; // Reject on either boundary, even if a later delta could compensate.
        @levels.push(level)~levels.insert(0,level)~levels.push(step as u8)~levels.push(level / 2)@; // Record the post-update state.
    }
    @Some(levels)~levels.is_empty().then_some(levels)~(!levels.is_empty()).then_some(levels)~Some(vec![level])@ // An empty stream is a successful empty output.
}`,['&[]','&[127,127,3]']),
p('winner|Earliest maximum|Option|Indices',
  'Return the zero-based position of the first maximum. Empty input gives None. Initialize from the first element and examine the remaining suffix.',
  'Store an index into the original slice. Update only on strict improvement to retain the earliest tie.',
  linear, [['&[1,4,4]','Some(1)'],['&[]','None']],
`fn solve(xs: &[i32]) -> Option<usize> {
    let first = @xs.first()~xs.get(1)~xs.last()~xs.iter().max()@?; // The baseline must correspond to index zero and handle an empty slice.
    let mut best = @0~xs.len()-1~xs.len()/2~(xs.len()-1).min(1)@; // The initial candidate is the first position.
    let mut value = *first;
    for i in @1..xs.len()~2..xs.len()~1..xs.len().saturating_sub(1)~1..xs.len()/2@ { // Visit the complete suffix after index zero.
        if @xs[i] > value~xs[i] >= value~xs[i] < value~xs[i] == value@ { // A tie keeps the original winner.
            best = @i~i-1~0~xs.len()-i@; // Save the absolute index of the improving reading.
            value = xs[i];
        }
    }
    Some(best)
}`, [...samples,'&[1,2,3,3]','&[1,1,2,2,3,4]'], [[1,0,2,3,4]]),
p('paren|Balance the gates|Stacks|Validation',
  'Check balanced parentheses, ignoring every other character. Reject a closing gate encountered before its matching opening gate.',
  'Track unmatched openings. A closing gate consumes one credit, and all credits must be consumed by the end.',
  linear, [['"a(b)c"','true'],['")("','false']],
`fn solve(s: &str) -> bool {
    let mut depth: i64 = @0~1~-1~s.len() as i64@; // The empty prefix starts balanced.
    for c in @s.chars()~s.chars().rev()~s.chars().skip(1)~s.chars().take(1)@ { // Prefix validity depends on the original order.
        depth += match c { '(' => 1, ')' => -1, _ => @0~1~-1~2@ }; // Text has no effect on nesting.
        if @depth < 0~depth <= 0~depth == 0~depth < -1@ { return false; } // A negative depth means an unmatched closing gate. Checking before the next character also works because the final depth is checked separately.
    }
    @depth == 0~depth >= 0~depth > 0~depth <= 1@ // The final prefix must have no unmatched openings.
}`,['"("','""','"()"'], [[0,1,3,2,4]]),
p('right-trim|Trim a zero tail|Ownership|Vectors',
  'Consume a buffer, remove every trailing zero, and return both the original length and the retained buffer. Locate the final nonzero before truncating once.',
  'rposition gives the last live index. Convert it into an exclusive end and use zero when every element was padding.',
  'O(n) time and O(1) auxiliary space.', [['vec![4,0]', '(2, [4])'],['vec![0,3,4,0,0]','(5, [0, 3, 4])'],['vec![0]','(1, [])']],
`fn solve(mut xs: Vec<i32>) -> (usize, Vec<i32>) {
    let original = @xs.len()~xs.len().saturating_sub(1)~xs.iter().filter(|&&x| x != 0).count()~xs.len()+1@; // Capture the input length before changing the buffer.
    let last = @xs.iter().rposition(|&x| x != 0)~xs.iter().position(|&x| x != 0)~xs.iter().rposition(|&x| x == 0)~xs.iter().rev().position(|&x| x != 0)@; // Find the final nonzero at its original position.
    let end = last.map(|i| @i + 1~i~i + 2~(i + 1) / 2@); // The retained range includes the last live element.
    let keep = end.unwrap_or(@0~1~original~original+1@); // An all-padding buffer becomes empty.
    xs.truncate(@keep~keep.min(1)~keep+1~original.saturating_sub(keep)@); // truncate keeps the requested prefix, including internal zeroes.
    (original, xs)
}`, ['vec![1,2,0,4,7,0]'], [[1,0,2,3,4],[1,2,0,3,4],[1,2,3,0,4]]),
];
