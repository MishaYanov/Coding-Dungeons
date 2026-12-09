import {pipeline} from './pipelines.mjs';
import prepare from './prepare.mjs';
import score from './score.mjs';

const missions = [
  ['The last three keys', 'Build a recency-weighted checksum of the keys left in a tiny cache.'],
  ['Longer echoes', 'The echo chamber rewards the longest stretch in which successive run durations never shrink.'],
  ['Calibrate the waystones', 'Estimate typical spacing between distinct waystone coordinates using the lower median gap.'],
  ['The darkest discharge', 'Measure the largest drop between two recorded battery states. Exclude the initial state before the first delta.'],
  ['Training threshold', 'Earn points equal to the increasing subsequence length ending at each arrival. Find when total points first reach six.'],
  ['The flooded causeway', 'A surveyor smooths isolated elevation spikes with a median filter before estimating trapped water.'],
  ['The parity queue', 'After routing traffic into two stable lanes, count the remaining out-of-order pairs by numeric priority.'],
  ['One shared rank', 'Compress coordinates to ranks, then find the cheapest number of rank steps to align every observation.'],
  ['Certified market spans', 'Rate a market by the largest h for which at least h arrivals have backward spans of at least h.'],
  ['Wait for a warmer day', 'Each reading earns its wait for a warmer day. Maximize total rewards without picking adjacent days.'],
  ['One-use complements', 'Only unique keys may open the vault. Count the usable key pairs that sum to three.'],
  ['Crossing the baseline', 'Smooth a signed signal, then count how often it crosses from one nonzero sign to the other.'],
  ['Roll back the archive', 'Replay an undo log before planning the cheapest sequence of file merges for surviving sizes.'],
  ['The customs crossing', 'Discount each cargo group, then plan the cheapest one- or two-group jumps between its net loads.'],
  ['A profitable transmission', 'Decode signed gains and losses from the wire and find the most profitable contiguous burst.'],
  ['One missed alarm', 'Find the longest interval during which the latched alarm is off at most once.'],
  ['The three-phase dial', 'Ignore idle stretches and find the longest consecutive sequence of movements ending in the same phase modulo three.'],
  ['The unmatched register', 'Track unmatched keys. Measure the total movement of that count from zero and back to zero.'],
  ['Records in quick succession', 'Find the shortest time between strict record highs in an evenly sampled stream.'],
  ['Repair the column cipher', 'Read a narrow tablet in alternating column directions, then measure the edits needed to recover its target signature.'],
];

export default missions.map(([title,scenario],i)=>pipeline(title,scenario,prepare[i],score[i]));
