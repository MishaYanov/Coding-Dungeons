import {pipeline} from './pipelines.mjs';
import ingest from './ingest.mjs';
import prepare from './prepare.mjs';
import score from './score.mjs';

// Recombine expert algorithms behind independent protocol boundaries. The
// incoming stream has a different contract in every mission.
const missions = [
  [10, 'Retries at the key vault', 'Suppress duplicate requests before updating the LRU cache. Count complementary pairs among its final residents.'],
  [9, 'The silent frame', 'Decode complete frames. Compress equal frame sums into run lengths, then maximize the total length of nonadjacent runs.'],
  [12, 'The vanished waystones', 'Replay coordinate revisions, measure gaps between active waystones and plan the cheapest merges of those gap sizes.'],
  [17, 'The reservation ledger', 'Convert accepted reservations into signed changes. Feed them into a separately clamped battery and measure total travel of its recorded states from zero and back.'],
  [8, 'Two survey crews', 'Reconcile two halves of a survey using a scoped worker, then compute the H-index of increasing subsequence lengths.'],
  [3, 'Backpressure at the falls', 'Model dropped readings in a bounded channel before smoothing the drained stream and measuring its worst decline.'],
  [0, 'Repair the parity manifest', 'Normalize encoded readings with copy on write. Route them into parity lanes and checksum the resulting order.'],
  [19, 'Retry fingerprint', 'Turn successful operations into attempt numbers. Compress those numbers to ranks and measure the edits needed to recover the target signature.'],
  [1, 'The wandering coordinate', 'Decode position deltas and compute backward spans. Find the longest nondecreasing streak of span lengths.'],
  [15, 'The unpublished forecast', 'Use only the last published snapshot. Convert it to waiting times for a warmer reading, then find the longest interval with at most one zero wait.'],
  [18, 'Lease collision audit', 'Apply the lease cooldown. Keep keys granted exactly once, then find the closest pair among those keys.'],
  [14, 'Late telemetry', 'Reject excessively late timestamps before smoothing. Find the largest sum in a contiguous burst of smoothed values.'],
  [6, 'A delayed rollback', 'Forward only ready batches to the rollback log. Count inversions among the surviving stack values.'],
  [5, 'The broken survey packet', 'Stop decoding at the first bad checksum. Discount groups of elevations and estimate water trapped by the resulting profile.'],
  [11, 'The nibble compass', 'Pack a stream of nibbles, decode each byte as a signed ZigZag value, and count directional reversals.'],
  [16, 'A noisy three-phase alarm', 'Debounce before updating the alarm. Find the longest interval containing a multiple of three active readings, counting zero as a multiple.'],
  [4, 'Unfold the dial', 'Reconstruct arrival order from opposite ends. Return the first movement count at which net displacement reaches six.'],
  [7, 'Balance the timestamp register', 'Coalesce events by timestamp. Track odd multiplicities of the totals, then minimize movement needed to equalize those counts.'],
  [2, 'Records after an outage', 'Replay breaker outages. Find the lower median index of strict records within the forwarded stream.'],
  [13, 'The scrambled causeway', 'Reassemble a contiguous packet prefix. Traverse its three-column height map and find the cheapest route along that traversal.'],
];

export default missions.map(([j,title,scenario],i)=>pipeline(title,scenario,prepare[i],score[j],ingest[i]));
