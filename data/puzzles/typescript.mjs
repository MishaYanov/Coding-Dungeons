// Generated from work/scripts/typescript-puzzles by validate-typescript-puzzles.mjs --write.
export default [
  {
    "id": "ts-watch-post",
    "revision": 1,
    "title": "The Watch Post",
    "topics": [
      "Arrays",
      "Filtering"
    ],
    "problem": "Given signed integer watch readings, discard zero and negatives, double the survivors, then return their sum. An empty watch scores zero.",
    "examples": [
      "solve([-4,0,1,3]) → 8",
      "solve([]) → 0"
    ],
    "approach": "Filter before transforming. The initial accumulator also covers an empty array.",
    "complexity": "O(n) time and O(n) temporary space.",
    "lines": [
      "function solve(readings: number[]): number {",
      {
        "correct": "  const live = readings.filter(n => n > 0);",
        "why": "Only positive readings count, including one.",
        "wrong": [
          {
            "text": "  const live = readings.filter(n => n < 0);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns -8."
          },
          {
            "text": "  const live = readings.filter(n => n > 1);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns 6."
          },
          {
            "text": "  const live = readings.filter(n => n !== 0);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  const scores = live.map(n => 2 * n);",
        "why": "Double each surviving reading exactly once.",
        "wrong": [
          {
            "text": "  const scores = live.map(n => n + 2);",
            "why": "Expected 2 for [1]. This version returns 3."
          },
          {
            "text": "  const scores = live.map(n => n * n);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns 10."
          },
          {
            "text": "  const scores = live.map(n => n);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns 4."
          }
        ]
      },
      {
        "correct": "  return scores.reduce((total, n) => total + n, 0);",
        "why": "Addition accumulates every score. Zero is its identity.",
        "wrong": [
          {
            "text": "  return scores.reduce((total, n) => total - n, 0);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns -8."
          },
          {
            "text": "  return scores.reduce((total, n) => total + 1, 0);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns 2."
          },
          {
            "text": "  return scores.reduce((total, n) => Math.max(total, n), 0);",
            "why": "Expected 8 for [-4,0,1,3]. This version returns 6."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-last-scroll",
    "revision": 1,
    "title": "The Last Scroll",
    "topics": [
      "Strings",
      "Unicode"
    ],
    "problem": "Trim outer whitespace, split the remaining name into Unicode code points, and return its last code point or ? for an empty name.",
    "examples": [
      "solve(\" mage🦉  \") → \"🦉\"",
      "solve(\"   \") → \"?\""
    ],
    "approach": "A JavaScript string uses UTF-16 code units. Array.from follows its code point iterator, keeping a supplementary character together.",
    "complexity": "O(n) time and O(n) space.",
    "lines": [
      "function solve(name: string): string {",
      {
        "correct": "  const clean = name.trim();",
        "why": "Discard whitespace at both ends while preserving case.",
        "wrong": [
          {
            "text": "  const clean = name.trimStart();",
            "why": "Expected \"🦉\" for \" mage🦉  \". This version returns \" \"."
          },
          {
            "text": "  const clean = name.toUpperCase().trim();",
            "why": "Expected \"a\" for \"a\". This version returns \"A\"."
          },
          {
            "text": "  const clean = name.slice(0, -1).trim();",
            "why": "Expected \"a\" for \"a\". This version returns \"?\"."
          }
        ]
      },
      {
        "correct": "  const points = Array.from(clean);",
        "why": "Iteration keeps each code point intact.",
        "wrong": [
          {
            "text": "  const points = clean.split(\"\");",
            "why": "Expected \"🦉\" for \" mage🦉  \". This version returns \"\\udd89\"."
          },
          {
            "text": "  const points = Array.from(clean).slice(1);",
            "why": "Expected \"a\" for \"a\". This version returns \"?\"."
          },
          {
            "text": "  const points = [clean];",
            "why": "Expected \"🦉\" for \" mage🦉  \". This version returns \"mage🦉\"."
          }
        ]
      },
      {
        "correct": "  return points.at(-1) ?? \"?\";",
        "why": "Negative one indexes from the end. An absent element needs the fallback.",
        "wrong": [
          {
            "text": "  return points.at(-2) ?? \"?\";",
            "why": "Expected \"🦉\" for \" mage🦉  \". This version returns \"e\"."
          },
          {
            "text": "  return points.at(0) ?? \"?\";",
            "why": "Expected \"🦉\" for \" mage🦉  \". This version returns \"m\"."
          },
          {
            "text": "  return points.at(-1) ?? \"\";",
            "why": "Expected \"?\" for \"   \". This version returns \"\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-first-seal",
    "revision": 1,
    "title": "First Seal Wins",
    "topics": [
      "Sets",
      "Stable order"
    ],
    "problem": "Normalize seal names to lowercase without trimming. Drop repeated names in first-seen order, then join them with a slash.",
    "examples": [
      "solve([\"B\",\"a\",\"b\"]) → \"b/a\"",
      "solve([]) → \"\""
    ],
    "approach": "Normalize before deduplicating, since two spellings can identify one seal. Set iteration preserves insertion order.",
    "complexity": "Expected O(n) time and O(n) space in total text length plus item count.",
    "lines": [
      "function solve(names: string[]): string {",
      {
        "correct": "  const folded = names.map(s => s.toLowerCase());",
        "why": "Case folds together equivalent seals. Spaces are significant.",
        "wrong": [
          {
            "text": "  const folded = names.map(s => s.toUpperCase());",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"B/A\"."
          },
          {
            "text": "  const folded = names.map(s => s.toLowerCase().trim());",
            "why": "Expected \" a /a\" for [\" A \",\"A\"]. This version returns \"a\"."
          },
          {
            "text": "  const folded = names.map(s => s);",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"B/a/b\"."
          }
        ]
      },
      {
        "correct": "  const unique = [...new Set(folded)];",
        "why": "A Set preserves the insertion position of the first occurrence.",
        "wrong": [
          {
            "text": "  const unique = [...new Set(folded)].sort();",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"a/b\"."
          },
          {
            "text": "  const unique = folded;",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"b/a/b\"."
          },
          {
            "text": "  const unique = folded.filter((s,i) => folded.lastIndexOf(s) === i);",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"a/b\"."
          }
        ]
      },
      {
        "correct": "  return unique.join(\"/\");",
        "why": "Put exactly one slash between successive names.",
        "wrong": [
          {
            "text": "  return unique.join(\"\");",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"ba\"."
          },
          {
            "text": "  return unique.join(\",\");",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"b,a\"."
          },
          {
            "text": "  return unique.slice(1).join(\"/\");",
            "why": "Expected \"b/a\" for [\"B\",\"a\",\"b\"]. This version returns \"a\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-stock-floor",
    "revision": 1,
    "title": "Emergency Stock",
    "topics": [
      "Nullish values",
      "Arithmetic"
    ],
    "problem": "Read an optional stock value. Missing or null means ten, zero is real. Subtract the requested nonnegative amount and clamp the remainder at zero.",
    "examples": [
      "solve({\"stock\":0,\"requested\":2}) → 0",
      "solve({\"requested\":3}) → 7"
    ],
    "approach": "Nullish coalescing preserves zero. Clamp only after computing the remainder.",
    "complexity": "O(1) time and space.",
    "lines": [
      "function solve(input: {stock?: number | null, requested: number}): number {",
      {
        "correct": "  const stock = input.stock ?? 10;",
        "why": "Both null and undefined select ten.",
        "wrong": [
          {
            "text": "  const stock = input.stock || 10;",
            "why": "Expected 0 for {\"stock\":0,\"requested\":2}. This version returns 8."
          },
          {
            "text": "  const stock = input.stock ?? 0;",
            "why": "Expected 7 for {\"requested\":3}. This version returns 0."
          },
          {
            "text": "  const stock = input.stock === null ? 10 : input.stock ?? 1;",
            "why": "Expected 7 for {\"requested\":3}. This version returns 0."
          }
        ]
      },
      {
        "correct": "  const left = stock - input.requested;",
        "why": "Each requested unit consumes one stored unit.",
        "wrong": [
          {
            "text": "  const left = stock + input.requested;",
            "why": "Expected 0 for {\"stock\":0,\"requested\":2}. This version returns 2."
          },
          {
            "text": "  const left = input.requested - stock;",
            "why": "Expected 0 for {\"stock\":0,\"requested\":2}. This version returns 2."
          },
          {
            "text": "  const left = stock;",
            "why": "Expected 7 for {\"requested\":3}. This version returns 10."
          }
        ]
      },
      {
        "correct": "  return Math.max(0, left);",
        "why": "A deficit leaves zero units and a surplus survives.",
        "wrong": [
          {
            "text": "  return left;",
            "why": "Expected 0 for {\"stock\":0,\"requested\":2}. This version returns -2."
          },
          {
            "text": "  return Math.abs(left);",
            "why": "Expected 0 for {\"stock\":0,\"requested\":2}. This version returns 2."
          },
          {
            "text": "  return Math.max(1, left);",
            "why": "Expected 0 for {\"stock\":0,\"requested\":2}. This version returns 1."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-page-chests",
    "revision": 1,
    "title": "Chest Allocation",
    "topics": [
      "Rounding",
      "Arithmetic"
    ],
    "problem": "Given nonnegative item count and positive capacity, load every full chest, then count the leftover items and return the total number of chests needed.",
    "examples": [
      "solve([10,4]) → 3",
      "solve([0,3]) → 0"
    ],
    "approach": "The quotient counts full loads. Reserve one extra chest exactly when some items remain.",
    "complexity": "O(1) time and space.",
    "lines": [
      "function solve([count, capacity]: number[]): number {",
      {
        "correct": "  const full = Math.floor(count / capacity);",
        "why": "Only completed loads count as full.",
        "wrong": [
          {
            "text": "  const full = Math.floor(count / (capacity + 1));",
            "why": "Expected 4 for [4,1]. This version returns 3."
          },
          {
            "text": "  const full = Math.floor(count / capacity) + 1;",
            "why": "Expected 0 for [0,3]. This version returns 1."
          },
          {
            "text": "  const full = Math.floor(capacity / (count + 1));",
            "why": "Expected 3 for [10,4]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  const left = count - full * capacity;",
        "why": "Remove the items already placed in full chests.",
        "wrong": [
          {
            "text": "  const left = count - full;",
            "why": "Expected 2 for [8,4]. This version returns 3."
          },
          {
            "text": "  const left = count - (full + 1) * capacity;",
            "why": "Expected 3 for [10,4]. This version returns 2."
          },
          {
            "text": "  const left = count - capacity;",
            "why": "Expected 2 for [8,4]. This version returns 3."
          }
        ]
      },
      {
        "correct": "  return full + Number(left > 0);",
        "why": "All remaining items fit in one extra chest.",
        "wrong": [
          {
            "text": "  return full + left;",
            "why": "Expected 3 for [10,4]. This version returns 4."
          },
          {
            "text": "  return full + Number(left >= 0);",
            "why": "Expected 0 for [0,3]. This version returns 1."
          },
          {
            "text": "  return full;",
            "why": "Expected 3 for [10,4]. This version returns 2."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-key-prefix",
    "revision": 1,
    "title": "Route Prefix",
    "topics": [
      "Strings",
      "Parsing"
    ],
    "problem": "Split a slash-delimited route, discard empty segments, and return its first nonempty segment or root. Keep spaces.",
    "examples": [
      "solve(\"//a/b\") → \"a\"",
      "solve(\"///\") → \"root\""
    ],
    "approach": "Repeated separators can produce empty fields. Remove those fields before choosing the head.",
    "complexity": "O(n) time and space for n input characters.",
    "lines": [
      "function solve(path: string): string {",
      {
        "correct": "  const parts = path.split(\"/\");",
        "why": "Use every slash as a delimiter, including a leading slash.",
        "wrong": [
          {
            "text": "  const parts = path.split(\"//\");",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"a/b\"."
          },
          {
            "text": "  const parts = path.split(\"/\", 1);",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"root\"."
          },
          {
            "text": "  const parts = path.split(\"\");",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"/\"."
          }
        ]
      },
      {
        "correct": "  const kept = parts.filter(part => part.length > 0);",
        "why": "A single space and a single letter are both valid names.",
        "wrong": [
          {
            "text": "  const kept = parts.filter(part => part.length > 1);",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"root\"."
          },
          {
            "text": "  const kept = parts.filter(part => part.trim().length > 0);",
            "why": "Expected \" \" for \" /x\". This version returns \"x\"."
          },
          {
            "text": "  const kept = parts.filter(part => part.length === 0);",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"\"."
          }
        ]
      },
      {
        "correct": "  return kept[0] ?? \"root\";",
        "why": "Select the first surviving segment, with a default for no match.",
        "wrong": [
          {
            "text": "  return kept.at(-1) ?? \"root\";",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"b\"."
          },
          {
            "text": "  return kept[1] ?? \"root\";",
            "why": "Expected \"a\" for \"//a/b\". This version returns \"b\"."
          },
          {
            "text": "  return kept[0] ?? \"\";",
            "why": "Expected \"root\" for \"///\". This version returns \"\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-first-loss",
    "revision": 1,
    "title": "First Missing Parcel",
    "topics": [
      "Arrays",
      "Search"
    ],
    "problem": "Find the first negative balance, read the matching value, and report its one-based position and magnitude as position:loss. Return ok if none is negative.",
    "examples": [
      "solve([0,-3,-2]) → \"2:3\"",
      "solve([]) → \"ok\""
    ],
    "approach": "findIndex supplies a sentinel when nothing matches. Check that sentinel before using the derived magnitude.",
    "complexity": "O(n) time and O(1) auxiliary space.",
    "lines": [
      "function solve(values: number[]): string {",
      {
        "correct": "  const index = values.findIndex(n => n < 0);",
        "why": "A zero balance is allowed. Stop at the first debt of any size.",
        "wrong": [
          {
            "text": "  const index = values.findIndex(n => n <= 0);",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"1:0\"."
          },
          {
            "text": "  const index = values.findIndex(n => n === -1);",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"ok\"."
          },
          {
            "text": "  const index = values.findIndex(n => n > 0);",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"ok\"."
          }
        ]
      },
      {
        "correct": "  const loss = -values[index];",
        "why": "Read the same position and convert its negative value into a magnitude.",
        "wrong": [
          {
            "text": "  const loss = values[index];",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"2:-3\"."
          },
          {
            "text": "  const loss = Math.abs(values[0]);",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"2:0\"."
          },
          {
            "text": "  const loss = -values[index + 1];",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"2:2\"."
          }
        ]
      },
      {
        "correct": "  return index < 0 ? \"ok\" : (index + 1) + \":\" + loss;",
        "why": "The sentinel is negative. Position zero is the first parcel.",
        "wrong": [
          {
            "text": "  return index <= 0 ? \"ok\" : (index + 1) + \":\" + loss;",
            "why": "Expected \"1:2\" for [-2]. This version returns \"ok\"."
          },
          {
            "text": "  return index < 0 ? \"ok\" : index + \":\" + loss;",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"1:3\"."
          },
          {
            "text": "  return index < 0 ? \"ok\" : (index + 1) + \":\" + index;",
            "why": "Expected \"2:3\" for [0,-3,-2]. This version returns \"2:1\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-inventory-tag",
    "revision": 1,
    "title": "Inventory Tag",
    "topics": [
      "Records",
      "Optional fields"
    ],
    "problem": "Look up a key in a plain JSON dictionary with own properties only. Missing means unseen. Present zero means empty. Every other count means stocked.",
    "examples": [
      "solve([{\"a\":0},\"a\"]) → \"empty\"",
      "solve([{},\"toString\"]) → \"unseen\""
    ],
    "approach": "Keep existence and value separate so the zero case survives. Check own properties before trusting a dictionary key.",
    "complexity": "Expected O(1) lookup time and O(1) space.",
    "lines": [
      "function solve([bag, key]: [Record<string, number>, string]): string {",
      {
        "correct": "  const present = Object.hasOwn(bag, key);",
        "why": "Own membership excludes inherited names and includes stored zero.",
        "wrong": [
          {
            "text": "  const present = key in bag;",
            "why": "Expected \"unseen\" for [{},\"toString\"]. This version returns \"stocked\"."
          },
          {
            "text": "  const present = Boolean(bag[key]);",
            "why": "Expected \"empty\" for [{\"a\":0},\"a\"]. This version returns \"unseen\"."
          },
          {
            "text": "  const present = Object.keys(bag).length > 0;",
            "why": "Expected \"unseen\" for [{\"a\":2},\"x\"]. This version returns \"stocked\"."
          }
        ]
      },
      {
        "correct": "  const label = bag[key] === 0 ? \"empty\" : \"stocked\";",
        "why": "A single positive unit is already stocked.",
        "wrong": [
          {
            "text": "  const label = bag[key] <= 1 ? \"empty\" : \"stocked\";",
            "why": "Expected \"stocked\" for [{\"b\":1},\"b\"]. This version returns \"empty\"."
          },
          {
            "text": "  const label = bag[key] === 0 ? \"stocked\" : \"empty\";",
            "why": "Expected \"empty\" for [{\"a\":0},\"a\"]. This version returns \"stocked\"."
          },
          {
            "text": "  const label = bag[key] === 0 ? \"empty\" : \"unseen\";",
            "why": "Expected \"stocked\" for [{\"b\":1},\"b\"]. This version returns \"unseen\"."
          }
        ]
      },
      {
        "correct": "  return present ? label : \"unseen\";",
        "why": "Membership decides whether the computed count label applies.",
        "wrong": [
          {
            "text": "  return present ? \"unseen\" : label;",
            "why": "Expected \"empty\" for [{\"a\":0},\"a\"]. This version returns \"unseen\"."
          },
          {
            "text": "  return present ? label : \"empty\";",
            "why": "Expected \"unseen\" for [{},\"toString\"]. This version returns \"empty\"."
          },
          {
            "text": "  return label;",
            "why": "Expected \"unseen\" for [{},\"toString\"]. This version returns \"stocked\"."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2
      ]
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-round-clock",
    "revision": 1,
    "title": "Midnight Dial",
    "topics": [
      "Modulo",
      "Time"
    ],
    "problem": "Add an integer offset to an hour, take the signed remainder by 24, then normalize into 0 through 23.",
    "examples": [
      "solve([1,-3]) → 22",
      "solve([23,1]) → 0"
    ],
    "approach": "JavaScript remainder follows the dividend. Shift a negative remainder by one day.",
    "complexity": "O(1) time and space.",
    "lines": [
      "function solve([hour, offset]: number[]): number {",
      {
        "correct": "  const raw = hour + offset;",
        "why": "Offsets can move in either direction.",
        "wrong": [
          {
            "text": "  const raw = hour - offset;",
            "why": "Expected 22 for [1,-3]. This version returns 4."
          },
          {
            "text": "  const raw = offset;",
            "why": "Expected 22 for [1,-3]. This version returns 21."
          },
          {
            "text": "  const raw = hour + Math.abs(offset);",
            "why": "Expected 22 for [1,-3]. This version returns 4."
          }
        ]
      },
      {
        "correct": "  const rem = raw % 24;",
        "why": "Each complete rotation contains 24 hours.",
        "wrong": [
          {
            "text": "  const rem = raw % 23;",
            "why": "Expected 0 for [23,1]. This version returns 1."
          },
          {
            "text": "  const rem = raw % 25;",
            "why": "Expected 4 for [2,50]. This version returns 2."
          },
          {
            "text": "  const rem = Math.abs(raw) % 24;",
            "why": "Expected 22 for [1,-3]. This version returns 2."
          }
        ]
      },
      {
        "correct": "  return (rem + 24) % 24;",
        "why": "Shift into a nonnegative interval, then wrap 24 back to zero.",
        "wrong": [
          {
            "text": "  return rem;",
            "why": "Expected 22 for [1,-3]. This version returns -2."
          },
          {
            "text": "  return Math.abs(rem);",
            "why": "Expected 22 for [1,-3]. This version returns 2."
          },
          {
            "text": "  return rem <= 0 ? rem + 24 : rem;",
            "why": "Expected 0 for [23,1]. This version returns 24."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-all-ready",
    "revision": 1,
    "title": "Full Muster",
    "topics": [
      "Predicates",
      "Empty arrays"
    ],
    "problem": "Discard absent guards (null), then test whether every remaining guard is ready. The muster requires at least one present guard.",
    "examples": [
      "solve([true,null]) → true",
      "solve([null]) → false"
    ],
    "approach": "An empty array passes every vacuously. Add an explicit attendance condition.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve(team: (boolean | null)[]): boolean {",
      {
        "correct": "  const present = team.filter(x => x !== null);",
        "why": "Both true and false represent present guards.",
        "wrong": [
          {
            "text": "  const present = team.filter(x => x === true);",
            "why": "Expected false for [true,false,true]. This version returns true."
          },
          {
            "text": "  const present = team.filter(x => x !== true);",
            "why": "Expected true for [true,null]. This version returns false."
          },
          {
            "text": "  const present = team.filter(x => x !== undefined);",
            "why": "Expected true for [true,null]. This version returns false."
          }
        ]
      },
      {
        "correct": "  const ready = present.every(Boolean);",
        "why": "A single false anywhere prevents readiness.",
        "wrong": [
          {
            "text": "  const ready = present.some(Boolean);",
            "why": "Expected false for [true,false,true]. This version returns true."
          },
          {
            "text": "  const ready = Boolean(present[0]);",
            "why": "Expected false for [true,false,true]. This version returns true."
          },
          {
            "text": "  const ready = Boolean(present.at(-1));",
            "why": "Expected false for [true,false,true]. This version returns true."
          }
        ]
      },
      {
        "correct": "  return present.length > 0 && ready;",
        "why": "An empty muster cannot succeed.",
        "wrong": [
          {
            "text": "  return ready;",
            "why": "Expected false for [null]. This version returns true."
          },
          {
            "text": "  return present.length > 1 && ready;",
            "why": "Expected true for [true,null]. This version returns false."
          },
          {
            "text": "  return present.length > 0 || ready;",
            "why": "Expected false for [null]. This version returns true."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-prefix-sum",
    "revision": 1,
    "title": "The Early Ledger",
    "topics": [
      "Ranges",
      "Reduction"
    ],
    "problem": "Clamp a requested prefix length at zero, copy that prefix of the ledger, then sum the signed entries.",
    "examples": [
      "solve([[3,-1,4],2]) → 2",
      "solve([[1,2],-1]) → 0"
    ],
    "approach": "Clamp before slicing because negative end offsets count back from the end.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve([xs, n]: [number[], number]): number {",
      {
        "correct": "  const end = Math.max(0, n);",
        "why": "A negative request selects nothing.",
        "wrong": [
          {
            "text": "  const end = n;",
            "why": "Expected 0 for [[1,2],-1]. This version returns 1."
          },
          {
            "text": "  const end = Math.abs(n);",
            "why": "Expected 0 for [[1,2],-1]. This version returns 1."
          },
          {
            "text": "  const end = Math.max(1, n);",
            "why": "Expected 0 for [[1,2],-1]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  const prefix = xs.slice(0, end);",
        "why": "End is exclusive and can exceed the array length.",
        "wrong": [
          {
            "text": "  const prefix = xs.slice(end);",
            "why": "Expected 2 for [[3,-1,4],2]. This version returns 4."
          },
          {
            "text": "  const prefix = xs.slice(0, end + 1);",
            "why": "Expected 2 for [[3,-1,4],2]. This version returns 6."
          },
          {
            "text": "  const prefix = xs.slice(1, end);",
            "why": "Expected 2 for [[3,-1,4],2]. This version returns -1."
          }
        ]
      },
      {
        "correct": "  return prefix.reduce((sum, x) => sum + x, 0);",
        "why": "Debits and credits contribute with their original signs.",
        "wrong": [
          {
            "text": "  return prefix.reduce((sum, x) => sum + Math.abs(x), 0);",
            "why": "Expected 2 for [[3,-1,4],2]. This version returns 4."
          },
          {
            "text": "  return prefix.reduce((sum, x) => sum - x, 0);",
            "why": "Expected 2 for [[3,-1,4],2]. This version returns -2."
          },
          {
            "text": "  return prefix.reduce((sum, x) => sum + Math.max(x, 0), 0);",
            "why": "Expected 2 for [[3,-1,4],2]. This version returns 3."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-empty-message",
    "revision": 1,
    "title": "Message or Silence",
    "topics": [
      "Strings",
      "Nullish values"
    ],
    "problem": "Substitute system for a missing or null author, trim the chosen author, then wrap it in square brackets. An explicit blank author is allowed.",
    "examples": [
      "solve({\"author\":\" A B \"}) → \"[A B]\"",
      "solve({}) → \"[system]\""
    ],
    "approach": "Default the nullable value before trimming. An intentionally empty label remains distinguishable.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve(note: {author?: string | null}): string {",
      {
        "correct": "  const raw = note.author ?? \"system\";",
        "why": "An empty author is present.",
        "wrong": [
          {
            "text": "  const raw = note.author || \"system\";",
            "why": "Expected \"[]\" for {\"author\":\"\"}. This version returns \"[system]\"."
          },
          {
            "text": "  const raw = note.author ?? \"\";",
            "why": "Expected \"[system]\" for {}. This version returns \"[]\"."
          },
          {
            "text": "  const raw = note.author === null ? \"system\" : note.author ?? \"guest\";",
            "why": "Expected \"[system]\" for {}. This version returns \"[guest]\"."
          }
        ]
      },
      {
        "correct": "  const name = raw.trim();",
        "why": "Keep interior spaces and remove both margins.",
        "wrong": [
          {
            "text": "  const name = raw.trimStart();",
            "why": "Expected \"[A B]\" for {\"author\":\" A B \"}. This version returns \"[A B ]\"."
          },
          {
            "text": "  const name = raw.trimEnd();",
            "why": "Expected \"[A B]\" for {\"author\":\" A B \"}. This version returns \"[ A B]\"."
          },
          {
            "text": "  const name = raw.replaceAll(\" \", \"\");",
            "why": "Expected \"[A B]\" for {\"author\":\" A B \"}. This version returns \"[AB]\"."
          }
        ]
      },
      {
        "correct": "  return \"[\" + name + \"]\";",
        "why": "Wrap even an empty name and keep letter case.",
        "wrong": [
          {
            "text": "  return \"[\" + raw + \"]\";",
            "why": "Expected \"[A B]\" for {\"author\":\" A B \"}. This version returns \"[ A B ]\"."
          },
          {
            "text": "  return name ? \"[\" + name + \"]\" : \"[system]\";",
            "why": "Expected \"[]\" for {\"author\":\"\"}. This version returns \"[system]\"."
          },
          {
            "text": "  return \"[\" + name.toLowerCase() + \"]\";",
            "why": "Expected \"[A B]\" for {\"author\":\" A B \"}. This version returns \"[a b]\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-lowest-offer",
    "revision": 1,
    "title": "Lowest Offer",
    "topics": [
      "Numbers",
      "Filtering"
    ],
    "problem": "Discard negative offers, choose the minimum valid offer, and return null if there is none. Inputs are small arrays of finite integers.",
    "examples": [
      "solve([4,0,5]) → 0",
      "solve([-2]) → null"
    ],
    "approach": "Math.min on an empty argument list gives positive infinity. Convert that sentinel to absence.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve(xs: number[]): number | null {",
      {
        "correct": "  const bids = xs.filter(x => x >= 0);",
        "why": "A zero bid is valid.",
        "wrong": [
          {
            "text": "  const bids = xs.filter(x => x > 0);",
            "why": "Expected 0 for [4,0,5]. This version returns 4."
          },
          {
            "text": "  const bids = xs.filter(x => x <= 0);",
            "why": "Expected null for [-2]. This version returns -2."
          },
          {
            "text": "  const bids = xs.filter(x => x !== 0);",
            "why": "Expected 0 for [4,0,5]. This version returns 4."
          }
        ]
      },
      {
        "correct": "  const best = Math.min(...bids);",
        "why": "The cheapest bid can occur anywhere.",
        "wrong": [
          {
            "text": "  const best = Math.max(...bids);",
            "why": "Expected 0 for [4,0,5]. This version returns 5."
          },
          {
            "text": "  const best = bids[0] ?? Infinity;",
            "why": "Expected 0 for [4,0,5]. This version returns 4."
          },
          {
            "text": "  const best = bids.at(-1) ?? Infinity;",
            "why": "Expected 0 for [4,0,5]. This version returns 5."
          }
        ]
      },
      {
        "correct": "  return Number.isFinite(best) ? best : null;",
        "why": "Keep finite zero and translate an absent minimum to null.",
        "wrong": [
          {
            "text": "  return best || null;",
            "why": "Expected 0 for [4,0,5]. This version returns null."
          },
          {
            "text": "  return best === 0 ? null : best;",
            "why": "Expected 0 for [4,0,5]. This version returns null."
          },
          {
            "text": "  return Number.isFinite(best) ? best : 0;",
            "why": "Expected null for [-2]. This version returns 0."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-safe-integer",
    "revision": 1,
    "title": "Strict Ticket Number",
    "topics": [
      "Parsing",
      "Validation"
    ],
    "problem": "Trim the ticket, require one or more ASCII digits, then accept only safe integers. Invalid input returns null. Leading zeroes are allowed.",
    "examples": [
      "solve(\" 0012 \") → 12",
      "solve(\"3.2\") → null"
    ],
    "approach": "Check the entire spelling before converting. IEEE-754 numbers can lose integer precision even when the source contains only digits.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve(raw: string): number | null {",
      {
        "correct": "  const text = raw.trim();",
        "why": "Remove only outer whitespace.",
        "wrong": [
          {
            "text": "  const text = raw.trimEnd();",
            "why": "Expected 12 for \" 0012 \". This version returns null."
          },
          {
            "text": "  const text = raw.trimStart();",
            "why": "Expected 12 for \" 0012 \". This version returns null."
          },
          {
            "text": "  const text = raw.replaceAll(\" \", \"\");",
            "why": "Expected null for \"1 2\". This version returns 12."
          }
        ]
      },
      {
        "correct": "  if (!/^[0-9]+$/.test(text)) return null;",
        "why": "Match the whole nonempty sequence, allowing leading zeros.",
        "wrong": [
          {
            "text": "  if (!/^[0-9]*/.test(text)) return null;",
            "why": "Expected null for \"\". This version returns 0."
          },
          {
            "text": "  if (!/^[1-9][0-9]*$/.test(text)) return null;",
            "why": "Expected 12 for \" 0012 \". This version returns null."
          },
          {
            "text": "  if (!/^[0-9]{1,3}$/.test(text)) return null;",
            "why": "Expected 12 for \" 0012 \". This version returns null."
          }
        ]
      },
      {
        "correct": "  return Number.isSafeInteger(+text) ? +text : null;",
        "why": "Enforce decimal interpretation and safe exact integer range.",
        "wrong": [
          {
            "text": "  return Number.isInteger(+text) ? +text : null;",
            "why": "Expected null for \"9007199254740992\". This version returns 9007199254740992."
          },
          {
            "text": "  return +text || null;",
            "why": "Expected 0 for \"0\". This version returns null."
          },
          {
            "text": "  return Number.isSafeInteger(+text) ? parseInt(text, 16) : null;",
            "why": "Expected 12 for \" 0012 \". This version returns 18."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-reverse-pair",
    "revision": 1,
    "title": "Mirror Dispatch",
    "topics": [
      "Arrays",
      "Immutability"
    ],
    "problem": "Copy the final two messages, reverse that copy, and join them with a vertical bar. A lone message stays intact.",
    "examples": [
      "solve([\"a\",\"b\",\"c\"]) → \"c|b\"",
      "solve([\"x\"]) → \"x\""
    ],
    "approach": "Slice from the end so short inputs work. Reverse acts on the copied tail.",
    "complexity": "O(n) time in the output text and O(n) space including the result.",
    "lines": [
      "function solve(messages: readonly string[]): string {",
      {
        "correct": "  const tail = messages.slice(-2);",
        "why": "Use the last two, even in a longer queue.",
        "wrong": [
          {
            "text": "  const tail = messages.slice(0, 2);",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"b|a\"."
          },
          {
            "text": "  const tail = messages.slice(-1);",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"c\"."
          },
          {
            "text": "  const tail = messages.slice(-3);",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"c|b|a\"."
          }
        ]
      },
      {
        "correct": "  const newest = tail.reverse();",
        "why": "Arrival order runs oldest to newest, so invert it.",
        "wrong": [
          {
            "text": "  const newest = tail;",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"b|c\"."
          },
          {
            "text": "  const newest = tail.sort();",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"b|c\"."
          },
          {
            "text": "  const newest = tail.slice(1).reverse();",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"c\"."
          }
        ]
      },
      {
        "correct": "  return newest.join(\"|\");",
        "why": "Empty message text still occupies its position.",
        "wrong": [
          {
            "text": "  return newest.join(\"\");",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"cb\"."
          },
          {
            "text": "  return newest.join(\"||\");",
            "why": "Expected \"c|b\" for [\"a\",\"b\",\"c\"]. This version returns \"c||b\"."
          },
          {
            "text": "  return newest.filter(Boolean).join(\"|\");",
            "why": "Expected \"|a\" for [\"a\",\"\"]. This version returns \"a\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-cap-heal",
    "revision": 1,
    "title": "Potion Ledger",
    "topics": [
      "Clamping",
      "Arithmetic"
    ],
    "problem": "Given current HP in [0,100] and nonnegative potion strength, compute free capacity, actual healing and final HP, in that order.",
    "examples": [
      "solve([95,20]) → 100",
      "solve([0,20]) → 20"
    ],
    "approach": "A potion restores only available capacity. Saturation applies to the amount healed.",
    "complexity": "O(1) time and space.",
    "lines": [
      "function solve([hp, strength]: number[]): number {",
      {
        "correct": "  const room = 100 - hp;",
        "why": "The health ceiling leaves this much room.",
        "wrong": [
          {
            "text": "  const room = hp;",
            "why": "Expected 100 for [95,20]. This version returns 115."
          },
          {
            "text": "  const room = 100;",
            "why": "Expected 100 for [95,20]. This version returns 115."
          },
          {
            "text": "  const room = 99 - hp;",
            "why": "Expected 100 for [95,20]. This version returns 99."
          }
        ]
      },
      {
        "correct": "  const restored = Math.min(room, strength);",
        "why": "Respect both the potion limit and missing health.",
        "wrong": [
          {
            "text": "  const restored = Math.max(room, strength);",
            "why": "Expected 100 for [95,20]. This version returns 115."
          },
          {
            "text": "  const restored = strength;",
            "why": "Expected 100 for [95,20]. This version returns 115."
          },
          {
            "text": "  const restored = Math.min(room, hp);",
            "why": "Expected 20 for [0,20]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  return hp + restored;",
        "why": "Add the amount actually consumed to current health.",
        "wrong": [
          {
            "text": "  return restored;",
            "why": "Expected 100 for [95,20]. This version returns 5."
          },
          {
            "text": "  return 100 - restored;",
            "why": "Expected 100 for [95,20]. This version returns 95."
          },
          {
            "text": "  return hp + strength;",
            "why": "Expected 100 for [95,20]. This version returns 115."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-one-key",
    "revision": 1,
    "title": "Single Crest",
    "topics": [
      "Arrays",
      "Equality"
    ],
    "problem": "Find all exact matches for a crest, count them, then return true only if exactly one guard carries it.",
    "examples": [
      "solve([[\"A\",\"AB\",\"a\"],\"A\"]) → true",
      "solve([[\"A\",\"A\"],\"A\"]) → false"
    ],
    "approach": "Compare entire case-sensitive names. A count of one excludes absent and repeated crests.",
    "complexity": "O(n) space and O(nk) worst-case time for n names up to k characters.",
    "lines": [
      "function solve([names, crest]: [string[], string]): boolean {",
      {
        "correct": "  const matches = names.filter(s => s === crest);",
        "why": "Require a complete case-sensitive match.",
        "wrong": [
          {
            "text": "  const matches = names.filter(s => s.includes(crest));",
            "why": "Expected true for [[\"A\",\"AB\",\"a\"],\"A\"]. This version returns false."
          },
          {
            "text": "  const matches = names.filter(s => s !== crest);",
            "why": "Expected true for [[\"A\",\"AB\",\"a\"],\"A\"]. This version returns false."
          },
          {
            "text": "  const matches = names.filter(s => s.toLowerCase() === crest.toLowerCase());",
            "why": "Expected true for [[\"A\",\"AB\",\"a\"],\"A\"]. This version returns false."
          }
        ]
      },
      {
        "correct": "  const count = matches.length;",
        "why": "Repeated sightings each contribute one.",
        "wrong": [
          {
            "text": "  const count = new Set(matches).size;",
            "why": "Expected false for [[\"A\",\"A\"],\"A\"]. This version returns true."
          },
          {
            "text": "  const count = names.length;",
            "why": "Expected true for [[\"A\",\"AB\",\"a\"],\"A\"]. This version returns false."
          },
          {
            "text": "  const count = Number(matches.length > 0);",
            "why": "Expected false for [[\"A\",\"A\"],\"A\"]. This version returns true."
          }
        ]
      },
      {
        "correct": "  return count === 1;",
        "why": "Exactly one occurrence is unique.",
        "wrong": [
          {
            "text": "  return count >= 1;",
            "why": "Expected false for [[\"A\",\"A\"],\"A\"]. This version returns true."
          },
          {
            "text": "  return count <= 1;",
            "why": "Expected false for [[],\"A\"]. This version returns true."
          },
          {
            "text": "  return count === 0;",
            "why": "Expected true for [[\"A\",\"AB\",\"a\"],\"A\"]. This version returns false."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-first-word",
    "revision": 1,
    "title": "Signal Initial",
    "topics": [
      "Strings",
      "Optional access"
    ],
    "problem": "Trim surrounding whitespace, take the first Unicode code point, and uppercase it using the default Unicode mapping. Empty input gives an empty string.",
    "examples": [
      "solve(\"  fox \") → \"F\"",
      "solve(\"\") → \"\""
    ],
    "approach": "Optional access handles the missing initial. Uppercasing one code point may produce several characters.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve(signal: string): string {",
      {
        "correct": "  const text = signal.trim();",
        "why": "Remove leading whitespace of every supported kind, preserving the first character.",
        "wrong": [
          {
            "text": "  const text = signal.trimEnd();",
            "why": "Expected \"F\" for \"  fox \". This version returns \" \"."
          },
          {
            "text": "  const text = signal.slice(1).trim();",
            "why": "Expected \"🐺\" for \"🐺wolf\". This version returns \"\\udc3a\"."
          },
          {
            "text": "  const text = signal.replaceAll(\" \", \"\");",
            "why": "Expected \"SS\" for \"\\tßeta\". This version returns \"\\t\"."
          }
        ]
      },
      {
        "correct": "  const initial = Array.from(text)[0];",
        "why": "A supplementary character occupies two UTF-16 code units.",
        "wrong": [
          {
            "text": "  const initial = text[0];",
            "why": "Expected \"🐺\" for \"🐺wolf\". This version returns \"\\ud83d\"."
          },
          {
            "text": "  const initial = Array.from(text).at(-1);",
            "why": "Expected \"F\" for \"  fox \". This version returns \"X\"."
          },
          {
            "text": "  const initial = text;",
            "why": "Expected \"F\" for \"  fox \". This version returns \"FOX\"."
          }
        ]
      },
      {
        "correct": "  return initial?.toUpperCase() ?? \"\";",
        "why": "Keep the entire uppercase mapping, even a multi-character expansion.",
        "wrong": [
          {
            "text": "  return initial ?? \"\";",
            "why": "Expected \"F\" for \"  fox \". This version returns \"f\"."
          },
          {
            "text": "  return initial?.toLowerCase() ?? \"\";",
            "why": "Expected \"F\" for \"  fox \". This version returns \"f\"."
          },
          {
            "text": "  return initial?.toUpperCase().slice(0, 1) ?? \"\";",
            "why": "Expected \"SS\" for \"\\tßeta\". This version returns \"S\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-rotate-queue",
    "revision": 1,
    "title": "Rotate the Queue",
    "topics": [
      "Arrays",
      "Ranges"
    ],
    "problem": "Move the first k items to the end. The queue is nonempty and k is nonnegative. Compute the wrapped offset, save the suffix, and append the prefix.",
    "examples": [
      "solve([[1,2,3],4]) → [2,3,1]",
      "solve([[7],0]) → [7]"
    ],
    "approach": "Full rotations have no effect. The split partitions the input without changing the order within either piece.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve([xs, k]: [number[], number]): number[] {",
      {
        "correct": "  const cut = k % xs.length;",
        "why": "Wrap by exactly the queue length.",
        "wrong": [
          {
            "text": "  const cut = k;",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [1,2,3]."
          },
          {
            "text": "  const cut = (k + 1) % xs.length;",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [3,1,2]."
          },
          {
            "text": "  const cut = k % (xs.length + 1);",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [1,2,3]."
          }
        ]
      },
      {
        "correct": "  const rest = xs.slice(cut);",
        "why": "Keep the suffix beginning at the cut.",
        "wrong": [
          {
            "text": "  const rest = xs.slice(cut + 1);",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [3,1]."
          },
          {
            "text": "  const rest = xs.slice(0, cut);",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [1,1]."
          },
          {
            "text": "  const rest = xs.slice(cut).reverse();",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [3,2,1]."
          }
        ]
      },
      {
        "correct": "  return rest.concat(xs.slice(0, cut));",
        "why": "Place the untouched prefix after the suffix.",
        "wrong": [
          {
            "text": "  return rest.concat(xs.slice(0, cut + 1));",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [2,3,1,2]."
          },
          {
            "text": "  return rest.concat(xs.slice(cut));",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [2,3,2,3]."
          },
          {
            "text": "  return xs.slice(0, cut).concat(rest);",
            "why": "Expected [2,3,1] for [[1,2,3],4]. This version returns [1,2,3]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-count-doors",
    "revision": 1,
    "title": "Doors Between Floors",
    "topics": [
      "Boundaries",
      "Filtering"
    ],
    "problem": "Count door numbers in the inclusive integer interval [low, high], with low at most high. Apply the lower bound, then the upper bound. Repeated numbers count separately.",
    "examples": [
      "solve([[0,1,1,2,3],0,2]) → 4",
      "solve([[],1,1]) → 0"
    ],
    "approach": "Each filter keeps its endpoint. The length counts surviving occurrences.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve([doors, low, high]: [number[], number, number]): number {",
      {
        "correct": "  const above = doors.filter(n => n >= low);",
        "why": "Include the lower floor.",
        "wrong": [
          {
            "text": "  const above = doors.filter(n => n > low);",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 3."
          },
          {
            "text": "  const above = doors.filter(n => n <= low);",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 1."
          },
          {
            "text": "  const above = doors.filter(n => n !== low);",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 3."
          }
        ]
      },
      {
        "correct": "  const inside = above.filter(n => n <= high);",
        "why": "Include the upper floor.",
        "wrong": [
          {
            "text": "  const inside = above.filter(n => n < high);",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 3."
          },
          {
            "text": "  const inside = above.filter(n => n >= high);",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 2."
          },
          {
            "text": "  const inside = above.filter(n => n !== high);",
            "why": "Expected 1 for [[2],2,2]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  return inside.length;",
        "why": "Retain repeated entries and floor zero.",
        "wrong": [
          {
            "text": "  return new Set(inside).size;",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 3."
          },
          {
            "text": "  return above.length;",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 5."
          },
          {
            "text": "  return inside.filter(Boolean).length;",
            "why": "Expected 4 for [[0,1,1,2,3],0,2]. This version returns 3."
          }
        ]
      },
      "}"
    ],
    "difficulty": "easy"
  },
  {
    "id": "ts-rank-loot",
    "revision": 1,
    "title": "Medal Table",
    "topics": [
      "Sorting",
      "Ties"
    ],
    "problem": "Copy scores, sort numerically from highest to lowest, remove duplicates, take the first two distinct scores and report their gap. Return zero if there is no runner-up.",
    "examples": [
      "solve([4,2,4,-1,0]) → 2",
      "solve([]) → 0"
    ],
    "approach": "After sorting, a Set preserves the ranking of first appearances. Subtract the next distinct score from the champion.",
    "complexity": "O(n log n) with a comparison sort, O(n) space.",
    "lines": [
      "function solve(scores: readonly number[]): number {",
      {
        "correct": "  const copy = scores.slice();",
        "why": "Include every score, including zero.",
        "wrong": [
          {
            "text": "  const copy = scores.slice(1);",
            "why": "Expected 1 for [1,2]. This version returns 0."
          },
          {
            "text": "  const copy = scores.slice(0, 2);",
            "why": "Expected 1 for [1,1,2,2,1]. This version returns 0."
          },
          {
            "text": "  const copy = scores.filter(Boolean);",
            "why": "Expected 3 for [-2,0,3]. This version returns 5."
          }
        ]
      },
      {
        "correct": "  copy.sort((a,b) => b - a);",
        "why": "Numeric descending order places the champion first.",
        "wrong": [
          {
            "text": "  copy.sort((a,b) => a - b);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns -1."
          },
          {
            "text": "  copy.sort((a,b) => String(b).localeCompare(String(a)));",
            "why": "Expected 1 for [-3,-2,-4]. This version returns -1."
          },
          {
            "text": "  copy.sort((a,b) => Math.abs(b) - Math.abs(a));",
            "why": "Expected 1 for [-3,-2,-4]. This version returns -1."
          }
        ]
      },
      {
        "correct": "  const ranks = [...new Set(copy)];",
        "why": "Keep one occurrence of every distinct score, including tied winners.",
        "wrong": [
          {
            "text": "  const ranks = copy;",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const ranks = copy.filter(n => n > 0);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const ranks = copy.filter(n => copy.indexOf(n) === copy.lastIndexOf(n));",
            "why": "Expected 1 for [1,1,2,2,1]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  const top = ranks.slice(0, 2);",
        "why": "Only the first two ranks determine the medal gap.",
        "wrong": [
          {
            "text": "  const top = ranks.slice(1, 3);",
            "why": "Expected 1 for [1,2]. This version returns 0."
          },
          {
            "text": "  const top = ranks.slice(0, 1);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const top = ranks.slice(-2);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  return top.length < 2 ? 0 : top[0] - top[1];",
        "why": "Subtract only when both ranks exist.",
        "wrong": [
          {
            "text": "  return top.length < 2 ? 0 : top[1] + top[0];",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 6."
          },
          {
            "text": "  return top.length < 2 ? 0 : top[0];",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 4."
          },
          {
            "text": "  return top.length < 2 ? -1 : top[0] - top[1];",
            "why": "Expected 0 for []. This version returns -1."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-gate-window",
    "revision": 1,
    "title": "The Last Valid Tick",
    "topics": [
      "Time",
      "Intervals"
    ],
    "problem": "A gate opens at integer tick start and stays open for duration ticks, possibly zero. If the gate is open at now, return the number of open ticks left, including now. Return -1 outside that interval.",
    "examples": [
      "solve([5,2,5]) → 2",
      "solve([5,2,7]) → -1"
    ],
    "approach": "Check both ends of the half-open interval before interpreting time remaining. At the final admitted tick there is still one tick to use.",
    "complexity": "O(1) time and space.",
    "lines": [
      "function solve([start, duration, now]: number[]): number {",
      {
        "correct": "  const end = start + duration;",
        "why": "Measure duration relative to opening.",
        "wrong": [
          {
            "text": "  const end = duration;",
            "why": "Expected 2 for [5,2,5]. This version returns -1."
          },
          {
            "text": "  const end = start - duration;",
            "why": "Expected 2 for [5,2,5]. This version returns -1."
          },
          {
            "text": "  const end = start + 2 * duration;",
            "why": "Expected 2 for [5,2,5]. This version returns 4."
          }
        ]
      },
      {
        "correct": "  const started = now >= start;",
        "why": "Include the opening tick.",
        "wrong": [
          {
            "text": "  const started = now > start;",
            "why": "Expected 2 for [5,2,5]. This version returns -1."
          },
          {
            "text": "  const started = now < start;",
            "why": "Expected 2 for [5,2,5]. This version returns -1."
          },
          {
            "text": "  const started = now === start;",
            "why": "Expected 1 for [5,2,6]. This version returns -1."
          }
        ]
      },
      {
        "correct": "  const active = started && now < end;",
        "why": "Require both bounds.",
        "wrong": [
          {
            "text": "  const active = started && now <= end;",
            "why": "Expected -1 for [5,2,7]. This version returns 0."
          },
          {
            "text": "  const active = started || now < end;",
            "why": "Expected -1 for [5,2,7]. This version returns 0."
          },
          {
            "text": "  const active = started && now !== end;",
            "why": "Expected -1 for [5,2,9]. This version returns -2."
          }
        ]
      },
      {
        "correct": "  const remaining = end - now;",
        "why": "The exclusive end minus now counts available ticks.",
        "wrong": [
          {
            "text": "  const remaining = duration;",
            "why": "Expected 1 for [5,2,6]. This version returns 2."
          },
          {
            "text": "  const remaining = end - now - 1;",
            "why": "Expected 2 for [5,2,5]. This version returns 1."
          },
          {
            "text": "  const remaining = now - start;",
            "why": "Expected 2 for [5,2,5]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  return active ? remaining : -1;",
        "why": "Use the sentinel on either side of the interval.",
        "wrong": [
          {
            "text": "  return active ? -1 : remaining;",
            "why": "Expected 2 for [5,2,5]. This version returns -1."
          },
          {
            "text": "  return active ? remaining : 0;",
            "why": "Expected -1 for [5,2,7]. This version returns 0."
          },
          {
            "text": "  return started ? remaining : -1;",
            "why": "Expected -1 for [5,2,7]. This version returns 0."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4
      ],
      [
        0,
        1,
        3,
        2,
        4
      ],
      [
        0,
        3,
        1,
        2,
        4
      ],
      [
        1,
        0,
        3,
        2,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-permission-mask",
    "revision": 1,
    "title": "Permission Runes",
    "topics": [
      "Bit masks",
      "Strings"
    ],
    "problem": "Given unsigned bytes granted and required, compute the overlap, then the required-only mask. Render it as two uppercase hexadecimal digits prefixed with 0x, using an intermediate unpadded string and a padded string.",
    "examples": [
      "solve([3,5]) → \"0x04\"",
      "solve([0,175]) → \"0xAF\""
    ],
    "approach": "XOR clears the granted subset from the required mask. Padding comes before the prefix.",
    "complexity": "O(1) time and space for bytes.",
    "lines": [
      "function solve([granted, required]: number[]): string {",
      {
        "correct": "  const overlap = granted & required;",
        "why": "Intersect each bit independently.",
        "wrong": [
          {
            "text": "  const overlap = granted | required;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x02\"."
          },
          {
            "text": "  const overlap = granted ^ required;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x03\"."
          },
          {
            "text": "  const overlap = granted && required;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x00\"."
          }
        ]
      },
      {
        "correct": "  const missing = required ^ overlap;",
        "why": "Toggle exactly the common bits off.",
        "wrong": [
          {
            "text": "  const missing = granted & overlap;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x01\"."
          },
          {
            "text": "  const missing = required | overlap;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x05\"."
          },
          {
            "text": "  const missing = required + overlap;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x06\"."
          }
        ]
      },
      {
        "correct": "  const digits = missing.toString(16);",
        "why": "Hexadecimal uses radix sixteen.",
        "wrong": [
          {
            "text": "  const digits = String(missing);",
            "why": "Expected \"0xAF\" for [0,175]. This version returns \"0x175\"."
          },
          {
            "text": "  const digits = missing.toString(8);",
            "why": "Expected \"0xAF\" for [0,175]. This version returns \"0x257\"."
          },
          {
            "text": "  const digits = missing.toString(2);",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x100\"."
          }
        ]
      },
      {
        "correct": "  const padded = digits.padStart(2, \"0\");",
        "why": "Add a leading zero to one-digit masks.",
        "wrong": [
          {
            "text": "  const padded = digits.padEnd(2, \"0\");",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x40\"."
          },
          {
            "text": "  const padded = digits.padStart(3, \"0\");",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x004\"."
          },
          {
            "text": "  const padded = digits;",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x4\"."
          }
        ]
      },
      {
        "correct": "  return \"0x\" + padded.toUpperCase();",
        "why": "Uppercase only the digits.",
        "wrong": [
          {
            "text": "  return \"0x\" + padded;",
            "why": "Expected \"0xAF\" for [0,175]. This version returns \"0xaf\"."
          },
          {
            "text": "  return \"0X\" + padded.toUpperCase();",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0X04\"."
          },
          {
            "text": "  return \"0x\" + digits.toUpperCase();",
            "why": "Expected \"0x04\" for [3,5]. This version returns \"0x4\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-first-repeat",
    "revision": 1,
    "title": "Echo Detector",
    "topics": [
      "Sets",
      "Streaming"
    ],
    "problem": "Scan integers in arrival order. Return the index of the first repeated value and the number of distinct values before it. Use index -1 if nothing repeats. Capture the distinct count before testing membership.",
    "examples": [
      "solve([4,2,4,-1,0]) → [2,2]",
      "solve([]) → [-1,0]"
    ],
    "approach": "Test membership before inserting. At the first collision the set contains every distinct earlier value.",
    "complexity": "Expected O(n) time and O(n) space.",
    "lines": [
      "function solve(xs: number[]): number[] {",
      {
        "correct": "  const seen = new Set<number>();",
        "why": "Initially nothing has arrived.",
        "wrong": [
          {
            "text": "  const seen = new Set(xs);",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [0,4]."
          },
          {
            "text": "  const seen = new Set([0]);",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [2,3]."
          },
          {
            "text": "  const seen = new Set(xs.slice(0, 1));",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [0,1]."
          }
        ]
      },
      "  for (const [i, x] of xs.entries()) {",
      {
        "correct": "    const count = seen.size;",
        "why": "Count only prior distinct values.",
        "wrong": [
          {
            "text": "    const count = seen.size + 1;",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [2,3]."
          },
          {
            "text": "    const count = xs.length;",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [2,5]."
          },
          {
            "text": "    const count = Number(seen.size > 0);",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [2,1]."
          }
        ]
      },
      {
        "correct": "    if (seen.has(x)) return [i, count];",
        "why": "An existing key is the collision, including a repeat of zero.",
        "wrong": [
          {
            "text": "    if (!seen.has(x)) return [i, count];",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [0,0]."
          },
          {
            "text": "    if (seen.has(i)) return [i, count];",
            "why": "Expected [-1,2] for [1,2]. This version returns [1,1]."
          },
          {
            "text": "    if (seen.size > 1) return [i, count];",
            "why": "Expected [-1,3] for [2,1,3]. This version returns [2,2]."
          }
        ]
      },
      {
        "correct": "    seen.add(x);",
        "why": "Remember the actual value for later comparisons.",
        "wrong": [
          {
            "text": "    seen.add(i);",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [4,4]."
          },
          {
            "text": "    seen.add(Math.abs(x));",
            "why": "Expected [2,2] for [5,-5,5]. This version returns [2,1]."
          },
          {
            "text": "    seen.add(x + 1);",
            "why": "Expected [2,2] for [4,2,4,-1,0]. This version returns [4,3]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return [-1, seen.size];",
        "why": "Missing collisions still report the final distinct count.",
        "wrong": [
          {
            "text": "  return [0, seen.size];",
            "why": "Expected [-1,0] for []. This version returns [0,0]."
          },
          {
            "text": "  return [-1, 0];",
            "why": "Expected [-1,1] for [0]. This version returns [-1,0]."
          },
          {
            "text": "  return [seen.size, -1];",
            "why": "Expected [-1,0] for []. This version returns [0,-1]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-run-count",
    "revision": 1,
    "title": "Repeated Signals",
    "topics": [
      "Strings",
      "State machines"
    ],
    "problem": "Count maximal runs of equal lowercase ASCII letters. Return both run count and final letter, using an empty string for an empty input.",
    "examples": [
      "solve(\"aabbbc\") → [3,\"c\"]",
      "solve(\"\") → [0,\"\"]"
    ],
    "approach": "A letter starts a run exactly when it differs from its predecessor. An impossible initial character makes the first letter start a run.",
    "complexity": "O(n) time and O(1) space.",
    "lines": [
      "function solve(s: string): [number, string] {",
      {
        "correct": "  let count = 0;",
        "why": "No letters means no runs.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [4,\"c\"]."
          },
          {
            "text": "  let count = s.length;",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [9,\"c\"]."
          },
          {
            "text": "  let count = 2;",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [5,\"c\"]."
          }
        ]
      },
      {
        "correct": "  let last = \"\";",
        "why": "The empty sentinel is outside the alphabet.",
        "wrong": [
          {
            "text": "  let last = \"a\";",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [2,\"c\"]."
          },
          {
            "text": "  let last = s[0] ?? \"\";",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [2,\"c\"]."
          },
          {
            "text": "  let last = \"?\";",
            "why": "Expected [0,\"\"] for \"\". This version returns [0,\"?\"]."
          }
        ]
      },
      "  for (const ch of s) {",
      {
        "correct": "    count += Number(ch !== last);",
        "why": "A change begins exactly one run.",
        "wrong": [
          {
            "text": "    count += Number(ch === last);",
            "why": "Expected [1,\"a\"] for \"a\". This version returns [0,\"a\"]."
          },
          {
            "text": "    count += Number(last !== \"\");",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [5,\"c\"]."
          },
          {
            "text": "    count += Number(ch !== s[0]);",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [4,\"c\"]."
          }
        ]
      },
      {
        "correct": "    last = ch;",
        "why": "The next iteration needs the current letter.",
        "wrong": [
          {
            "text": "    last = last || ch;",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [5,\"a\"]."
          },
          {
            "text": "    last = ch.toUpperCase();",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [6,\"C\"]."
          },
          {
            "text": "    last = s.at(-1) ?? \"\";",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [5,\"c\"]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return [count,last];",
        "why": "Report the accumulated transitions and last observed letter.",
        "wrong": [
          {
            "text": "  return [count + 1,last];",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [4,\"c\"]."
          },
          {
            "text": "  return [count,s[0] ?? \"\"];",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [3,\"a\"]."
          },
          {
            "text": "  return [s.length,last];",
            "why": "Expected [3,\"c\"] for \"aabbbc\". This version returns [6,\"c\"]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-running-peak",
    "revision": 1,
    "title": "Deepest Drawdown",
    "topics": [
      "Streaming",
      "Prefix sums"
    ],
    "problem": "A wallet starts at zero and receives a sequence of signed integer changes. Return the largest drop from any earlier balance to a later balance. If the balance never falls, return zero.",
    "examples": [
      "solve([4,2,4,-1,0]) → 1",
      "solve([]) → 0"
    ],
    "approach": "Only the largest balance seen so far can maximize the loss ending at the current tick.",
    "complexity": "O(n) time and O(1) space.",
    "lines": [
      "function solve(xs: number[]): number {",
      "  let balance = 0;",
      {
        "correct": "  let peak = 0;",
        "why": "Include the opening zero balance as a possible high.",
        "wrong": [
          {
            "text": "  let peak = Infinity;",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns Infinity."
          },
          {
            "text": "  let peak = 1;",
            "why": "Expected 0 for [0]. This version returns 1."
          },
          {
            "text": "  let peak = xs.length;",
            "why": "Expected 0 for [0]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  let drop = 0;",
        "why": "No loss has occurred at the beginning.",
        "wrong": [
          {
            "text": "  let drop = 1;",
            "why": "Expected 0 for []. This version returns 1."
          },
          {
            "text": "  let drop = -1;",
            "why": "Expected 0 for []. This version returns -1."
          },
          {
            "text": "  let drop = xs.length;",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 5."
          }
        ]
      },
      "  for (const x of xs) {",
      {
        "correct": "    balance += x;",
        "why": "Deltas accumulate with their signs.",
        "wrong": [
          {
            "text": "    balance -= x;",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 10."
          },
          {
            "text": "    balance = x;",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 5."
          },
          {
            "text": "    balance += Math.abs(x);",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 0."
          }
        ]
      },
      {
        "correct": "    peak = Math.max(peak,balance);",
        "why": "Preserve the greatest balance across the full prefix.",
        "wrong": [
          {
            "text": "    peak = Math.min(peak,balance);",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "    peak = balance;",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "    peak = Math.max(0,balance);",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 0."
          }
        ]
      },
      {
        "correct": "    drop = Math.max(drop,peak-balance);",
        "why": "Keep the worst single decline, even after recovery.",
        "wrong": [
          {
            "text": "    drop = peak-balance;",
            "why": "Expected 5 for [5,-5,5]. This version returns 0."
          },
          {
            "text": "    drop = Math.max(drop,balance+peak);",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 20."
          },
          {
            "text": "    drop = drop+peak-balance;",
            "why": "Expected 1 for [4,2,4,-1,0]. This version returns 2."
          }
        ]
      },
      "  }",
      "  return drop;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4
      ],
      [
        0,
        1,
        2,
        4,
        3
      ],
      [
        0,
        1,
        3,
        2,
        4
      ],
      [
        1,
        0,
        2,
        4,
        3
      ],
      [
        1,
        0,
        3,
        2,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-bracket-check",
    "revision": 1,
    "title": "Gate Nesting",
    "topics": [
      "Stacks",
      "Parsing"
    ],
    "problem": "Validate a sequence made only of parentheses and square brackets. Scan left to right, push opening brackets, then check the matching opener on each close.",
    "examples": [
      "solve(\"([])\") → true",
      "solve(\"([)]\") → false"
    ],
    "approach": "A stack remembers the most recent unclosed bracket. Every closer must match it, and nothing can remain at the end.",
    "complexity": "O(n) time and O(n) space.",
    "lines": [
      "function solve(s: string): boolean {",
      "  const stack: string[] = [];",
      "  for (const ch of s) {",
      {
        "correct": "    if (ch === \"(\" || ch === \"[\") {",
        "why": "Both opener kinds start nested scopes.",
        "wrong": [
          {
            "text": "    if (ch !== \")\") {",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "    if (ch === \"(\") {",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "    if (ch === \"[\") {",
            "why": "Expected true for \"([])\". This version returns false."
          }
        ]
      },
      {
        "correct": "      stack.push(ch);",
        "why": "Store the actual opener for this position.",
        "wrong": [
          {
            "text": "      stack.push(\"(\");",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "      stack.push(\"[\");",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "      stack.push(s[0]);",
            "why": "Expected true for \"([])\". This version returns false."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      const expected = ch === \")\" ? \"(\" : \"[\";",
        "why": "Translate each closer to its own opener.",
        "wrong": [
          {
            "text": "      const expected = ch === \")\" ? \"[\" : \"(\";",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "      const expected = \"(\";",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "      const expected = \"[\";",
            "why": "Expected true for \"([])\". This version returns false."
          }
        ]
      },
      {
        "correct": "      if (stack.pop() !== expected) return false;",
        "why": "Consume the newest opener and reject absence or mismatch.",
        "wrong": [
          {
            "text": "      if (stack.shift() !== expected) return false;",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "      if (stack.at(-1) !== expected) return false;",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "      if (stack.pop() === expected) return false;",
            "why": "Expected true for \"([])\". This version returns false."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return stack.length === 0;",
        "why": "Unclosed scopes invalidate the input.",
        "wrong": [
          {
            "text": "  return stack.length <= 1;",
            "why": "Expected false for \"(\". This version returns true."
          },
          {
            "text": "  return stack.length !== 0;",
            "why": "Expected true for \"([])\". This version returns false."
          },
          {
            "text": "  return true;",
            "why": "Expected false for \"(\". This version returns true."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-relative-id",
    "revision": 1,
    "title": "Last Matching ID",
    "topics": [
      "Arrays",
      "Indexing"
    ],
    "problem": "Given an integer array and an integer target, use a reverse copy to find the last strict match in the original. Report its zero-based position and the number of later items, or [-1,-1].",
    "examples": [
      "solve([[-2,3,-2],9]) → [-1,-1]",
      "solve([[-2,3,-2],3]) → [1,1]"
    ],
    "approach": "The first reverse hit is exactly its distance from the end. Translate that offset back to a forward index.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve([xs, target]: [number[], number]): number[] {",
      {
        "correct": "  const reversed = xs.slice().reverse();",
        "why": "Reverse the complete sequence, including both endpoints.",
        "wrong": [
          {
            "text": "  const reversed = xs.slice();",
            "why": "Expected [2,0] for [[-2,0,3],3]. This version returns [0,2]."
          },
          {
            "text": "  const reversed = xs.slice(1).reverse();",
            "why": "Expected [0,2] for [[-2,0,3],-2]. This version returns [-1,-1]."
          },
          {
            "text": "  const reversed = xs.slice(0,-1).reverse();",
            "why": "Expected [1,1] for [[-2,3,-2],3]. This version returns [2,0]."
          }
        ]
      },
      {
        "correct": "  const gap = reversed.indexOf(target);",
        "why": "The first exact hit from the right identifies the final forward match.",
        "wrong": [
          {
            "text": "  const gap = reversed.lastIndexOf(target);",
            "why": "Expected [2,0] for [[-2,3,-2],-2]. This version returns [0,2]."
          },
          {
            "text": "  const gap = reversed.indexOf(target + 1);",
            "why": "Expected [1,1] for [[-2,3,-2],3]. This version returns [-1,-1]."
          },
          {
            "text": "  const gap = reversed.indexOf(Math.abs(target));",
            "why": "Expected [2,0] for [[-2,3,-2],-2]. This version returns [-1,-1]."
          }
        ]
      },
      {
        "correct": "  if (gap < 0) return [-1,-1];",
        "why": "Zero is a valid gap when the target is last.",
        "wrong": [
          {
            "text": "  if (gap <= 0) return [-1,-1];",
            "why": "Expected [2,0] for [[-2,3,-2],-2]. This version returns [-1,-1]."
          },
          {
            "text": "  if (gap > 0) return [-1,-1];",
            "why": "Expected [-1,-1] for [[-2,3,-2],9]. This version returns [3,-1]."
          },
          {
            "text": "  if (gap === 1) return [-1,-1];",
            "why": "Expected [-1,-1] for [[-2,3,-2],9]. This version returns [3,-1]."
          }
        ]
      },
      {
        "correct": "  const index = xs.length - 1 - gap;",
        "why": "The final index is length minus one, then step back by the gap.",
        "wrong": [
          {
            "text": "  const index = xs.length - gap;",
            "why": "Expected [1,1] for [[-2,3,-2],3]. This version returns [2,1]."
          },
          {
            "text": "  const index = gap;",
            "why": "Expected [2,0] for [[-2,3,-2],-2]. This version returns [0,0]."
          },
          {
            "text": "  const index = xs.length - 1 + gap;",
            "why": "Expected [1,1] for [[-2,3,-2],3]. This version returns [3,1]."
          }
        ]
      },
      {
        "correct": "  return [index,gap];",
        "why": "The requested order is position followed by distance from the end.",
        "wrong": [
          {
            "text": "  return [gap,gap];",
            "why": "Expected [2,0] for [[-2,3,-2],-2]. This version returns [0,0]."
          },
          {
            "text": "  return [index,gap + 1];",
            "why": "Expected [1,1] for [[-2,3,-2],3]. This version returns [1,2]."
          },
          {
            "text": "  return [index,xs.length];",
            "why": "Expected [1,1] for [[-2,3,-2],3]. This version returns [1,3]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        3,
        2,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-group-width",
    "revision": 1,
    "title": "Batch Count",
    "topics": [
      "Arrays",
      "Partitioning"
    ],
    "problem": "Partition a list into consecutive blocks of positive fixed width, including a short final block. Report each block sum. Start with offset zero and calculate its exclusive end before slicing.",
    "examples": [
      "solve([[4,2,4,-1,0],2]) → [6,3,0]",
      "solve([[4,2,4,-1,0],1]) → [4,2,4,-1,0]"
    ],
    "approach": "Take a width-sized step after each output. Slice clamps the last end to the available length.",
    "complexity": "O(n) time and O(n) space including results.",
    "lines": [
      "function solve([xs, width]: [number[],number]): number[] {",
      "  const out: number[] = [];",
      {
        "correct": "  for (let i = 0; i < xs.length; i += width) {",
        "why": "The first block begins at index zero.",
        "wrong": [
          {
            "text": "  for (let i = 1; i < xs.length; i += width) {",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [6,-1]."
          },
          {
            "text": "  for (let i = width; i < xs.length; i += width) {",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [3,0]."
          },
          {
            "text": "  for (let i = xs.length % width; i < xs.length; i += width) {",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [6,-1]."
          }
        ]
      },
      {
        "correct": "    const end = i + width;",
        "why": "A full block ends exactly one width after its start.",
        "wrong": [
          {
            "text": "    const end = i + width - 1;",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [4,4,0]."
          },
          {
            "text": "    const end = width;",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [6,0,0]."
          },
          {
            "text": "    const end = i + width + 1;",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [10,3,0]."
          }
        ]
      },
      {
        "correct": "    const group = xs.slice(i,end);",
        "why": "Use both boundaries of this block.",
        "wrong": [
          {
            "text": "    const group = xs.slice(0,end);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [6,9,9]."
          },
          {
            "text": "    const group = xs.slice(i + 1,end);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [2,-1,0]."
          },
          {
            "text": "    const group = xs.slice(i);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [9,3,0]."
          }
        ]
      },
      {
        "correct": "    const sum = group.reduce((a,x) => a + x,0);",
        "why": "Sum signed values with zero as identity.",
        "wrong": [
          {
            "text": "    const sum = group.reduce((a,x) => a + Math.abs(x),0);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [6,5,0]."
          },
          {
            "text": "    const sum = group.reduce((a,x) => a - x,0);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [-6,-3,0]."
          },
          {
            "text": "    const sum = group.reduce((a,x) => a + 1,0);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [2,2,1]."
          }
        ]
      },
      {
        "correct": "    out.push(sum);",
        "why": "Emit the total directly for every block.",
        "wrong": [
          {
            "text": "    out.push(sum + 1);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [7,4,1]."
          },
          {
            "text": "    out.push(Math.abs(sum));",
            "why": "Expected [4,2,4,-1,0] for [[4,2,4,-1,0],1]. This version returns [4,2,4,1,0]."
          },
          {
            "text": "    out.push(sum * width);",
            "why": "Expected [6,3,0] for [[4,2,4,-1,0],2]. This version returns [12,6,0]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-median",
    "revision": 1,
    "title": "Median of the Vault",
    "topics": [
      "Sorting",
      "Arithmetic"
    ],
    "problem": "Compute the median of a nonempty integer array. Sort a copy numerically, then locate the two middle indices, read their sum and divide it by two. Either index may be computed first.",
    "examples": [
      "solve([4,2,4,-1,0]) → 2",
      "solve([0]) → 0"
    ],
    "approach": "For odd lengths the two indices coincide, so the same formula covers both parities.",
    "complexity": "O(n log n) with a comparison sort, O(n) space.",
    "lines": [
      "function solve(xs: number[]): number {",
      {
        "correct": "  const sorted = [...xs].sort((a,b)=>a-b);",
        "why": "Numeric comparisons put negatives and multi-digit entries in value order.",
        "wrong": [
          {
            "text": "  const sorted = [...xs].sort();",
            "why": "Expected 3 for [10,2,3]. This version returns 2."
          },
          {
            "text": "  const sorted = [...xs];",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 4."
          },
          {
            "text": "  const sorted = [...xs].sort((a,b)=>Math.abs(a)-Math.abs(b));",
            "why": "Expected 5 for [5,-5,5]. This version returns -5."
          }
        ]
      },
      {
        "correct": "  const left = Math.floor((sorted.length-1)/2);",
        "why": "The lower middle index rounds down after subtracting one.",
        "wrong": [
          {
            "text": "  const left = Math.floor(sorted.length/2);",
            "why": "Expected 1.5 for [1,2]. This version returns 2."
          },
          {
            "text": "  const left = 0;",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0.5."
          },
          {
            "text": "  const left = Math.floor((sorted.length-2)/2);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  const right = Math.floor(sorted.length/2);",
        "why": "The upper middle index rounds down from half the length.",
        "wrong": [
          {
            "text": "  const right = Math.floor(sorted.length/3);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 1."
          },
          {
            "text": "  const right = sorted.length-1;",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 3."
          },
          {
            "text": "  const right = Math.ceil(sorted.length/2);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 3."
          }
        ]
      },
      {
        "correct": "  const total = sorted[left]+sorted[right];",
        "why": "Average the values at these positions.",
        "wrong": [
          {
            "text": "  const total = left+right;",
            "why": "Expected 1 for [1]. This version returns 0."
          },
          {
            "text": "  const total = sorted[left]*sorted[right];",
            "why": "Expected 1 for [1]. This version returns 0.5."
          },
          {
            "text": "  const total = sorted[right]-sorted[left];",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  return total/2;",
        "why": "Division by two retains half-integer medians.",
        "wrong": [
          {
            "text": "  return Math.floor(total/2);",
            "why": "Expected 1.5 for [1,2]. This version returns 1."
          },
          {
            "text": "  return total;",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 4."
          },
          {
            "text": "  return Math.abs(total/2);",
            "why": "Expected -3 for [-3,-2,-4]. This version returns 3."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        2,
        1,
        3,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-packet-narrow",
    "revision": 1,
    "title": "The Unknown Packet",
    "topics": [
      "Type guards",
      "Narrowing"
    ],
    "problem": "Read unknown JSON. Accept a non-array object with an own amount field containing a positive safe integer. Return that amount or null on rejection.",
    "examples": [
      "solve({\"amount\":1}) → 1",
      "solve({\"amount\":\"2\"}) → null"
    ],
    "approach": "Narrow one property at a time. The in check narrows the object type, and the own-property test excludes inherited fields.",
    "complexity": "O(1) time and space for a fixed field name on ordinary JSON.",
    "lines": [
      "function solve(value: unknown): number | null {",
      {
        "correct": "  if (typeof value !== \"object\" || !value || Array.isArray(value)) return null;",
        "why": "Null has object type, so reject it explicitly along with arrays and primitives.",
        "wrong": [
          {
            "text": "  if (typeof value !== \"object\") return null;",
            "why": "TypeScript rejects this line with TS18047. 'value' is possibly 'null'."
          },
          {
            "text": "  if (!value) return null;",
            "why": "TypeScript rejects this line with TS2638. Type '{}' may represent a primitive value, which is not permitted as the right operand of the 'in' operator."
          },
          {
            "text": "  if (typeof value !== \"object\" || !value || !Array.isArray(value)) return null;",
            "why": "Expected 1 for {\"amount\":1}. This version returns null."
          }
        ]
      },
      {
        "correct": "  if (!(\"amount\" in value) || !Object.hasOwn(value, \"amount\")) return null;",
        "why": "Require the field on the object itself and narrow its shape for the compiler.",
        "wrong": [
          {
            "text": "  if (!Object.hasOwn(value, \"amount\")) return null;",
            "why": "TypeScript rejects this line with TS2339. Property 'amount' does not exist on type 'object'."
          },
          {
            "text": "  if (!(\"amount\" in value) || Object.hasOwn(value, \"amount\")) return null;",
            "why": "Expected 1 for {\"amount\":1}. This version returns null."
          },
          {
            "text": "  if (!(\"amount\" in value) || !(\"total\" in value)) return null;",
            "why": "Expected 1 for {\"amount\":1}. This version returns null."
          }
        ]
      },
      "  const n = value.amount;",
      {
        "correct": "  if (typeof n !== \"number\") return null;",
        "why": "Only primitive numbers can cross this boundary.",
        "wrong": [
          {
            "text": "  if (typeof n === \"number\") return null;",
            "why": "TypeScript rejects this line with TS2322. Type 'unknown' is not assignable to type 'number | null'."
          },
          {
            "text": "  if (!n) return null;",
            "why": "TypeScript rejects this line with TS2322. Type '{}' is not assignable to type 'number'."
          },
          {
            "text": "  if (typeof n !== \"number\" || n === 1) return null;",
            "why": "Expected 1 for {\"amount\":1}. This version returns null."
          }
        ]
      },
      {
        "correct": "  if (!Number.isSafeInteger(n)) return null;",
        "why": "Reject fractional or potentially imprecise integer values.",
        "wrong": [
          {
            "text": "  if (!Number.isInteger(n)) return null;",
            "why": "Expected null for {\"amount\":9007199254740992}. This version returns 9007199254740992."
          },
          {
            "text": "  if (!Number.isFinite(n)) return null;",
            "why": "Expected null for {\"amount\":1.2}. This version returns 1.2."
          },
          {
            "text": "  if (Number.isSafeInteger(n)) return null;",
            "why": "Expected 1 for {\"amount\":1}. This version returns null."
          }
        ]
      },
      {
        "correct": "  return n > 0 ? n : null;",
        "why": "The smallest admissible amount is one.",
        "wrong": [
          {
            "text": "  return n >= 0 ? n : null;",
            "why": "Expected null for {\"amount\":0}. This version returns 0."
          },
          {
            "text": "  return n > 1 ? n : null;",
            "why": "Expected 1 for {\"amount\":1}. This version returns null."
          },
          {
            "text": "  return Math.abs(n);",
            "why": "Expected null for {\"amount\":0}. This version returns 0."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        3,
        2,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-sorted-insert",
    "revision": 1,
    "title": "Insertion Point",
    "topics": [
      "Binary search",
      "Boundaries"
    ],
    "problem": "Find the first position whose value is at least target in a sorted integer array. Return length when all values are smaller. Use [lo, hi), initialized in either order. Probe index floor((lo + hi) / 2) on each pass.",
    "examples": [
      "solve([[-1,0,2,4,4],-4]) → 0",
      "solve([[-1,0,2,4,4],0]) → 1"
    ],
    "approach": "The insertion point stays between the two bounds, inclusive. An equal midpoint can still have equal predecessors, so retain its index as the upper bound.",
    "complexity": "O(log n) time and O(1) space.",
    "lines": [
      "function solve([xs, target]: [number[], number]): number {",
      {
        "correct": "  let lo = 0;",
        "why": "The insertion point may precede the first item.",
        "wrong": [
          {
            "text": "  let lo = 1;",
            "why": "Expected 0 for [[-1,0,2,4,4],-4]. This version returns 1."
          },
          {
            "text": "  let lo = xs.length;",
            "why": "Expected 0 for [[-1,0,2,4,4],-4]. This version returns 5."
          },
          {
            "text": "  let lo = Math.min(1,xs.length);",
            "why": "Expected 0 for [[-1,0,2,4,4],-4]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  let hi = xs.length;",
        "why": "The exclusive end allows insertion after every item.",
        "wrong": [
          {
            "text": "  let hi = xs.length-1;",
            "why": "Expected 5 for [[-1,0,2,4,4],9]. This version returns 4."
          },
          {
            "text": "  let hi = Math.floor(xs.length/2);",
            "why": "Expected 3 for [[-1,0,2,4,4],3]. This version returns 2."
          },
          {
            "text": "  let hi = Math.min(1,xs.length);",
            "why": "Expected 2 for [[-1,0,2,4,4],1]. This version returns 1."
          }
        ]
      },
      "  while (lo < hi) {",
      "    const mid = lo + Math.floor((hi-lo)/2);",
      {
        "correct": "    if (xs[mid] < target) lo = mid + 1;",
        "why": "Discard the midpoint only when its value is strictly smaller.",
        "wrong": [
          {
            "text": "    if (xs[mid] <= target) lo = mid + 1;",
            "why": "Expected 1 for [[-1,0,2,4,4],0]. This version returns 2."
          },
          {
            "text": "    if (xs[mid] > target) lo = mid + 1;",
            "why": "Expected 0 for [[-1,0,2,4,4],-4]. This version returns 5."
          },
          {
            "text": "    if (xs[mid] === target) lo = mid + 1;",
            "why": "Expected 1 for [[-1,0,2,4,4],0]. This version returns 2."
          }
        ]
      },
      {
        "correct": "    else hi = mid;",
        "why": "Keep the midpoint as a candidate upper bound.",
        "wrong": [
          {
            "text": "    else hi = mid-1;",
            "why": "Expected 2 for [[-1,0,2,4,4],1]. This version returns 1."
          },
          {
            "text": "    else hi = lo;",
            "why": "Expected 1 for [[-1,0,2,4,4],0]. This version returns 0."
          },
          {
            "text": "    else hi = Math.max(lo,mid-1);",
            "why": "Expected 2 for [[-1,0,2,4,4],1]. This version returns 1."
          }
        ]
      },
      "  }",
      {
        "correct": "  return lo;",
        "why": "The converged lower bound is the insertion index.",
        "wrong": [
          {
            "text": "  return lo-1;",
            "why": "Expected 0 for [[-1,0,2,4,4],-4]. This version returns -1."
          },
          {
            "text": "  return Math.min(lo,xs.length-1);",
            "why": "Expected 5 for [[-1,0,2,4,4],9]. This version returns 4."
          },
          {
            "text": "  return xs[lo] ?? -1;",
            "why": "Expected 0 for [[-1,0,2,4,4],-4]. This version returns -1."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-bucket-tally",
    "revision": 1,
    "title": "Letter Census",
    "topics": [
      "Maps",
      "Counting"
    ],
    "problem": "Count lowercase ASCII letters. Return sorted [letter,count] pairs ordered by ascending letter. Read the previous count before writing its successor, then materialize entries before sorting.",
    "examples": [
      "solve(\"aabbbc\") → [[\"a\",2],[\"b\",3],[\"c\",1]]",
      "solve(\"\") → []"
    ],
    "approach": "A missing key has zero prior observations. Sort the unique keys after counting.",
    "complexity": "Expected O(n + k log k) time and O(k) space for k distinct letters with comparison sorting.",
    "lines": [
      "function solve(text: string): [string,number][] {",
      {
        "correct": "  const counts = new Map<string,number>();",
        "why": "Start with no observed symbols.",
        "wrong": [
          {
            "text": "  const counts = new Map([[\"a\",0]]);",
            "why": "Expected [] for \"\". This version returns [[\"a\",0]]."
          },
          {
            "text": "  const counts = new Map([[\"z\",1]]);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",2],[\"b\",3],[\"c\",1],[\"z\",1]]."
          },
          {
            "text": "  const counts = new Map([[\"a\",2]]);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",4],[\"b\",3],[\"c\",1]]."
          }
        ]
      },
      "  for (const c of text) {",
      {
        "correct": "    const prior = counts.get(c) ?? 0;",
        "why": "Missing symbols have zero prior occurrences.",
        "wrong": [
          {
            "text": "    const prior = counts.get(c) ?? 1;",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",3],[\"b\",4],[\"c\",2]]."
          },
          {
            "text": "    const prior = counts.size;",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",2],[\"b\",3],[\"c\",3]]."
          },
          {
            "text": "    const prior = counts.get(text[0]) ?? 0;",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",2],[\"b\",3],[\"c\",3]]."
          }
        ]
      },
      {
        "correct": "    counts.set(c, prior+1);",
        "why": "One new sighting increments exactly one bucket.",
        "wrong": [
          {
            "text": "    counts.set(c, prior);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",0],[\"b\",0],[\"c\",0]]."
          },
          {
            "text": "    counts.set(c, 1);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",1],[\"b\",1],[\"c\",1]]."
          },
          {
            "text": "    counts.set(c, prior+2);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",4],[\"b\",6],[\"c\",2]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  const pairs = [...counts];",
        "why": "Materialize every unique symbol and its final count.",
        "wrong": [
          {
            "text": "  const pairs = [...counts].slice(1);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"b\",3],[\"c\",1]]."
          },
          {
            "text": "  const pairs = [...counts].filter(x=>x[1]>1);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",2],[\"b\",3]]."
          },
          {
            "text": "  const pairs = [...counts].slice(0,2);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"a\",2],[\"b\",3]]."
          }
        ]
      },
      {
        "correct": "  return pairs.sort(([a],[b])=>a < b ? -1 : 1);",
        "why": "Sort by ascending letter regardless of frequency.",
        "wrong": [
          {
            "text": "  return pairs.reverse();",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"c\",1],[\"b\",3],[\"a\",2]]."
          },
          {
            "text": "  return pairs;",
            "why": "Expected [[\"a\",2],[\"b\",1]] for \"baa\". This version returns [[\"b\",1],[\"a\",2]]."
          },
          {
            "text": "  return pairs.sort((a,b)=>b[1]-a[1]);",
            "why": "Expected [[\"a\",2],[\"b\",3],[\"c\",1]] for \"aabbbc\". This version returns [[\"b\",3],[\"a\",2],[\"c\",1]]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-stale-read",
    "revision": 1,
    "title": "Latest Revision",
    "topics": [
      "Records",
      "State machines"
    ],
    "problem": "Given [revision,value] events with nonnegative integer revisions, return the value of the first event at the highest revision, or null for an empty stream.",
    "examples": [
      "solve([[1,8],[1,9]]) → 8",
      "solve([]) → null"
    ],
    "approach": "Require strictly newer revisions. The first event at any revision wins ties.",
    "complexity": "O(n) time and O(1) space.",
    "lines": [
      "function solve(events: number[][]): number | null {",
      {
        "correct": "  let latest = -1;",
        "why": "The sentinel must precede revision zero.",
        "wrong": [
          {
            "text": "  let latest = 0;",
            "why": "Expected 0 for [[0,0]]. This version returns null."
          },
          {
            "text": "  let latest = 1;",
            "why": "Expected 8 for [[1,8],[1,9]]. This version returns null."
          },
          {
            "text": "  let latest = events.length;",
            "why": "Expected 8 for [[1,8],[1,9]]. This version returns null."
          }
        ]
      },
      {
        "correct": "  let value: number | null = null;",
        "why": "No observed event has a value yet.",
        "wrong": [
          {
            "text": "  let value: number | null = 0;",
            "why": "Expected null for []. This version returns 0."
          },
          {
            "text": "  let value: number | null = -1;",
            "why": "Expected null for []. This version returns -1."
          },
          {
            "text": "  let value: number | null = events.length;",
            "why": "Expected null for []. This version returns 0."
          }
        ]
      },
      "  for (const [rev, next] of events) {",
      {
        "correct": "    if (rev <= latest) continue;",
        "why": "Skip equal revisions as well as older revisions.",
        "wrong": [
          {
            "text": "    if (rev < latest) continue;",
            "why": "Expected 8 for [[1,8],[1,9]]. This version returns 9."
          },
          {
            "text": "    if (rev >= latest) continue;",
            "why": "Expected 8 for [[1,8],[1,9]]. This version returns null."
          },
          {
            "text": "    if (rev === latest) continue;",
            "why": "Expected 10 for [[4,10],[2,3]]. This version returns 3."
          }
        ]
      },
      {
        "correct": "    latest = rev;",
        "why": "Remember the revision of this accepted event.",
        "wrong": [
          {
            "text": "    latest = next;",
            "why": "Expected 9 for [[0,8],[1,9]]. This version returns 8."
          },
          {
            "text": "    latest = latest+1;",
            "why": "Expected 8 for [[1,8],[1,9]]. This version returns 9."
          },
          {
            "text": "    latest = rev+2;",
            "why": "Expected 9 for [[0,8],[1,9]]. This version returns 8."
          }
        ]
      },
      {
        "correct": "    value = next;",
        "why": "Store even a zero payload unchanged.",
        "wrong": [
          {
            "text": "    value = rev;",
            "why": "Expected 8 for [[1,8],[1,9]]. This version returns 1."
          },
          {
            "text": "    value = value ?? next;",
            "why": "Expected 9 for [[0,8],[1,9]]. This version returns 8."
          },
          {
            "text": "    value = next || null;",
            "why": "Expected 0 for [[0,0]]. This version returns null."
          }
        ]
      },
      "  }",
      "  return value;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4
      ],
      [
        0,
        1,
        2,
        4,
        3
      ],
      [
        1,
        0,
        2,
        4,
        3
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-nested-total",
    "revision": 1,
    "title": "Only Successful Jobs",
    "topics": [
      "Discriminated unions",
      "Reduction"
    ],
    "problem": "Each job is either a success with units or a retry with delay. Sum strictly positive units from successes, cap the final sum at ten, and report remaining capacity. Narrow first, then clamp after the loop.",
    "examples": [
      "solve([{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]) → 0",
      "solve([{\"kind\":\"retry\",\"delay\":2}]) → 10"
    ],
    "approach": "The discriminant unlocks units. Saturate once after summing accepted work.",
    "complexity": "O(n) time and O(1) space.",
    "lines": [
      "type Job = {kind:\"ok\", units:number} | {kind:\"retry\", delay:number};",
      "function solve(jobs: Job[]): number {",
      {
        "correct": "  let total = 0;",
        "why": "Start with no units consumed.",
        "wrong": [
          {
            "text": "  let total = 1;",
            "why": "Expected 10 for [{\"kind\":\"retry\",\"delay\":2}]. This version returns 9."
          },
          {
            "text": "  let total = -1;",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]. This version returns 1."
          },
          {
            "text": "  let total = jobs.length;",
            "why": "Expected 10 for [{\"kind\":\"retry\",\"delay\":2}]. This version returns 9."
          }
        ]
      },
      "  for (const job of jobs) {",
      {
        "correct": "    if (job.kind !== \"ok\") continue;",
        "why": "Narrow to the success variant before reading units.",
        "wrong": [
          {
            "text": "    if (job.kind === \"ok\") continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'units' does not exist on type '{ kind: \"retry\"; delay: number; }'."
          },
          {
            "text": "    if (\"units\" in job) continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'units' does not exist on type '{ kind: \"retry\"; delay: number; }'."
          },
          {
            "text": "    if (job.kind !== \"ok\" || job.units === 1) continue;",
            "why": "Expected 9 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]. This version returns 10."
          }
        ]
      },
      {
        "correct": "    total += Math.max(0,job.units);",
        "why": "Ignore negative units and preserve positive magnitudes.",
        "wrong": [
          {
            "text": "    total += job.units;",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]. This version returns 1."
          },
          {
            "text": "    total += Math.abs(job.units);",
            "why": "Expected 10 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":-3},{\"kind\":\"ok\",\"units\":-2},{\"kind\":\"ok\",\"units\":-4}]. This version returns 1."
          },
          {
            "text": "    total += Number(job.units > 0);",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]. This version returns 7."
          }
        ]
      },
      "  }",
      {
        "correct": "  const used = Math.min(10,total);",
        "why": "Apply the ceiling after accumulating.",
        "wrong": [
          {
            "text": "  const used = Math.max(10,total);",
            "why": "Expected 10 for [{\"kind\":\"retry\",\"delay\":2}]. This version returns 0."
          },
          {
            "text": "  const used = total;",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":7},{\"kind\":\"ok\",\"units\":3},{\"kind\":\"ok\",\"units\":5},{\"kind\":\"ok\",\"units\":8},{\"kind\":\"ok\",\"units\":6}]. This version returns -19."
          },
          {
            "text": "  const used = Math.min(9,total);",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  return 10-used;",
        "why": "Subtract used units from the available capacity.",
        "wrong": [
          {
            "text": "  return used;",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]. This version returns 10."
          },
          {
            "text": "  return 10-total;",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":7},{\"kind\":\"ok\",\"units\":3},{\"kind\":\"ok\",\"units\":5},{\"kind\":\"ok\",\"units\":8},{\"kind\":\"ok\",\"units\":6}]. This version returns -19."
          },
          {
            "text": "  return 10+used;",
            "why": "Expected 0 for [{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]. This version returns 20."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-shared-prefix",
    "revision": 1,
    "title": "Common Entrance",
    "topics": [
      "Strings",
      "Search"
    ],
    "problem": "Find the longest shared prefix of two ASCII strings. Return an empty string if they share no initial characters.",
    "examples": [
      "solve([\"castle\",\"cast\"]) → \"cast\"",
      "solve([\"aby\",\"abz\"]) → \"ab\""
    ],
    "approach": "Every position before the counter has matched. One mismatch rules out all longer prefixes.",
    "complexity": "O(min(n,m)) time and O(1) auxiliary space excluding output.",
    "lines": [
      "function solve([a,b]: string[]): string {",
      {
        "correct": "  const limit = Math.min(a.length,b.length);",
        "why": "Stop at the shorter length.",
        "wrong": [
          {
            "text": "  const limit = Math.min(a.length,b.length)-1;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"cas\"."
          },
          {
            "text": "  const limit = Number(a.length>0);",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"c\"."
          },
          {
            "text": "  const limit = Math.floor(Math.min(a.length,b.length)/2);",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"ca\"."
          }
        ]
      },
      {
        "correct": "  let count = 0;",
        "why": "No characters have matched before scanning.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"castl\"."
          },
          {
            "text": "  let count = -2;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"ca\"."
          },
          {
            "text": "  let count = limit;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"castle\"."
          }
        ]
      },
      "  for (let i = 0; i < limit; i++) {",
      {
        "correct": "    if (a[i] !== b[i]) break;",
        "why": "Compare corresponding characters and stop at the first mismatch.",
        "wrong": [
          {
            "text": "    if (a[i] === b[i]) break;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"\"."
          },
          {
            "text": "    if (a[i] !== b[0]) break;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"c\"."
          },
          {
            "text": "    if (a[0] !== b[0]) break;",
            "why": "Expected \"ab\" for [\"aby\",\"abz\"]. This version returns \"aby\"."
          }
        ]
      },
      {
        "correct": "    count += 1;",
        "why": "Each consecutive match extends the prefix once.",
        "wrong": [
          {
            "text": "    count = i;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"cas\"."
          },
          {
            "text": "    count += 2;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"castle\"."
          },
          {
            "text": "    count = 1;",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"c\"."
          }
        ]
      },
      "  }",
      {
        "correct": "  return a.slice(0,count);",
        "why": "The exclusive endpoint equals the number of matches.",
        "wrong": [
          {
            "text": "  return a.slice(count);",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"le\"."
          },
          {
            "text": "  return a.slice(0,count*2);",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"castle\"."
          },
          {
            "text": "  return a.slice(1,count);",
            "why": "Expected \"cast\" for [\"castle\",\"cast\"]. This version returns \"ast\"."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4
      ]
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-unpack-tags",
    "revision": 1,
    "title": "Message Tags",
    "topics": [
      "FlatMap",
      "Sets"
    ],
    "problem": "Flatten batches of tags, trim them, discard blanks, deduplicate case-sensitively in first-seen order and keep the final two unique tags. Follow that sequence.",
    "examples": [
      "solve([[\" A \",\"b\"],[\" A\",\"c\"]]) → [\"b\",\"c\"]",
      "solve([]) → []"
    ],
    "approach": "Trimming precedes deduplication because whitespace can disguise duplicate tags.",
    "complexity": "Expected O(n) time and space in total input size.",
    "lines": [
      "function solve(batches: string[][]): string[] {",
      {
        "correct": "  const flat = batches.flat();",
        "why": "Flatten exactly one batch level without reordering.",
        "wrong": [
          {
            "text": "  const flat = batches[0] ?? [];",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"A\",\"b\"]."
          },
          {
            "text": "  const flat = batches.flat().reverse();",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"A\",\"b\"]."
          },
          {
            "text": "  const flat = batches.flatMap(b=>b.slice(1));",
            "why": "Expected [\"0\"] for [[\"0\",\" \"]]. This version returns []."
          }
        ]
      },
      {
        "correct": "  const trimmed = flat.map(s=>s.trim());",
        "why": "Remove only surrounding whitespace.",
        "wrong": [
          {
            "text": "  const trimmed = flat.map(s=>s.trimStart());",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"A\",\"c\"]."
          },
          {
            "text": "  const trimmed = flat.map(s=>s.trimEnd());",
            "why": "Expected [\"A\"] for [[\" A \"]]. This version returns [\" A\"]."
          },
          {
            "text": "  const trimmed = flat.map(s=>s.trim().toLowerCase());",
            "why": "Expected [\"A\"] for [[\" A \"]]. This version returns [\"a\"]."
          }
        ]
      },
      {
        "correct": "  const valid = trimmed.filter(s=>s.length > 0);",
        "why": "Keep every nonempty string including a single character.",
        "wrong": [
          {
            "text": "  const valid = trimmed.filter(s=>s.length > 1);",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns []."
          },
          {
            "text": "  const valid = trimmed.filter(s=>s !== \"0\");",
            "why": "Expected [\"0\"] for [[\"0\",\" \"]]. This version returns [\"\"]."
          },
          {
            "text": "  const valid = trimmed.filter(s=>s.length === 0);",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns []."
          }
        ]
      },
      {
        "correct": "  const unique = [...new Set(valid)];",
        "why": "Set iteration preserves first appearances.",
        "wrong": [
          {
            "text": "  const unique = valid;",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"A\",\"c\"]."
          },
          {
            "text": "  const unique = [...new Set(valid)].sort();",
            "why": "Expected [\"z\",\"x\"] for [[\"z\",\"x\",\"z\"]]. This version returns [\"x\",\"z\"]."
          },
          {
            "text": "  const unique = valid.filter((x,i)=>valid.lastIndexOf(x)===i);",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"A\",\"c\"]."
          }
        ]
      },
      {
        "correct": "  return unique.slice(-2);",
        "why": "A suffix of length two also works on short inputs.",
        "wrong": [
          {
            "text": "  return unique.slice(0,2);",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"A\",\"b\"]."
          },
          {
            "text": "  return unique.slice(-1);",
            "why": "Expected [\"b\",\"c\"] for [[\" A \",\"b\"],[\" A\",\"c\"]]. This version returns [\"c\"]."
          },
          {
            "text": "  return unique.slice(1);",
            "why": "Expected [\"0\"] for [[\"0\",\" \"]]. This version returns []."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-safe-path",
    "revision": 1,
    "title": "Checkpoint Path",
    "topics": [
      "Nullish values",
      "Optional chaining"
    ],
    "problem": "Find the first checkpoint with the requested ID. Read its optional nested reading, substitute -1 if missing or null, cap readings at 100, and return missing or the decimal reading. Supplied readings are nonnegative integers.",
    "examples": [
      "solve([[{\"id\":2,\"data\":{\"reading\":0}}],2]) → \"0\"",
      "solve([[],1]) → \"missing\""
    ],
    "approach": "Optional chaining propagates absence. A negative sentinel lies outside the valid range, so zero remains a legitimate reading.",
    "complexity": "O(n) time and O(1) space for bounded identifiers.",
    "lines": [
      "type Point = {id:number, data?:{reading?:number|null}};",
      "function solve([points,id]: [Point[],number]): string {",
      {
        "correct": "  const point = points.find(p=>p.id===id);",
        "why": "Stop at the first record with the requested identifier.",
        "wrong": [
          {
            "text": "  const point = points.find(p=>p.id!==id);",
            "why": "Expected \"0\" for [[{\"id\":2,\"data\":{\"reading\":0}}],2]. This version returns \"missing\"."
          },
          {
            "text": "  const point = points[0];",
            "why": "Expected \"100\" for [[{\"id\":1},{\"id\":2,\"data\":{\"reading\":120}},{\"id\":2}],2]. This version returns \"missing\"."
          },
          {
            "text": "  const point = points.filter(p=>p.id===id).at(-1);",
            "why": "Expected \"100\" for [[{\"id\":1},{\"id\":2,\"data\":{\"reading\":120}},{\"id\":2}],2]. This version returns \"missing\"."
          }
        ]
      },
      {
        "correct": "  const reading = point?.data?.reading;",
        "why": "Both the checkpoint and its data may be absent.",
        "wrong": [
          {
            "text": "  const reading = point.data?.reading;",
            "why": "TypeScript rejects this line with TS18048. 'point' is possibly 'undefined'."
          },
          {
            "text": "  const reading = point?.data.reading;",
            "why": "TypeScript rejects this line with TS18048. 'point.data' is possibly 'undefined'."
          },
          {
            "text": "  const reading = point?.id;",
            "why": "Expected \"0\" for [[{\"id\":2,\"data\":{\"reading\":0}}],2]. This version returns \"2\"."
          }
        ]
      },
      {
        "correct": "  const n = reading ?? -1;",
        "why": "Only null and undefined select the sentinel.",
        "wrong": [
          {
            "text": "  const n = reading || -1;",
            "why": "Expected \"0\" for [[{\"id\":2,\"data\":{\"reading\":0}}],2]. This version returns \"missing\"."
          },
          {
            "text": "  const n = reading ?? 0;",
            "why": "Expected \"missing\" for [[],1]. This version returns \"0\"."
          },
          {
            "text": "  const n = reading ?? 1;",
            "why": "Expected \"missing\" for [[],1]. This version returns \"1\"."
          }
        ]
      },
      {
        "correct": "  const capped = Math.min(100,n);",
        "why": "Cap high readings while preserving negative absence.",
        "wrong": [
          {
            "text": "  const capped = Math.max(100,n);",
            "why": "Expected \"0\" for [[{\"id\":2,\"data\":{\"reading\":0}}],2]. This version returns \"100\"."
          },
          {
            "text": "  const capped = n;",
            "why": "Expected \"100\" for [[{\"id\":1},{\"id\":2,\"data\":{\"reading\":120}},{\"id\":2}],2]. This version returns \"120\"."
          },
          {
            "text": "  const capped = Math.min(99,n);",
            "why": "Expected \"100\" for [[{\"id\":1},{\"id\":2,\"data\":{\"reading\":120}},{\"id\":2}],2]. This version returns \"99\"."
          }
        ]
      },
      {
        "correct": "  return capped < 0 ? \"missing\" : String(capped);",
        "why": "Zero is present and a negative value means missing.",
        "wrong": [
          {
            "text": "  return capped <= 0 ? \"missing\" : String(capped);",
            "why": "Expected \"0\" for [[{\"id\":2,\"data\":{\"reading\":0}}],2]. This version returns \"missing\"."
          },
          {
            "text": "  return String(capped);",
            "why": "Expected \"missing\" for [[],1]. This version returns \"-1\"."
          },
          {
            "text": "  return capped < 0 ? \"missing\" : String(n);",
            "why": "Expected \"100\" for [[{\"id\":1},{\"id\":2,\"data\":{\"reading\":120}},{\"id\":2}],2]. This version returns \"120\"."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-rolling-pairs",
    "revision": 1,
    "title": "Adjacent Differences",
    "topics": [
      "Iteration",
      "Arrays"
    ],
    "problem": "Produce the signed difference next minus previous for every adjacent pair. Take the tail, pair each item with its predecessor, compute differences, keep only increases and return the largest increase or zero.",
    "examples": [
      "solve([4,2,4,-1,0]) → 2",
      "solve([]) → 0"
    ],
    "approach": "The tail index lines up with the previous position in the original sequence. Seed maximum at zero for a flat or falling signal.",
    "complexity": "O(n) time and space.",
    "lines": [
      "function solve(xs: number[]): number {",
      {
        "correct": "  const tail = xs.slice(1);",
        "why": "Skip the first item because it has no predecessor.",
        "wrong": [
          {
            "text": "  const tail = xs.slice(2);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const tail = xs.slice(0,-1);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const tail = xs.slice(1).reverse();",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 3."
          }
        ]
      },
      {
        "correct": "  const pairs = tail.map((x,i)=>[xs[i],x]);",
        "why": "The original array at the tail index is the predecessor.",
        "wrong": [
          {
            "text": "  const pairs = tail.map((x,i)=>[xs[0],x]);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const pairs = tail.map((x,i)=>[xs[i+1],x]);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const pairs = tail.map((x,i)=>[i,x]);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 3."
          }
        ]
      },
      {
        "correct": "  const differences = pairs.map(([a,b])=>b-a);",
        "why": "Subtract earlier from later to keep direction.",
        "wrong": [
          {
            "text": "  const differences = pairs.map(([a,b])=>a+b);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 6."
          },
          {
            "text": "  const differences = pairs.map(([a,b])=>Math.abs(b-a));",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 5."
          },
          {
            "text": "  const differences = pairs.map(([a,b])=>b);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 4."
          }
        ]
      },
      {
        "correct": "  const gains = differences.filter(d=>d>0);",
        "why": "Only strictly positive steps count.",
        "wrong": [
          {
            "text": "  const gains = differences.filter(d=>d>1);",
            "why": "Expected 1 for [1,2]. This version returns 0."
          },
          {
            "text": "  const gains = differences.filter(d=>d<0);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  const gains = differences.filter(d=>d===1);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  return gains.reduce((best,g)=>Math.max(best,g),0);",
        "why": "Accumulate a maximum with zero as the empty result.",
        "wrong": [
          {
            "text": "  return gains.reduce((best,g)=>best+g,0);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 3."
          },
          {
            "text": "  return gains.reduce((best,g)=>Math.min(best,g),0);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 0."
          },
          {
            "text": "  return gains.reduce((best,g)=>g,0);",
            "why": "Expected 2 for [4,2,4,-1,0]. This version returns 1."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-clamp-retry",
    "revision": 1,
    "title": "Retry Schedule",
    "topics": [
      "Retries",
      "Exponential backoff"
    ],
    "problem": "For a zero-based attempt, compute a power-of-two factor, multiply by the positive base delay, cap at maxDelay, add signed jitter, then clamp the result to [0,maxDelay]. Attempts are 0 through 15. All times are small integers.",
    "examples": [
      "solve([3,5,30,-3]) → 27",
      "solve([0,5,30,-8]) → 0"
    ],
    "approach": "Cap before applying jitter so a negative adjustment can still shorten a saturated retry. Clamp again to enforce the final deadline bounds.",
    "complexity": "O(1) time and space.",
    "lines": [
      "function solve([attempt,base,maxDelay,jitter]: number[]): number {",
      {
        "correct": "  const factor = 2 ** attempt;",
        "why": "Attempt zero uses a factor of one.",
        "wrong": [
          {
            "text": "  const factor = 2 * attempt;",
            "why": "Expected 4 for [0,3,20,1]. This version returns 1."
          },
          {
            "text": "  const factor = 2 ** (attempt+1);",
            "why": "Expected 0 for [0,5,30,-8]. This version returns 2."
          },
          {
            "text": "  const factor = attempt+1;",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 17."
          }
        ]
      },
      {
        "correct": "  const raw = base * factor;",
        "why": "Scale the base multiplicatively.",
        "wrong": [
          {
            "text": "  const raw = base + factor;",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 10."
          },
          {
            "text": "  const raw = factor;",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 5."
          },
          {
            "text": "  const raw = base ** factor;",
            "why": "Expected 16 for [3,2,50,0]. This version returns 50."
          }
        ]
      },
      {
        "correct": "  const capped = Math.min(maxDelay,raw);",
        "why": "Limit the delay before jitter.",
        "wrong": [
          {
            "text": "  const capped = raw;",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 30."
          },
          {
            "text": "  const capped = Math.max(maxDelay,raw);",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 30."
          },
          {
            "text": "  const capped = Math.min(maxDelay,base);",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 2."
          }
        ]
      },
      {
        "correct": "  const adjusted = capped + jitter;",
        "why": "Add the signed adjustment to the capped delay.",
        "wrong": [
          {
            "text": "  const adjusted = capped - jitter;",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 30."
          },
          {
            "text": "  const adjusted = capped;",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 30."
          },
          {
            "text": "  const adjusted = capped + Math.abs(jitter);",
            "why": "Expected 27 for [3,5,30,-3]. This version returns 30."
          }
        ]
      },
      {
        "correct": "  return Math.max(0,Math.min(maxDelay,adjusted));",
        "why": "Enforce both lower and upper bounds on the adjusted result.",
        "wrong": [
          {
            "text": "  return Math.min(maxDelay,adjusted);",
            "why": "Expected 0 for [0,5,30,-8]. This version returns -3."
          },
          {
            "text": "  return Math.max(0,adjusted);",
            "why": "Expected 20 for [2,3,20,10]. This version returns 22."
          },
          {
            "text": "  return adjusted;",
            "why": "Expected 0 for [0,5,30,-8]. This version returns -3."
          }
        ]
      },
      "}"
    ],
    "difficulty": "medium"
  },
  {
    "id": "ts-best-segment",
    "revision": 1,
    "title": "Maximum Treasury Run",
    "topics": [
      "Dynamic programming",
      "Prefix sums"
    ],
    "problem": "For signed daily gains, return [best,ending], the maximum sum of any contiguous run and the maximum sum ending on the final day. Empty runs score zero. Track the running prefix, smallest prior prefix, best score and ending score. Within a day compute the prefix, minimum, ending and best in that order.",
    "examples": [
      "solve([2,-1,3,-4,5]) → [5,5]",
      "solve([]) → [0,0]"
    ],
    "approach": "Subtract the smallest prefix through this position from the current prefix. Including the current prefix permits an empty run.",
    "complexity": "O(n) time and O(1) space.",
    "lines": [
      "function solve(xs: number[]): number[] {",
      {
        "correct": "  let sum = 0;",
        "why": "The empty prefix contributes zero.",
        "wrong": [
          {
            "text": "  let sum = 1;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [6,6]."
          },
          {
            "text": "  let sum = -1;",
            "why": "Expected [1,1] for [1]. This version returns [0,0]."
          },
          {
            "text": "  let sum = xs.length;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [10,10]."
          }
        ]
      },
      {
        "correct": "  let low = 0;",
        "why": "Before reading anything only the empty prefix is eligible.",
        "wrong": [
          {
            "text": "  let low = 3;",
            "why": "Expected [1,1] for [1]. This version returns [0,0]."
          },
          {
            "text": "  let low = -4;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [9,9]."
          },
          {
            "text": "  let low = Infinity;",
            "why": "Expected [1,1] for [1]. This version returns [0,0]."
          }
        ]
      },
      "  let best = 0, ending = 0;",
      "  for (const x of xs) {",
      {
        "correct": "    sum += x;",
        "why": "The current prefix contains the entire signed history.",
        "wrong": [
          {
            "text": "    sum -= x;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [4,0]."
          },
          {
            "text": "    sum = x;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [9,9]."
          },
          {
            "text": "    sum += Math.abs(x);",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [15,15]."
          }
        ]
      },
      {
        "correct": "    low = Math.min(low,sum);",
        "why": "Include the current prefix so an empty run remains possible.",
        "wrong": [
          {
            "text": "    low = Math.min(0,sum);",
            "why": "Expected [7,6] for [-2,4,3,-1]. This version returns [5,4]."
          },
          {
            "text": "    low = Math.max(low,sum);",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [0,0]."
          },
          {
            "text": "    low = sum;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [0,0]."
          }
        ]
      },
      {
        "correct": "    ending = sum-low;",
        "why": "Subtract the lowest available baseline.",
        "wrong": [
          {
            "text": "    ending = low-sum;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [0,-5]."
          },
          {
            "text": "    ending = Math.max(0,sum);",
            "why": "Expected [7,6] for [-2,4,3,-1]. This version returns [5,4]."
          },
          {
            "text": "    ending = sum+low;",
            "why": "Expected [0,0] for [-5]. This version returns [0,-10]."
          }
        ]
      },
      {
        "correct": "    best = Math.max(best,ending);",
        "why": "A previous peak can survive a later drop.",
        "wrong": [
          {
            "text": "    best = ending;",
            "why": "Expected [9,7] for [9,-9,5,2]. This version returns [7,7]."
          },
          {
            "text": "    best = best+ending;",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [12,5]."
          },
          {
            "text": "    best = Math.min(best,ending);",
            "why": "Expected [5,5] for [2,-1,3,-4,5]. This version returns [0,5]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return [best,ending];",
        "why": "Report the global and terminal optima separately.",
        "wrong": [
          {
            "text": "  return [ending,best];",
            "why": "Expected [9,7] for [9,-9,5,2]. This version returns [7,9]."
          },
          {
            "text": "  return [best,sum];",
            "why": "Expected [0,0] for [-5]. This version returns [0,-5]."
          },
          {
            "text": "  return [best,best];",
            "why": "Expected [9,7] for [9,-9,5,2]. This version returns [9,9]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-unique-span",
    "revision": 1,
    "title": "Longest Clean Signal",
    "topics": [
      "Sliding window",
      "Maps"
    ],
    "problem": "Return the length of the longest substring without repeated letters in lowercase ASCII text. Track the most recent position of each letter in one pass.",
    "examples": [
      "solve(\"abracadabra\") → 4",
      "solve(\"\") → 0"
    ],
    "approach": "A repeat pushes the window past the earlier position only if it still lies inside. Recording the latest occurrence makes that check constant expected time.",
    "complexity": "Expected O(n) time and O(k) space for k distinct letters.",
    "lines": [
      "function solve(text: string): number {",
      "  const last = new Map<string,number>();",
      {
        "correct": "  let left = 0;",
        "why": "The initial window begins at zero.",
        "wrong": [
          {
            "text": "  let left = 1;",
            "why": "Expected 1 for \"a\". This version returns 0."
          },
          {
            "text": "  let left = text.length;",
            "why": "Expected 4 for \"abracadabra\". This version returns 0."
          },
          {
            "text": "  let left = 2;",
            "why": "Expected 1 for \"a\". This version returns 0."
          }
        ]
      },
      "  let best = 0;",
      "  for (let i=0; i<text.length; i++) {",
      {
        "correct": "    const c = text[i];",
        "why": "Read the current character, including the final position.",
        "wrong": [
          {
            "text": "    const c = text[0];",
            "why": "Expected 4 for \"abracadabra\". This version returns 1."
          },
          {
            "text": "    const c = text[i+1];",
            "why": "Expected 2 for \"aba\". This version returns 3."
          },
          {
            "text": "    const c = text[i%2];",
            "why": "Expected 4 for \"abracadabra\". This version returns 2."
          }
        ]
      },
      {
        "correct": "    const prior = last.get(c) ?? -1;",
        "why": "Use minus one so a missing character imposes no lower bound.",
        "wrong": [
          {
            "text": "    const prior = last.get(c) ?? 0;",
            "why": "Expected 1 for \"a\". This version returns 0."
          },
          {
            "text": "    const prior = last.get(text[0]) ?? -1;",
            "why": "Expected 4 for \"abracadabra\". This version returns 3."
          },
          {
            "text": "    const prior = last.size-1;",
            "why": "Expected 4 for \"abracadabra\". This version returns 6."
          }
        ]
      },
      {
        "correct": "    left = Math.max(left,prior+1);",
        "why": "Never move the left endpoint backwards.",
        "wrong": [
          {
            "text": "    left = prior+1;",
            "why": "Expected 4 for \"abracadabra\". This version returns 7."
          },
          {
            "text": "    left = Math.max(left,prior);",
            "why": "Expected 4 for \"abracadabra\". This version returns 5."
          },
          {
            "text": "    left = Math.min(left,prior+1);",
            "why": "Expected 4 for \"abracadabra\". This version returns 11."
          }
        ]
      },
      {
        "correct": "    last.set(c, i);",
        "why": "Remember the current absolute position for a later repeat.",
        "wrong": [
          {
            "text": "    last.set(c, left);",
            "why": "Expected 4 for \"abracadabra\". This version returns 7."
          },
          {
            "text": "    last.set(c, 0);",
            "why": "Expected 4 for \"abracadabra\". This version returns 10."
          },
          {
            "text": "    last.set(c, text.length-i);",
            "why": "Expected 4 for \"abracadabra\". This version returns 3."
          }
        ]
      },
      {
        "correct": "    best = Math.max(best,i-left+1);",
        "why": "Both endpoints belong to the current window.",
        "wrong": [
          {
            "text": "    best = Math.max(best,i-left);",
            "why": "Expected 4 for \"abracadabra\". This version returns 3."
          },
          {
            "text": "    best = i-left+1;",
            "why": "Expected 4 for \"abracadabra\". This version returns 3."
          },
          {
            "text": "    best = Math.max(best,last.size);",
            "why": "Expected 4 for \"abracadabra\". This version returns 5."
          }
        ]
      },
      "  }",
      {
        "correct": "  return best;",
        "why": "The global best can end well before the final character.",
        "wrong": [
          {
            "text": "  return last.size;",
            "why": "Expected 4 for \"abracadabra\". This version returns 5."
          },
          {
            "text": "  return left;",
            "why": "Expected 4 for \"abracadabra\". This version returns 8."
          },
          {
            "text": "  return text.length;",
            "why": "Expected 4 for \"abracadabra\". This version returns 11."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-ways",
    "revision": 1,
    "title": "Stairs with Broken Steps",
    "topics": [
      "Dynamic programming",
      "Boundaries"
    ],
    "problem": "Climb to step n (0 to 25) using jumps of one or two. Listed broken steps are forbidden landing points, always between 1 and n. Return the number of ways to reach n. There is one way to stay on the ground at step zero.",
    "examples": [
      "solve([4,[2]]) → 1",
      "solve([0,[]]) → 1"
    ],
    "approach": "The final jump uniquely partitions paths into two disjoint families. Forbidden landings keep a zero count.",
    "complexity": "Expected O(n+b) time and O(n+b) space with b broken entries.",
    "lines": [
      "function solve([n, broken]: [number,number[]]): number {",
      {
        "correct": "  const blocked = new Set(broken);",
        "why": "Each forbidden coordinate becomes a membership test.",
        "wrong": [
          {
            "text": "  const blocked = new Set(broken.slice(1));",
            "why": "Expected 1 for [4,[2]]. This version returns 5."
          },
          {
            "text": "  const blocked = new Set(broken.map(x=>x+1));",
            "why": "Expected 1 for [4,[2]]. This version returns 2."
          },
          {
            "text": "  const blocked = new Set([0]);",
            "why": "Expected 1 for [4,[2]]. This version returns 5."
          }
        ]
      },
      {
        "correct": "  const ways = Array<number>(n+1).fill(0);",
        "why": "A skipped landing contributes zero paths.",
        "wrong": [
          {
            "text": "  const ways = Array<number>(n+1).fill(1);",
            "why": "Expected 1 for [4,[2]]. This version returns 3."
          },
          {
            "text": "  const ways = Array<number>(n+1).fill(-1);",
            "why": "Expected 1 for [4,[2]]. This version returns -1."
          },
          {
            "text": "  const ways = Array<number>(n+1).fill(n);",
            "why": "Expected 1 for [4,[2]]. This version returns 9."
          }
        ]
      },
      {
        "correct": "  ways[0] = 1;",
        "why": "There is one empty way to stand at the ground.",
        "wrong": [
          {
            "text": "  ways[0] = 0;",
            "why": "Expected 1 for [4,[2]]. This version returns 0."
          },
          {
            "text": "  ways[0] = 2;",
            "why": "Expected 1 for [4,[2]]. This version returns 2."
          },
          {
            "text": "  ways[0] = n;",
            "why": "Expected 1 for [4,[2]]. This version returns 4."
          }
        ]
      },
      "  for (let i=1; i<=n; i++) {",
      "    if (blocked.has(i)) continue;",
      {
        "correct": "    const one = ways[i-1];",
        "why": "A final one-step jump leaves the preceding position.",
        "wrong": [
          {
            "text": "    const one = ways[0];",
            "why": "Expected 5 for [4,[]]. This version returns 3."
          },
          {
            "text": "    const one = ways[i];",
            "why": "Expected 1 for [4,[2]]. This version returns 0."
          },
          {
            "text": "    const one = i-1;",
            "why": "Expected 1 for [4,[2]]. This version returns 3."
          }
        ]
      },
      {
        "correct": "    const two = ways[i-2] ?? 0;",
        "why": "The missing position below ground contributes zero.",
        "wrong": [
          {
            "text": "    const two = ways[i-2] ?? 1;",
            "why": "Expected 1 for [4,[2]]. This version returns 2."
          },
          {
            "text": "    const two = ways[i-1];",
            "why": "Expected 1 for [4,[2]]. This version returns 0."
          },
          {
            "text": "    const two = ways[0];",
            "why": "Expected 1 for [4,[2]]. This version returns 2."
          }
        ]
      },
      {
        "correct": "    ways[i] = one+two;",
        "why": "The disjoint path families contribute additively.",
        "wrong": [
          {
            "text": "    ways[i] = one*two;",
            "why": "Expected 1 for [4,[2]]. This version returns 0."
          },
          {
            "text": "    ways[i] = Math.max(one,two);",
            "why": "Expected 5 for [4,[]]. This version returns 1."
          },
          {
            "text": "    ways[i] = one-two;",
            "why": "Expected 1 for [4,[2]]. This version returns -1."
          }
        ]
      },
      "  }",
      {
        "correct": "  return ways[n];",
        "why": "Only paths ending at the destination count.",
        "wrong": [
          {
            "text": "  return ways[n-1] ?? 0;",
            "why": "Expected 1 for [0,[]]. This version returns 0."
          },
          {
            "text": "  return ways[0];",
            "why": "Expected 5 for [4,[]]. This version returns 1."
          },
          {
            "text": "  return ways.length;",
            "why": "Expected 1 for [4,[2]]. This version returns 5."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ],
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6
      ],
      [
        1,
        0,
        2,
        4,
        3,
        5,
        6
      ],
      [
        1,
        2,
        0,
        3,
        4,
        5,
        6
      ],
      [
        1,
        2,
        0,
        4,
        3,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-balanced-transfer",
    "revision": 1,
    "title": "Balance Point",
    "topics": [
      "Prefix sums",
      "Invariants"
    ],
    "problem": "Return the first index where the sum strictly to its left equals the sum strictly to its right, or -1. Compute total and prior in either order. At each index read its value, derive the right sum, check equality, then advance the prior sum.",
    "examples": [
      "solve([2,-1,3,-4,5]) → 2",
      "solve([]) → -1"
    ],
    "approach": "Exclude the candidate itself from both sums. Testing before updating the left subtotal ensures the first valid index wins.",
    "complexity": "O(n) time and O(1) space.",
    "lines": [
      "function solve(xs: number[]): number {",
      {
        "correct": "  const total = xs.reduce((s,x)=>s+x,0);",
        "why": "Sum all signed entries once.",
        "wrong": [
          {
            "text": "  const total = xs.reduce((s,x)=>s-x,0);",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "  const total = xs.reduce((s,x)=>s+Math.abs(x),0);",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "  const total = xs.reduce((s,x)=>s+1,0);",
            "why": "Expected 0 for [0]. This version returns -1."
          }
        ]
      },
      {
        "correct": "  let prior = 0;",
        "why": "Nothing precedes index zero.",
        "wrong": [
          {
            "text": "  let prior = 1;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 1."
          },
          {
            "text": "  let prior = -1;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "  let prior = xs.length;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          }
        ]
      },
      "  for (let i=0; i<xs.length; i++) {",
      {
        "correct": "    const x = xs[i];",
        "why": "The candidate is the current signed entry.",
        "wrong": [
          {
            "text": "    const x = xs[0];",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "    const x = xs[i+1] ?? 0;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "    const x = Math.abs(xs[i]);",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 1."
          }
        ]
      },
      {
        "correct": "    const right = total-prior-x;",
        "why": "Remove both the earlier prefix and the candidate.",
        "wrong": [
          {
            "text": "    const right = total-prior;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "    const right = total-x;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 4."
          },
          {
            "text": "    const right = total+prior-x;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 4."
          }
        ]
      },
      {
        "correct": "    if (prior === right) return i;",
        "why": "Stop at the first equality of strict side sums.",
        "wrong": [
          {
            "text": "    if (prior >= right) return i;",
            "why": "Expected -1 for [-3,-1,-4]. This version returns 0."
          },
          {
            "text": "    if (prior < right) return i;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 0."
          },
          {
            "text": "    if (right === 0) return i;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 4."
          }
        ]
      },
      {
        "correct": "    prior += x;",
        "why": "Only after checking does the candidate join the prefix.",
        "wrong": [
          {
            "text": "    prior = x;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns -1."
          },
          {
            "text": "    prior -= x;",
            "why": "Expected 2 for [2,-1,3,-4,5]. This version returns 4."
          },
          {
            "text": "    prior += i;",
            "why": "Expected -1 for [1,2,3,4]. This version returns 3."
          }
        ]
      },
      "  }",
      {
        "correct": "  return -1;",
        "why": "Use the missing-index sentinel if the scan finishes.",
        "wrong": [
          {
            "text": "  return 0;",
            "why": "Expected -1 for []. This version returns 0."
          },
          {
            "text": "  return prior;",
            "why": "Expected -1 for []. This version returns 0."
          },
          {
            "text": "  return xs.length;",
            "why": "Expected -1 for []. This version returns 0."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-lru",
    "revision": 1,
    "title": "Eviction Order",
    "topics": [
      "Caching",
      "Maps"
    ],
    "problem": "A positive-capacity LRU cache starts empty. For each ASCII key, count a hit if present and refresh its insertion position. Only read and evict the oldest key once overflow is confirmed. Return [hits, keys] with surviving keys oldest first as a comma-separated string. Keys contain no commas.",
    "examples": [
      "solve([2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]) → [2,\"r,a\"]",
      "solve([1,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]) → [0,\"a\"]"
    ],
    "approach": "Map insertion order doubles as recency order when a hit is deleted before reinsertion. Replacing the value alone preserves its old position.",
    "complexity": "Expected O(n) time and O(capacity) space for bounded keys.",
    "lines": [
      "function solve([capacity, keys]: [number,string[]]): [number,string] {",
      "  const cache = new Map<string,true>();",
      {
        "correct": "  let hits = 0;",
        "why": "There are no initial hits.",
        "wrong": [
          {
            "text": "  let hits = 1;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [3,\"r,a\"]."
          },
          {
            "text": "  let hits = -1;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [1,\"r,a\"]."
          },
          {
            "text": "  let hits = capacity;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [4,\"r,a\"]."
          }
        ]
      },
      "  for (const key of keys) {",
      {
        "correct": "    if (cache.has(key)) hits++;",
        "why": "A hit requires membership before refreshing the key.",
        "wrong": [
          {
            "text": "    if (!cache.has(key)) hits++;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [9,\"r,a\"]."
          },
          {
            "text": "    if (cache.size > 0) hits++;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [10,\"r,a\"]."
          },
          {
            "text": "    if (key === keys[0]) hits++;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [5,\"r,a\"]."
          }
        ]
      },
      {
        "correct": "    cache.delete(key);",
        "why": "Remove the old position of this exact key if present.",
        "wrong": [
          {
            "text": "    cache.delete(keys[0]);",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [0,\"r,a\"]."
          },
          {
            "text": "    cache.delete(\"\");",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [1,\"r,a\"]."
          },
          {
            "text": "    cache.delete(key.toUpperCase());",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [1,\"r,a\"]."
          }
        ]
      },
      {
        "correct": "    cache.set(key,true);",
        "why": "Reinsert the same key at the newest position.",
        "wrong": [
          {
            "text": "    cache.set(key.toUpperCase(),true);",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [0,\"R,A\"]."
          },
          {
            "text": "    cache.set(keys[0],true);",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [4,\"a\"]."
          },
          {
            "text": "    cache.set(String(cache.size),true);",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [0,\"1,2\"]."
          }
        ]
      },
      {
        "correct": "    if (cache.size > capacity) {",
        "why": "A cache at capacity still fits.",
        "wrong": [
          {
            "text": "    if (cache.size >= capacity) {",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [0,\"a\"]."
          },
          {
            "text": "    if (cache.size < capacity) {",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [0,\"\"]."
          },
          {
            "text": "    if (cache.size > capacity+1) {",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [4,\"b,r,a\"]."
          }
        ]
      },
      {
        "correct": "      const oldest = cache.keys().next().value!;",
        "why": "The first iterator entry is the least recent key.",
        "wrong": [
          {
            "text": "      const oldest = key;",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [5,\"b,a\"]."
          },
          {
            "text": "      const oldest = keys[0];",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [2,\"c,d,b,r\"]."
          },
          {
            "text": "      const oldest = String(cache.size);",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [6,\"c,d,b,r,a\"]."
          }
        ]
      },
      "      cache.delete(oldest);",
      "    }",
      "  }",
      {
        "correct": "  return [hits,[...cache.keys()].join(\",\")];",
        "why": "Report the hit count and surviving keys in iteration order.",
        "wrong": [
          {
            "text": "  return [hits,[...cache.keys()].reverse().join(\",\")];",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [2,\"a,r\"]."
          },
          {
            "text": "  return [cache.size,[...cache.keys()].join(\",\")];",
            "why": "Expected [0,\"a\"] for [1,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [1,\"a\"]."
          },
          {
            "text": "  return [hits,keys.join(\",\")];",
            "why": "Expected [2,\"r,a\"] for [2,[\"a\",\"b\",\"r\",\"a\",\"c\",\"a\",\"d\",\"a\",\"b\",\"r\",\"a\"]]. This version returns [2,\"a,b,r,a,c,a,d,a,b,r,a\"]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-interval-merge",
    "revision": 1,
    "title": "Merge the Patrols",
    "topics": [
      "Intervals",
      "Sorting"
    ],
    "problem": "Merge touching or overlapping closed intervals [start,end] with start ≤ end. Copy and sort by start. For each interval inspect the final merged interval, append a fresh pair if disjoint, otherwise extend its right edge. Return the intervals in ascending order. Use a numeric tuple for each output pair.",
    "examples": [
      "solve([[4,5],[-1,2],[2,4]]) → [[-1,5]]",
      "solve([]) → []"
    ],
    "approach": "Sorted starts guarantee that only the last merged interval can overlap the incoming one. An enclosed interval cannot shrink the union.",
    "complexity": "O(n log n) with a comparison sort and O(n) space.",
    "lines": [
      "function solve(ranges: number[][]): number[][] {",
      {
        "correct": "  const sorted = ranges.slice();",
        "why": "Copy every interval, including singleton intervals.",
        "wrong": [
          {
            "text": "  const sorted = ranges.slice(1);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,4]]."
          },
          {
            "text": "  const sorted = ranges.slice(0,-1);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[4,5]]."
          },
          {
            "text": "  const sorted = ranges.filter(([a,b])=>a<b);",
            "why": "Expected [[0,9],[10,10]] for [[0,9],[1,2],[10,10]]. This version returns [[0,9]]."
          }
        ]
      },
      {
        "correct": "  sorted.sort(([a],[b])=>a-b);",
        "why": "Visit lower bounds in ascending numeric order.",
        "wrong": [
          {
            "text": "  sorted.sort(([a],[b])=>b-a);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[4,5]]."
          },
          {
            "text": "  sorted.sort(([a],[b])=>Math.abs(a)-Math.abs(b));",
            "why": "Expected [[-8,-3],[3,3],[4,4]] for [[4,4],[3,3],[-8,-3]]. This version returns [[3,3],[4,4]]."
          },
          {
            "text": "  sorted.sort(([a],[b])=>0);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[4,5]]."
          }
        ]
      },
      "  const result: [number,number][] = [];",
      "  for (const [a,b] of sorted) {",
      {
        "correct": "    const last = result.at(-1);",
        "why": "Only the last accumulated interval can still grow.",
        "wrong": [
          {
            "text": "    const last = result[0];",
            "why": "Expected [[1,2],[4,7]] for [[1,2],[4,6],[5,7]]. This version returns [[1,2],[4,6],[5,7]]."
          },
          {
            "text": "    const last = result.at(-2);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[2,4],[4,5]]."
          },
          {
            "text": "    const last = result[1];",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[2,5]]."
          }
        ]
      },
      {
        "correct": "    if (!last || a>last[1]) {",
        "why": "A shared endpoint belongs to both closed intervals.",
        "wrong": [
          {
            "text": "    if (!last || a>=last[1]) {",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[2,4],[4,5]]."
          },
          {
            "text": "    if (!last || b>last[1]) {",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[2,4],[4,5]]."
          },
          {
            "text": "    if (!last || a>last[1]+1) {",
            "why": "Expected [[0,9],[10,10]] for [[0,9],[1,2],[10,10]]. This version returns [[0,10]]."
          }
        ]
      },
      {
        "correct": "      result.push([a,b]);",
        "why": "Start an independent pair with the original bounds.",
        "wrong": [
          {
            "text": "      result.push([b,a]);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[2,-1],[4,2],[5,4]]."
          },
          {
            "text": "      result.push([a,a]);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,-1],[2,2],[4,4]]."
          },
          {
            "text": "      result.push([a,b+1]);",
            "why": "Expected [[0,9],[10,10]] for [[0,9],[1,2],[10,10]]. This version returns [[0,10]]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      last[1] = Math.max(last[1],b);",
        "why": "Keep the farther endpoint even when the incoming interval is nested.",
        "wrong": [
          {
            "text": "      last[1] = b;",
            "why": "Expected [[0,9],[10,10]] for [[0,9],[1,2],[10,10]]. This version returns [[0,2],[10,10]]."
          },
          {
            "text": "      last[1] = Math.min(last[1],b);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[4,5]]."
          },
          {
            "text": "      last[1] = Math.max(last[1],a);",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[4,5]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return result;",
        "why": "Return the merged intervals in the accumulated order.",
        "wrong": [
          {
            "text": "  return result.reverse();",
            "why": "Expected [[0,9],[10,10]] for [[0,9],[1,2],[10,10]]. This version returns [[10,10],[0,9]]."
          },
          {
            "text": "  return sorted;",
            "why": "Expected [[-1,5]] for [[4,5],[-1,2],[2,4]]. This version returns [[-1,2],[2,4],[4,5]]."
          },
          {
            "text": "  return result.slice(0,1);",
            "why": "Expected [[0,9],[10,10]] for [[0,9],[1,2],[10,10]]. This version returns [[0,9]]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-reachable",
    "revision": 1,
    "title": "Breadth First Beacon",
    "topics": [
      "Graphs",
      "Queues"
    ],
    "problem": "Given the adjacency lists of a nonempty directed graph, return shortest edge counts from vertex zero. Use -1 for unreachable vertices. Use a FIFO array and mark vertices on enqueue. Inputs have at most 30 vertices and valid indexes.",
    "examples": [
      "solve([[2],[],[1,0],[]]) → [0,2,1,-1]",
      "solve([[]]) → [0]"
    ],
    "approach": "The first discovery occurs at minimum distance because earlier queue layers are exhausted before later layers. Discovery marking also prevents duplicates on cycles.",
    "complexity": "O(V+E) time and O(V) auxiliary space.",
    "lines": [
      "function solve(graph: number[][]): number[] {",
      {
        "correct": "  const dist = Array<number>(graph.length).fill(-1);",
        "why": "Allocate exactly one missing-distance sentinel per vertex.",
        "wrong": [
          {
            "text": "  const dist = Array<number>(graph.length).fill(0);",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,0,0,0]."
          },
          {
            "text": "  const dist = Array<number>(graph.length).fill(1);",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,1,1,1]."
          },
          {
            "text": "  const dist = Array<number>(graph.length+1).fill(-1);",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,2,1,-1,-1]."
          }
        ]
      },
      {
        "correct": "  dist[0] = 0;",
        "why": "The source is zero edges from itself.",
        "wrong": [
          {
            "text": "  dist[0] = 1;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [1,3,2,-1]."
          },
          {
            "text": "  dist[0] = 2;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [2,4,3,-1]."
          },
          {
            "text": "  dist[0] = graph.length;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [4,6,5,-1]."
          }
        ]
      },
      {
        "correct": "  const queue = [0];",
        "why": "Explore outgoing edges from vertex zero first.",
        "wrong": [
          {
            "text": "  const queue = [graph.length-1];",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,-1,-1]."
          },
          {
            "text": "  const queue = [1];",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,-1,-1]."
          },
          {
            "text": "  const queue = [graph.length];",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,-1,-1]."
          }
        ]
      },
      "  for (let head=0; head<queue.length && head<graph.length; head++) {",
      "    const v = queue[head];",
      {
        "correct": "    for (const next of graph[v] ?? []) {",
        "why": "Traverse all outgoing edges of the dequeued vertex.",
        "wrong": [
          {
            "text": "    for (const next of graph[0]) {",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,1,-1]."
          },
          {
            "text": "    for (const next of graph[v]?.slice(1) ?? []) {",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,-1,-1]."
          },
          {
            "text": "    for (const next of graph.at(-1) ?? []) {",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,-1,-1]."
          }
        ]
      },
      {
        "correct": "      if (dist[next] !== -1) continue;",
        "why": "Skip every already discovered vertex, including the source.",
        "wrong": [
          {
            "text": "      if (dist[next] === -1) continue;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,-1,-1]."
          },
          {
            "text": "      if (dist[next] > 0) continue;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [2,2,1,-1]."
          },
          {
            "text": "      if (next <= v) continue;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,-1,1,-1]."
          }
        ]
      },
      {
        "correct": "      dist[next] = dist[v]+1;",
        "why": "Traversing one edge extends the shortest known route by one.",
        "wrong": [
          {
            "text": "      dist[next] = dist[v];",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,0,0,-1]."
          },
          {
            "text": "      dist[next] = head+1;",
            "why": "Expected [0,1,1,2,2] for [[1,2],[3],[4],[],[]]. This version returns [0,1,1,2,3]."
          },
          {
            "text": "      dist[next] = next;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,1,2,-1]."
          }
        ]
      },
      "      queue.push(next);",
      "    }",
      "  }",
      {
        "correct": "  return dist;",
        "why": "Report distances indexed by vertex, including unreachable vertices.",
        "wrong": [
          {
            "text": "  return dist.slice(1);",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [2,1,-1]."
          },
          {
            "text": "  return dist.map(Math.abs);",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,2,1,1]."
          },
          {
            "text": "  return queue;",
            "why": "Expected [0,2,1,-1] for [[2],[],[1,0],[]]. This version returns [0,2,1]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-bounded-pack",
    "revision": 1,
    "title": "Single Use Cargo",
    "topics": [
      "Dynamic programming",
      "Knapsack"
    ],
    "problem": "Maximize the number of items with positive integer weights that fit integer capacity c (0–100), each usable once. Initialize the table to zero, visit weights in input order and scan capacities downward. For each capacity read the predecessor, form the candidate, and merge it.",
    "examples": [
      "solve([[2,2,3],4]) → 2",
      "solve([[],0]) → 0"
    ],
    "approach": "Descending capacities keep the predecessor in the previous item layer. Ascending updates could reuse a single item arbitrarily.",
    "complexity": "O(nc) time and O(c) space.",
    "lines": [
      "function solve([weights,c]: [number[],number]): number {",
      {
        "correct": "  const best = Array<number>(c+1).fill(0);",
        "why": "With no items every capacity can hold zero items.",
        "wrong": [
          {
            "text": "  const best = Array<number>(c+1).fill(1);",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 3."
          },
          {
            "text": "  const best = Array<number>(c).fill(0);",
            "why": "Expected 2 for [[2,2,3],4]. This version returns NaN."
          },
          {
            "text": "  const best = Array<number>(c+1).fill(-1);",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  for (const w of weights) {",
        "why": "Each physical occurrence represents a separate item, including equal weights.",
        "wrong": [
          {
            "text": "  for (const w of new Set(weights)) {",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          },
          {
            "text": "  for (const w of weights.slice(1)) {",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          },
          {
            "text": "  for (const w of weights.filter(x=>x<c)) {",
            "why": "Expected 1 for [[3],3]. This version returns 0."
          }
        ]
      },
      {
        "correct": "    for (let cap=c; cap>=w; cap--) {",
        "why": "An exact fit is allowed and the predecessor must be nonnegative.",
        "wrong": [
          {
            "text": "    for (let cap=c; cap>w; cap--) {",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          },
          {
            "text": "    for (let cap=c; cap>=1; cap--) {",
            "why": "Expected 2 for [[2,2,3],4]. This version returns NaN."
          },
          {
            "text": "    for (let cap=c; cap>=w+2; cap--) {",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          }
        ]
      },
      {
        "correct": "      const previous = best[cap-w];",
        "why": "Look up the remaining capacity before adding this item.",
        "wrong": [
          {
            "text": "      const previous = best[cap-1];",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 3."
          },
          {
            "text": "      const previous = best[0];",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          },
          {
            "text": "      const previous = best[cap];",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 3."
          }
        ]
      },
      {
        "correct": "      const candidate = previous+1;",
        "why": "The objective counts pieces rather than weight.",
        "wrong": [
          {
            "text": "      const candidate = previous+w;",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 4."
          },
          {
            "text": "      const candidate = previous;",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 0."
          },
          {
            "text": "      const candidate = previous+2;",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 4."
          }
        ]
      },
      {
        "correct": "      best[cap] = Math.max(best[cap],candidate);",
        "why": "Keep the better of excluding and including the item.",
        "wrong": [
          {
            "text": "      best[cap] = candidate;",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          },
          {
            "text": "      best[cap] = Math.min(best[cap],candidate);",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 0."
          },
          {
            "text": "      best[cap] = best[cap]+candidate;",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 4."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return best[c];",
        "why": "Read the answer at the full capacity.",
        "wrong": [
          {
            "text": "  return best[0];",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 0."
          },
          {
            "text": "  return best[c-1];",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 1."
          },
          {
            "text": "  return best.length;",
            "why": "Expected 2 for [[2,2,3],4]. This version returns 5."
          }
        ]
      },
      "}"
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-bag-window",
    "revision": 1,
    "title": "Window Totals",
    "topics": [
      "Sliding window",
      "Streaming"
    ],
    "problem": "Compute every sum over exactly k consecutive small integer readings, with k a positive integer. Maintain a running subtotal. Report only complete windows, in arrival order.",
    "examples": [
      "solve([[2,-1,3,-4,5],2]) → [1,2,-1,1]",
      "solve([[2,-1,3,-4,5],1]) → [2,-1,3,-4,5]"
    ],
    "approach": "The outgoing position is exactly k ticks behind the incoming one. Updating the subtotal avoids rescanning a window.",
    "complexity": "O(n) time, O(1) auxiliary space excluding output.",
    "lines": [
      "function solve([xs,k]: [number[],number]): number[] {",
      {
        "correct": "  let sum = 0;",
        "why": "The empty prefix has sum zero.",
        "wrong": [
          {
            "text": "  let sum = 1;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [2,3,0,2]."
          },
          {
            "text": "  let sum = k;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [3,4,1,3]."
          },
          {
            "text": "  let sum = -1;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [0,1,-2,0]."
          }
        ]
      },
      "  const out: number[] = [];",
      "  for (let i=0; i<xs.length; i++) {",
      {
        "correct": "    sum += xs[i];",
        "why": "Add the signed reading at this position.",
        "wrong": [
          {
            "text": "    sum += Math.abs(xs[i]);",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [3,4,9,11]."
          },
          {
            "text": "    sum = xs[i];",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [-1,1,-3,2]."
          },
          {
            "text": "    sum += i;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1,1,5,6]."
          }
        ]
      },
      {
        "correct": "    const old = i-k;",
        "why": "The outgoing index trails the new reading by the width.",
        "wrong": [
          {
            "text": "    const old = i-k-1;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1,4,-2,4]."
          },
          {
            "text": "    const old = i-1;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [-1,3,-4,5]."
          },
          {
            "text": "    const old = i+k;",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [2,0,NaN,NaN]."
          }
        ]
      },
      {
        "correct": "    if (old>=0) sum -= xs[old];",
        "why": "Subtract the outgoing element as soon as its index becomes valid.",
        "wrong": [
          {
            "text": "    if (old>0) sum -= xs[old];",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1,4,1,3]."
          },
          {
            "text": "    if (old===0) sum -= xs[old];",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1,2,-2,3]."
          },
          {
            "text": "    if (old<0) sum -= xs[old];",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [NaN,NaN,NaN,NaN]."
          }
        ]
      },
      {
        "correct": "    if (i+1>=k) {",
        "why": "Emit starting at the first complete window and every tick thereafter.",
        "wrong": [
          {
            "text": "    if (i>=k) {",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [2,-1,1]."
          },
          {
            "text": "    if (i+1===k) {",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1]."
          },
          {
            "text": "    if (i<=k) {",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [2,1,2]."
          }
        ]
      },
      {
        "correct": "      out.push(sum);",
        "why": "The subtotal already represents the entire current window.",
        "wrong": [
          {
            "text": "      out.push(sum/k);",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [0.5,1,-0.5,0.5]."
          },
          {
            "text": "      out.push(Math.abs(sum));",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1,2,1,1]."
          },
          {
            "text": "      out.push(sum+xs[i]);",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [0,5,-5,6]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return out;",
        "why": "Keep every emitted total in arrival order.",
        "wrong": [
          {
            "text": "  return out.reverse();",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1,-1,2,1]."
          },
          {
            "text": "  return [sum];",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [1]."
          },
          {
            "text": "  return out.slice(1);",
            "why": "Expected [1,2,-1,1] for [[2,-1,3,-4,5],2]. This version returns [2,-1,1]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6
      ],
      [
        0,
        2,
        3,
        1,
        4,
        5,
        6
      ],
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6
      ],
      [
        0,
        1,
        4,
        2,
        3,
        5,
        6
      ],
      [
        0,
        2,
        1,
        4,
        3,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-rpn",
    "revision": 1,
    "title": "Stack Machine",
    "topics": [
      "Stacks",
      "Parsing"
    ],
    "problem": "Evaluate a valid nonempty postfix program containing signed integer literals and binary + or -. For operators pop right then left, compute the result and push it. All intermediate values are small integers.",
    "examples": [
      "solve([\"10\",\"3\",\"2\",\"-\",\"+\"]) → 11",
      "solve([\"-7\"]) → -7"
    ],
    "approach": "Postfix order puts the right operand on top. Subtraction makes operand order observable.",
    "complexity": "O(n) time and space for bounded tokens.",
    "lines": [
      "function solve(tokens: string[]): number {",
      "  const stack: number[] = [];",
      "  for (const token of tokens) {",
      {
        "correct": "    if (token !== \"+\" && token !== \"-\") {",
        "why": "Only the two exact operator tokens trigger arithmetic.",
        "wrong": [
          {
            "text": "    if (token !== \"+\") {",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          },
          {
            "text": "    if (![\"-\"].includes(token)) {",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          },
          {
            "text": "    if (token === \"+\" || token === \"-\") {",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns NaN."
          }
        ]
      },
      {
        "correct": "      stack.push(Number(token));",
        "why": "Convert the full token, including sign and all digits.",
        "wrong": [
          {
            "text": "      stack.push(Math.abs(+token));",
            "why": "Expected -7 for [\"-7\"]. This version returns 7."
          },
          {
            "text": "      stack.push(token.length);",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 2."
          },
          {
            "text": "      stack.push(Number(token[0]));",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 2."
          }
        ]
      },
      "      continue;",
      "    }",
      {
        "correct": "    const right = stack.pop()!;",
        "why": "The top value is the right operand.",
        "wrong": [
          {
            "text": "    const right = stack.shift()!;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns -5."
          },
          {
            "text": "    const right = 0;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          },
          {
            "text": "    const right = stack.length;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          }
        ]
      },
      {
        "correct": "    const left = stack.pop()!;",
        "why": "The next value down is the left operand.",
        "wrong": [
          {
            "text": "    const left = stack.shift()!;",
            "why": "Expected 2 for [\"8\",\"5\",\"1\",\"+\",\"-\"]. This version returns -4."
          },
          {
            "text": "    const left = 0;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          },
          {
            "text": "    const left = right;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          }
        ]
      },
      {
        "correct": "    const value = token === \"+\" ? left+right : left-right;",
        "why": "Select addition or ordered subtraction from the operator token.",
        "wrong": [
          {
            "text": "    const value = left+right;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 15."
          },
          {
            "text": "    const value = left-right;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 9."
          },
          {
            "text": "    const value = token === \"+\" ? left+right : right-left;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 9."
          }
        ]
      },
      {
        "correct": "    stack.push(value);",
        "why": "The computed value becomes the next operand.",
        "wrong": [
          {
            "text": "    stack.push(left);",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 10."
          },
          {
            "text": "    stack.push(right);",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 2."
          },
          {
            "text": "    stack.push(Math.abs(value));",
            "why": "Expected -7 for [\"2\",\"9\",\"-\"]. This version returns 7."
          }
        ]
      },
      "  }",
      {
        "correct": "  return stack[0];",
        "why": "A valid program ends with exactly one stack value.",
        "wrong": [
          {
            "text": "  return stack.length;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 1."
          },
          {
            "text": "  return Math.abs(stack[0]);",
            "why": "Expected -7 for [\"-7\"]. This version returns 7."
          },
          {
            "text": "  return stack[1] ?? 0;",
            "why": "Expected 11 for [\"10\",\"3\",\"2\",\"-\",\"+\"]. This version returns 0."
          }
        ]
      },
      "}"
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-leases",
    "revision": 1,
    "title": "Lease Decisions",
    "topics": [
      "Idempotency",
      "Time"
    ],
    "problem": "For a positive integer TTL and chronological [tick,key] events at nonnegative integer ticks, accept a key only when it has no active lease. Each admission starts a lease for TTL ticks, excluding its expiry tick. Denials never renew leases. Return the admission count and one boolean per event.",
    "examples": [
      "solve([2,[[0,0],[1,0],[2,0],[2,0]]]) → [2,[true,false,true,false]]",
      "solve([1,[]]) → [0,[]]"
    ],
    "approach": "Remember an absolute deadline per key. A lookup and comparison suffice, even at an exact expiry tick.",
    "complexity": "Expected O(n) time and O(n) space.",
    "lines": [
      "function solve([ttl,events]: [number,number[][]]): [number,boolean[]] {",
      {
        "correct": "  const expiry = new Map<number,number>();",
        "why": "Initially every key is eligible.",
        "wrong": [
          {
            "text": "  const expiry = new Map([[0,ttl]]);",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [1,[false,false,true,false]]."
          },
          {
            "text": "  const expiry = new Map([[1,ttl]]);",
            "why": "Expected [3,[true,true,false,true,false]] for [3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]. This version returns [2,[false,true,false,true,false]]."
          },
          {
            "text": "  const expiry = new Map([[0,Infinity]]);",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [0,[false,false,false,false]]."
          }
        ]
      },
      {
        "correct": "  let count = 0;",
        "why": "Count admissions from zero.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [3,[true,false,true,false]]."
          },
          {
            "text": "  let count = -1;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [1,[true,false,true,false]]."
          },
          {
            "text": "  let count = ttl;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [4,[true,false,true,false]]."
          }
        ]
      },
      "  const flags: boolean[] = [];",
      "  for (const [now,key] of events) {",
      {
        "correct": "    const end = expiry.get(key) ?? -1;",
        "why": "Only this key can suppress the current event.",
        "wrong": [
          {
            "text": "    const end = expiry.get(key) ?? ttl;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [1,[false,false,true,false]]."
          },
          {
            "text": "    const end = expiry.get(0) ?? -1;",
            "why": "Expected [3,[true,true,false,true,false]] for [3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]. This version returns [4,[true,true,false,true,true]]."
          },
          {
            "text": "    const end = expiry.get(now) ?? -1;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [4,[true,true,true,true]]."
          }
        ]
      },
      {
        "correct": "    const ok = now>=end;",
        "why": "At expiry the previous lease has ended.",
        "wrong": [
          {
            "text": "    const ok = now>end;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [1,[true,false,false,false]]."
          },
          {
            "text": "    const ok = now<=end;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [0,[false,false,false,false]]."
          },
          {
            "text": "    const ok = now===end;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [0,[false,false,false,false]]."
          }
        ]
      },
      "    flags.push(ok);",
      "    if (ok) {",
      {
        "correct": "      expiry.set(key, now+ttl);",
        "why": "Renew from the actual admission time.",
        "wrong": [
          {
            "text": "      expiry.set(key, ttl);",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [3,[true,false,true,true]]."
          },
          {
            "text": "      expiry.set(key, now);",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [4,[true,true,true,true]]."
          },
          {
            "text": "      expiry.set(key, now+ttl+1);",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [1,[true,false,false,false]]."
          }
        ]
      },
      {
        "correct": "      count += 1;",
        "why": "Each accepted event counts once.",
        "wrong": [
          {
            "text": "      count += ttl;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [4,[true,false,true,false]]."
          },
          {
            "text": "      count += key;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [0,[true,false,true,false]]."
          },
          {
            "text": "      count = 1;",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [1,[true,false,true,false]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [count,flags];",
        "why": "Retain a decision for each event, including denials.",
        "wrong": [
          {
            "text": "  return [events.length,flags];",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [4,[true,false,true,false]]."
          },
          {
            "text": "  return [count,flags.reverse()];",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [2,[false,true,false,true]]."
          },
          {
            "text": "  return [count,flags.filter(Boolean)];",
            "why": "Expected [2,[true,false,true,false]] for [2,[[0,0],[1,0],[2,0],[2,0]]]. This version returns [2,[true,true]]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6
      ],
      [
        1,
        0,
        2,
        3,
        5,
        4,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-top-k",
    "revision": 1,
    "title": "The Frequency Council",
    "topics": [
      "Maps",
      "Ranking"
    ],
    "problem": "Select the k most frequent integer IDs, best first. Break equal counts by smaller ID. Build a histogram, materialize its entries, sort by count then ID, trim to nonnegative k, then extract the IDs.",
    "examples": [
      "solve([[2,-1,3,-4,5],2]) → [-4,-1]",
      "solve([[2,-1,3,-4,5],0]) → []"
    ],
    "approach": "The secondary comparator makes ties deterministic across arrival orders. Sort distinct IDs after counting.",
    "complexity": "Expected O(n + u log u) time with comparison sorting and O(u) space for u distinct IDs.",
    "lines": [
      "function solve([xs,k]: [number[],number]): number[] {",
      {
        "correct": "  const counts = new Map<number,number>();",
        "why": "Initially no ID has appeared.",
        "wrong": [
          {
            "text": "  const counts = new Map([[0,1]]);",
            "why": "Expected [-4,-1,2,3,5] for [[2,-1,3,-4,5],5]. This version returns [-4,-1,0,2,3]."
          },
          {
            "text": "  const counts = new Map([[1,1]]);",
            "why": "Expected [-4,-1,2,3,5] for [[2,-1,3,-4,5],5]. This version returns [-4,-1,1,2,3]."
          },
          {
            "text": "  const counts = new Map([[3,4]]);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [3,-4]."
          }
        ]
      },
      {
        "correct": "  for (const x of xs) counts.set(x, (counts.get(x) ?? 0)+1);",
        "why": "Increment only this ID from a default of zero.",
        "wrong": [
          {
            "text": "  for (const x of xs) counts.set(x, 1);",
            "why": "Expected [0,-1] for [[0,-1,0],2]. This version returns [-1,0]."
          },
          {
            "text": "  for (const x of xs) counts.set(x, x);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [5,3]."
          },
          {
            "text": "  for (const x of xs) counts.set(x, counts.size);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [5,-4]."
          }
        ]
      },
      {
        "correct": "  const entries = [...counts];",
        "why": "Include every distinct ID before ranking.",
        "wrong": [
          {
            "text": "  const entries = [...counts].slice(1);",
            "why": "Expected [-4,-1,2,3,5] for [[2,-1,3,-4,5],5]. This version returns [-4,-1,3,5]."
          },
          {
            "text": "  const entries = [...counts].filter(([x])=>x>0);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [2,3]."
          },
          {
            "text": "  const entries = [...counts].filter(([,n])=>n>1);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns []."
          }
        ]
      },
      "  entries.sort(([a,n],[b,m])=>{",
      {
        "correct": "    const frequency = m-n;",
        "why": "Larger counts must sort first.",
        "wrong": [
          {
            "text": "    const frequency = n-m;",
            "why": "Expected [0,-1] for [[0,-1,0],2]. This version returns [-1,0]."
          },
          {
            "text": "    const frequency = a-b;",
            "why": "Expected [0,-1] for [[0,-1,0],2]. This version returns [-1,0]."
          },
          {
            "text": "    const frequency = 0;",
            "why": "Expected [0,-1] for [[0,-1,0],2]. This version returns [-1,0]."
          }
        ]
      },
      {
        "correct": "    return frequency || a-b;",
        "why": "Use ascending IDs only when counts tie.",
        "wrong": [
          {
            "text": "    return frequency || b-a;",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [5,3]."
          },
          {
            "text": "    return frequency;",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [2,-1]."
          },
          {
            "text": "    return a-b || frequency;",
            "why": "Expected [0,-1] for [[0,-1,0],2]. This version returns [-1,0]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const winners = entries.slice(0,k);",
        "why": "Select at most k leading entries.",
        "wrong": [
          {
            "text": "  const winners = entries.slice(k);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [2,3,5]."
          },
          {
            "text": "  const winners = entries.slice(0,k+1);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [-4,-1,2]."
          },
          {
            "text": "  const winners = entries.slice(-k);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [3,5]."
          }
        ]
      },
      {
        "correct": "  return winners.map(([id,count])=>id);",
        "why": "Return identifiers in their ranked order.",
        "wrong": [
          {
            "text": "  return winners.map(([id,count])=>count);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [1,1]."
          },
          {
            "text": "  return winners.map(([id,count])=>id+1);",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [-3,0]."
          },
          {
            "text": "  return winners.map(([id,count])=>Math.abs(id));",
            "why": "Expected [-4,-1] for [[2,-1,3,-4,5],2]. This version returns [4,1]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-prefix-hit",
    "revision": 1,
    "title": "Count Target Subarrays",
    "topics": [
      "Prefix sums",
      "Maps"
    ],
    "problem": "Count the nonempty contiguous runs of integers summing to target. Overlapping runs count separately. Use a frequency map of earlier prefix sums, including the empty prefix.",
    "examples": [
      "solve([[2,-1,3,-4,5],0]) → 1",
      "solve([[2,-1,3,-4,5],2]) → 2"
    ],
    "approach": "Two prefixes differing by target delimit one matching run. Looking up before inserting avoids counting an empty run when target is zero.",
    "complexity": "Expected O(n) time and O(n) space.",
    "lines": [
      "function solve([xs,target]: [number[],number]): number {",
      {
        "correct": "  const seen = new Map([[0,1]]);",
        "why": "The empty prefix occurs once and allows runs starting at zero.",
        "wrong": [
          {
            "text": "  const seen = new Map<number,number>();",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          },
          {
            "text": "  const seen = new Map([[target,1]]);",
            "why": "Expected 1 for [[3,1,2],2]. This version returns 2."
          },
          {
            "text": "  const seen = new Map([[0,2]]);",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 2."
          }
        ]
      },
      {
        "correct": "  let sum = 0;",
        "why": "No elements have entered the sum.",
        "wrong": [
          {
            "text": "  let sum = 1;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          },
          {
            "text": "  let sum = -1;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "  let sum = xs.length;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  let count = 0;",
        "why": "No nonempty matching runs exist initially.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 2."
          },
          {
            "text": "  let count = -1;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          },
          {
            "text": "  let count = target;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 4."
          }
        ]
      },
      "  for (const x of xs) {",
      {
        "correct": "    sum += x;",
        "why": "Keep the signed prefix total.",
        "wrong": [
          {
            "text": "    sum -= x;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "    sum = x;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          },
          {
            "text": "    sum += Math.abs(x);",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          }
        ]
      },
      {
        "correct": "    const needed = sum-target;",
        "why": "The current prefix minus the earlier prefix must equal target.",
        "wrong": [
          {
            "text": "    const needed = target-sum;",
            "why": "Expected 2 for [[2,-1,3,-4,5],-1]. This version returns 0."
          },
          {
            "text": "    const needed = target;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 6."
          },
          {
            "text": "    const needed = x-target;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 0."
          }
        ]
      },
      {
        "correct": "    count += seen.get(needed) ?? 0;",
        "why": "Every matching earlier position starts a separate run.",
        "wrong": [
          {
            "text": "    count += Number(seen.has(needed));",
            "why": "Expected 4 for [[0,-1,0],-1]. This version returns 2."
          },
          {
            "text": "    count += seen.get(needed) ?? 1;",
            "why": "Expected 1 for [[2,-1,3,-4,5],0]. This version returns 5."
          },
          {
            "text": "    count += seen.get(sum) ?? 0;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          }
        ]
      },
      {
        "correct": "    seen.set(sum, (seen.get(sum) ?? 0)+1);",
        "why": "Count the current prefix for future endpoints only.",
        "wrong": [
          {
            "text": "    seen.set(sum, 1);",
            "why": "Expected 4 for [[0,-1,0],-1]. This version returns 2."
          },
          {
            "text": "    seen.set(sum, count);",
            "why": "Expected 2 for [[2,-1,3,-4,5],-1]. This version returns 0."
          },
          {
            "text": "    seen.set(sum, seen.size);",
            "why": "Expected 2 for [[2,-1,3,-4,5],-1]. This version returns 3."
          }
        ]
      },
      "  }",
      "  return count;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ],
      [
        2,
        1,
        0,
        3,
        4,
        5,
        6
      ],
      [
        1,
        2,
        0,
        3,
        4,
        5,
        6
      ],
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-tree-height",
    "revision": 1,
    "title": "Deepest Branch",
    "topics": [
      "Trees",
      "Recursion"
    ],
    "problem": "A tree is null or a pair of child trees. Return height and leaf count, both zero for null. A node with two null children has height one and counts as one leaf. Depth is at most 30.",
    "examples": [
      "solve([[null,null],[null,null]]) → [2,2]",
      "solve(null) → [0,0]"
    ],
    "approach": "An internal node extends the taller path by one. Its leaf count combines child counts, with one special case for a node lacking both children.",
    "complexity": "O(n) time and O(height) stack space.",
    "lines": [
      "type Tree = null | [Tree, Tree];",
      "function solve(tree: Tree): [number,number] {",
      {
        "correct": "  if (!tree) return [0,0];",
        "why": "An absent tree has no levels or leaves.",
        "wrong": [
          {
            "text": "  if (!tree) return [1,0];",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [3,2]."
          },
          {
            "text": "  if (!tree) return [0,1];",
            "why": "Expected [0,0] for null. This version returns [0,1]."
          },
          {
            "text": "  if (!tree) return [-1,0];",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [1,2]."
          }
        ]
      },
      {
        "correct": "  const [l,r] = tree;",
        "why": "Retain both distinct branches.",
        "wrong": [
          {
            "text": "  const [l,r] = [tree[0],tree[0]];",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [2,2]."
          },
          {
            "text": "  const [l,r] = [tree[1],tree[1]];",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [1,1]."
          },
          {
            "text": "  const [l,r] = [null,tree[1]];",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,1]."
          }
        ]
      },
      {
        "correct": "  const left = solve(l);",
        "why": "Evaluate the entire left subtree.",
        "wrong": [
          {
            "text": "  const left = solve(r);",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [1,0]."
          },
          {
            "text": "  const left = solve(null);",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,1]."
          },
          {
            "text": "  const left = l ? solve(l[0]) : solve(null);",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,1]."
          }
        ]
      },
      {
        "correct": "  const right = solve(r);",
        "why": "Evaluate the entire right subtree.",
        "wrong": [
          {
            "text": "  const right = solve(null);",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,1]."
          },
          {
            "text": "  const right = r ? solve(r[1]) : solve(null);",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,1]."
          },
          {
            "text": "  const right = l ? solve(null) : solve(r);",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,1]."
          }
        ]
      },
      {
        "correct": "  const height = 1+Math.max(left[0],right[0]);",
        "why": "Include the current level above the taller branch.",
        "wrong": [
          {
            "text": "  const height = 1+Math.min(left[0],right[0]);",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [1,1]."
          },
          {
            "text": "  const height = left[0]+right[0]+1;",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [3,2]."
          },
          {
            "text": "  const height = Math.max(left[0],right[0]);",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [0,2]."
          }
        ]
      },
      {
        "correct": "  const leaves = !l && !r ? 1 : left[1]+right[1];",
        "why": "A node with two absent children contributes one leaf, otherwise combine child totals.",
        "wrong": [
          {
            "text": "  const leaves = left[1]+right[1];",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,0]."
          },
          {
            "text": "  const leaves = 1+left[1]+right[1];",
            "why": "Expected [2,2] for [[null,null],[null,null]]. This version returns [2,3]."
          },
          {
            "text": "  const leaves = !l || !r ? 1 : left[1]+right[1];",
            "why": "Expected [3,2] for [[[null,null],[null,null]],null]. This version returns [3,1]."
          }
        ]
      },
      {
        "correct": "  return [height,leaves];",
        "why": "Height precedes leaf count in the result.",
        "wrong": [
          {
            "text": "  return [leaves,height];",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [1,2]."
          },
          {
            "text": "  return [height,height];",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [2,2]."
          },
          {
            "text": "  return [leaves,leaves];",
            "why": "Expected [2,1] for [[null,null],null]. This version returns [1,1]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6
      ],
      [
        0,
        1,
        3,
        2,
        5,
        4,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-deferred",
    "revision": 1,
    "title": "Ordered Fan-in",
    "topics": [
      "Promises",
      "Errors"
    ],
    "problem": "Each job is an integer. A negative job rejects and a nonnegative job doubles. Start one promise per job, wait for every outcome in input order, encode failures as null, count successes including zero and return [count,values].",
    "examples": [
      "await solve([2,-1,3,-4,5]) → [3,[4,null,6,null,10]]",
      "await solve([]) → [0,[]]"
    ],
    "approach": "An independent rejection must leave its position in the result. The settled-result tag narrows the fulfilled branch before its value is read.",
    "complexity": "O(n) work and O(n) space for n jobs.",
    "lines": [
      "async function solve(jobs: number[]): Promise<[number,(number|null)[]]> {",
      "  const pending = jobs.map(async n=>{",
      {
        "correct": "    if (n<0) throw new Error(\"failed\");",
        "why": "Only negatives reject.",
        "wrong": [
          {
            "text": "    if (n<=0) throw new Error(\"failed\");",
            "why": "Expected [1,[0]] for [0]. This version returns [0,[null]]."
          },
          {
            "text": "    if (n>0) throw new Error(\"failed\");",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [2,[null,-2,null,-8,null]]."
          },
          {
            "text": "    if (n===-1) throw new Error(\"failed\");",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [4,[4,null,6,-8,10]]."
          }
        ]
      },
      {
        "correct": "    return 2*n;",
        "why": "A successful job doubles its input.",
        "wrong": [
          {
            "text": "    return n+n+1;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[5,null,7,null,11]]."
          },
          {
            "text": "    return n*n;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[4,null,9,null,25]]."
          },
          {
            "text": "    return n;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[2,null,3,null,5]]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const outcomes = await Promise.allSettled(pending);",
        "why": "Wait for each original task in input order and keep rejections visible.",
        "wrong": [
          {
            "text": "  const outcomes = await Promise.allSettled(pending.reverse());",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[10,null,6,null,4]]."
          },
          {
            "text": "  const outcomes = await Promise.allSettled([...pending,...pending]);",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [6,[4,null,6,null,10,4,null,6,null,10]]."
          },
          {
            "text": "  const outcomes = await Promise.allSettled(pending.map(p=>p.catch(()=>0)));",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [5,[4,0,6,0,10]]."
          }
        ]
      },
      "  const values = outcomes.map(out=>{",
      {
        "correct": "    if (out.status === \"rejected\") return null;",
        "why": "Handle rejection before reading a fulfilled value.",
        "wrong": [
          {
            "text": "    if (out.status === \"fulfilled\") return null;",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "    if (\"value\" in out) return null;",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "    if (out.status === \"rejected\" || out.value===0) return null;",
            "why": "Expected [1,[0]] for [0]. This version returns [0,[null]]."
          }
        ]
      },
      {
        "correct": "    return out.value;",
        "why": "Zero remains a successful result.",
        "wrong": [
          {
            "text": "    return out.value || null;",
            "why": "Expected [1,[0]] for [0]. This version returns [0,[null]]."
          },
          {
            "text": "    return out.value+1;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[5,null,7,null,11]]."
          },
          {
            "text": "    return 0;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[0,null,0,null,0]]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const count = values.filter(n=>n!==null).length;",
        "why": "Only the null sentinel denotes failure.",
        "wrong": [
          {
            "text": "  const count = values.filter(Boolean).length;",
            "why": "Expected [1,[0]] for [0]. This version returns [0,[0]]."
          },
          {
            "text": "  const count = values.length;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [5,[4,null,6,null,10]]."
          },
          {
            "text": "  const count = values.filter(n=>n===null).length;",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [2,[4,null,6,null,10]]."
          }
        ]
      },
      {
        "correct": "  return [count,values];",
        "why": "Preserve order and all positions.",
        "wrong": [
          {
            "text": "  return [count,values.map(n=>n ?? 0)];",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[4,0,6,0,10]]."
          },
          {
            "text": "  return [count,values.filter(Boolean)];",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[4,6,10]]."
          },
          {
            "text": "  return [count,values.slice(1)];",
            "why": "Expected [3,[4,null,6,null,10]] for [2,-1,3,-4,5]. This version returns [3,[null,6,null,10]]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-edit-distance",
    "revision": 1,
    "title": "Rune Repairs",
    "topics": [
      "Dynamic programming",
      "Strings"
    ],
    "problem": "Compute Levenshtein distance between two lowercase ASCII strings using two rows. Initialize empty-prefix costs, then for each source letter start the next row, compute substitution, deletion and insertion costs in any order, take the minimum and read the final full-prefix cell.",
    "examples": [
      "solve([\"kitten\",\"sitting\"]) → 3",
      "solve([\"\",\"abc\"]) → 3"
    ],
    "approach": "The final action is a substitution or match, deletion, or insertion. Those actions refer to the diagonal, upper and left neighbors respectively.",
    "complexity": "O(mn+m+n) time and O(n) space for source length m and target length n.",
    "lines": [
      "function solve([a,b]: string[]): number {",
      {
        "correct": "  let prev = Array.from({length:b.length+1},(_,j)=>j);",
        "why": "An empty source needs one insertion per target character.",
        "wrong": [
          {
            "text": "  let prev = Array.from({length:b.length+1},(_,j)=>0);",
            "why": "Expected 3 for [\"\",\"abc\"]. This version returns 0."
          },
          {
            "text": "  let prev = Array.from({length:b.length+1},(_,j)=>j+1);",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 4."
          },
          {
            "text": "  let prev = Array.from({length:b.length+1},(_,j)=>b.length-j);",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 4."
          }
        ]
      },
      "  for (let i=1; i<=a.length; i++) {",
      {
        "correct": "    const row = [i];",
        "why": "An empty target needs one deletion per source character.",
        "wrong": [
          {
            "text": "    const row = [0];",
            "why": "Expected 2 for [\"ab\",\"\"]. This version returns 0."
          },
          {
            "text": "    const row = [i-1];",
            "why": "Expected 2 for [\"ab\",\"\"]. This version returns 1."
          },
          {
            "text": "    const row = [a.length];",
            "why": "Expected 1 for [\"ab\",\"b\"]. This version returns 2."
          }
        ]
      },
      "    for (let j=1; j<=b.length; j++) {",
      {
        "correct": "      const sub = prev[j-1]+Number(a[i-1]!==b[j-1]);",
        "why": "The diagonal consumes both characters and charges only a mismatch.",
        "wrong": [
          {
            "text": "      const sub = prev[j]+Number(a[i-1]!==b[j-1]);",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 9."
          },
          {
            "text": "      const sub = prev[j-1]+1;",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 7."
          },
          {
            "text": "      const sub = prev[j-1];",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 1."
          }
        ]
      },
      {
        "correct": "      const del = prev[j]+1;",
        "why": "Deleting consumes one source character from the previous row.",
        "wrong": [
          {
            "text": "      const del = prev[j];",
            "why": "Expected 1 for [\"abc\",\"ac\"]. This version returns 0."
          },
          {
            "text": "      const del = prev[j]+2;",
            "why": "Expected 1 for [\"abc\",\"ac\"]. This version returns 2."
          },
          {
            "text": "      const del = prev[j-1]+1;",
            "why": "Expected 1 for [\"abc\",\"ac\"]. This version returns 2."
          }
        ]
      },
      {
        "correct": "      const ins = row[j-1]+1;",
        "why": "Inserting consumes one target character from the current row.",
        "wrong": [
          {
            "text": "      const ins = row[j-1];",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 2."
          },
          {
            "text": "      const ins = row[j-1]+2;",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 4."
          },
          {
            "text": "      const ins = prev[j]+1;",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 6."
          }
        ]
      },
      {
        "correct": "      row.push(Math.min(sub,del,ins));",
        "why": "Choose the least expensive final action.",
        "wrong": [
          {
            "text": "      row.push(Math.max(sub,del,ins));",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 13."
          },
          {
            "text": "      row.push(Math.min(del,ins));",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 13."
          },
          {
            "text": "      row.push(sub);",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 6."
          }
        ]
      },
      "    }",
      "    prev = row;",
      "  }",
      {
        "correct": "  return prev[b.length];",
        "why": "The final cell covers both complete strings.",
        "wrong": [
          {
            "text": "  return prev[0];",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 6."
          },
          {
            "text": "  return prev[b.length-1] ?? 0;",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 2."
          },
          {
            "text": "  return Math.min(...prev);",
            "why": "Expected 3 for [\"kitten\",\"sitting\"]. This version returns 2."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6
      ],
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6
      ],
      [
        0,
        1,
        3,
        4,
        2,
        5,
        6
      ],
      [
        0,
        1,
        4,
        2,
        3,
        5,
        6
      ],
      [
        0,
        1,
        4,
        3,
        2,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-token-bucket",
    "revision": 1,
    "title": "Refill the Reservoir",
    "topics": [
      "Rate limiting",
      "Time"
    ],
    "problem": "A bucket starts full, gains one token per tick up to its positive integer capacity, and spends one token per admission. Process requests in chronological order at nonnegative integer ticks, including ties. Admit exactly when a token is available. Return one boolean per request.",
    "examples": [
      "solve([2,[0,0,0,1,1]]) → [true,true,false,true,false]",
      "solve([1,[]]) → []"
    ],
    "approach": "Refilling from elapsed time avoids manufacturing tokens on simultaneous requests. Clamp before charging so idle time cannot accumulate unlimited credit.",
    "complexity": "O(n) time and O(1) auxiliary space excluding decisions.",
    "lines": [
      "function solve([capacity,ticks]: [number,number[]]): boolean[] {",
      {
        "correct": "  let tokens = capacity;",
        "why": "Initial credit equals the full capacity.",
        "wrong": [
          {
            "text": "  let tokens = 0;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [false,false,false,true,false]."
          },
          {
            "text": "  let tokens = 1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,true,false]."
          },
          {
            "text": "  let tokens = capacity-1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,true,false]."
          }
        ]
      },
      {
        "correct": "  let prior = 0;",
        "why": "Time starts at tick zero.",
        "wrong": [
          {
            "text": "  let prior = 1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,true,false]."
          },
          {
            "text": "  let prior = capacity;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [false,false,false,true,false]."
          },
          {
            "text": "  let prior = ticks.length;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [false,false,false,false,false]."
          }
        ]
      },
      "  const out: boolean[] = [];",
      "  for (const now of ticks) {",
      {
        "correct": "    const elapsed = now-prior;",
        "why": "Only time since the previous observation can refill tokens.",
        "wrong": [
          {
            "text": "    const elapsed = now;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,true,false,true,true]."
          },
          {
            "text": "    const elapsed = prior-now;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,true,false,false,false]."
          },
          {
            "text": "    const elapsed = 1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,true,true,true,true]."
          }
        ]
      },
      {
        "correct": "    tokens = Math.min(capacity,tokens+elapsed);",
        "why": "Discard stored excess before admitting this request.",
        "wrong": [
          {
            "text": "    tokens = tokens+elapsed;",
            "why": "Expected [true,false,false,true] for [1,[9,9,9,10]]. This version returns [true,true,true,true]."
          },
          {
            "text": "    tokens = Math.max(capacity,tokens+elapsed);",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,true,true,true,true]."
          },
          {
            "text": "    tokens = Math.min(capacity,elapsed);",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [false,false,false,true,false]."
          }
        ]
      },
      {
        "correct": "    const ok = tokens>=1;",
        "why": "One available token suffices.",
        "wrong": [
          {
            "text": "    const ok = tokens>1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,true,false]."
          },
          {
            "text": "    const ok = tokens===1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [false,false,false,false,false]."
          },
          {
            "text": "    const ok = tokens>=0;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,true,true,true,false]."
          }
        ]
      },
      "    out.push(ok);",
      {
        "correct": "    if (ok) tokens -= 1;",
        "why": "An admission costs exactly one token.",
        "wrong": [
          {
            "text": "    if (ok) tokens += 1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,true,true,true,true]."
          },
          {
            "text": "    if (ok) tokens = 0;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,true,false]."
          },
          {
            "text": "    if (ok) tokens -= 2;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,true,false]."
          }
        ]
      },
      {
        "correct": "    prior = now;",
        "why": "Advance the baseline to the observed timestamp.",
        "wrong": [
          {
            "text": "    prior = elapsed;",
            "why": "Expected [true,false,false,true] for [1,[9,9,9,10]]. This version returns [true,false,true,true]."
          },
          {
            "text": "    prior = now+1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,false,false]."
          },
          {
            "text": "    prior = prior+1;",
            "why": "Expected [true,true,false,true,false] for [2,[0,0,0,1,1]]. This version returns [true,false,false,false,false]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ],
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5
      ],
      [
        1,
        0,
        2,
        3,
        4,
        6,
        5
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-min-hops",
    "revision": 1,
    "title": "Toll Path",
    "topics": [
      "Graphs",
      "Shortest paths"
    ],
    "problem": "Given n>0 vertices numbered from 0 and directed edges [from,to,cost] with from < to and integer costs, find the minimum cost from 0 to n-1 or null if unreachable. Visit vertices in numeric order and relax outgoing edges when visiting their origin.",
    "examples": [
      "solve([3,[[0,1,2],[1,2,-5],[0,2,1]]]) → -3",
      "solve([2,[]]) → null"
    ],
    "approach": "All incoming edges originate earlier in this DAG, so a single pass finalizes each reachable distance even with negative tolls.",
    "complexity": "O(VE + V) time scanning all edges per vertex, O(V) space.",
    "lines": [
      "function solve([n,edges]: [number,number[][]]): number|null {",
      {
        "correct": "  const cost = Array<number>(n).fill(Infinity);",
        "why": "Infinity distinguishes unreachable vertices from every finite cost.",
        "wrong": [
          {
            "text": "  const cost = Array<number>(n).fill(0);",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -5."
          },
          {
            "text": "  const cost = Array<number>(n).fill(-1);",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -6."
          },
          {
            "text": "  const cost = Array<number>(n).fill(n);",
            "why": "Expected null for [2,[]]. This version returns 2."
          }
        ]
      },
      {
        "correct": "  cost[0] = 0;",
        "why": "An empty path to the source costs zero.",
        "wrong": [
          {
            "text": "  cost[0] = 1;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -2."
          },
          {
            "text": "  cost[0] = Infinity;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns null."
          },
          {
            "text": "  cost[0] = n;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns 0."
          }
        ]
      },
      "  for (let v=0; v<n; v++) {",
      "    for (const [from,to,w] of edges) {",
      {
        "correct": "      if (from !== v) continue;",
        "why": "Relax only edges leaving the current vertex.",
        "wrong": [
          {
            "text": "      if (to !== v) continue;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns null."
          },
          {
            "text": "      if (from === v) continue;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -10."
          },
          {
            "text": "      if (from > v) continue;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -8."
          }
        ]
      },
      {
        "correct": "      const candidate = cost[v]+w;",
        "why": "Extend the current best path by the actual toll.",
        "wrong": [
          {
            "text": "      const candidate = cost[v]-w;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -1."
          },
          {
            "text": "      const candidate = w;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -5."
          },
          {
            "text": "      const candidate = cost[v]+1;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns 1."
          }
        ]
      },
      {
        "correct": "      cost[to] = Math.min(cost[to],candidate);",
        "why": "Preserve a cheaper path discovered earlier.",
        "wrong": [
          {
            "text": "      cost[to] = candidate;",
            "why": "Expected 1 for [3,[[0,2,1],[0,1,4],[1,2,7]]]. This version returns 11."
          },
          {
            "text": "      cost[to] = Math.max(cost[to],candidate);",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns null."
          },
          {
            "text": "      cost[to] = Math.min(cost[v],candidate);",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns -5."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  const end = cost[n-1];",
        "why": "The destination is the final vertex index.",
        "wrong": [
          {
            "text": "  const end = cost[0];",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns 0."
          },
          {
            "text": "  const end = cost[n];",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns null."
          },
          {
            "text": "  const end = Math.min(...cost);",
            "why": "Expected null for [2,[]]. This version returns 0."
          }
        ]
      },
      {
        "correct": "  return Number.isFinite(end) ? end : null;",
        "why": "Only unreachable paths lack a finite cost.",
        "wrong": [
          {
            "text": "  return end || null;",
            "why": "Expected null for [2,[]]. This version returns Infinity."
          },
          {
            "text": "  return end < 0 ? null : end;",
            "why": "Expected -3 for [3,[[0,1,2],[1,2,-5],[0,2,1]]]. This version returns null."
          },
          {
            "text": "  return end;",
            "why": "Expected null for [2,[]]. This version returns Infinity."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-nested-fallback",
    "revision": 1,
    "title": "Route Override",
    "topics": [
      "Generics",
      "Type guards"
    ],
    "problem": "Resolve an optional override using a generic helper that returns the fallback only for null or undefined. Then look up the numeric route quota by exact key and apply the helper first to the default quota with fallback five, then to the override. Zero is valid.",
    "examples": [
      "solve({\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}) → 0",
      "solve({\"key\":\"x\",\"quotas\":{}}) → 5"
    ],
    "approach": "The same generic helper preserves its caller’s value type. Presence and truthiness diverge for a zero limit.",
    "complexity": "Expected O(1) lookup time and O(1) extra space for bounded keys.",
    "lines": [
      {
        "correct": "function choose<T>(x: T|null|undefined, fallback: T): T {",
        "why": "Both successful branches produce the caller’s generic type.",
        "wrong": [
          {
            "text": "function choose<T>(x: T|null|undefined, fallback: T): string {",
            "why": "TypeScript rejects this line with TS2322. Type 'T' is not assignable to type 'string'."
          },
          {
            "text": "function choose<T>(x: T|null|undefined, fallback: T): never {",
            "why": "TypeScript rejects this line with TS2322. Type 'T' is not assignable to type 'never'."
          },
          {
            "text": "function choose<T>(x: T|null|undefined, fallback: T): undefined {",
            "why": "TypeScript rejects this line with TS2322. Type 'T' is not assignable to type 'undefined'."
          }
        ]
      },
      {
        "correct": "  if (x===null || x===undefined) return fallback;",
        "why": "Narrow away null and undefined while preserving falsy values.",
        "wrong": [
          {
            "text": "  if (!x) return fallback;",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          },
          {
            "text": "  if (x===null) return fallback;",
            "why": "TypeScript rejects this line with TS2322. Type '(T & {}) | undefined' is not assignable to type 'T'.   'T' could be instantiated with an arbitrary type which could be unrelated to '(T & {}) | undefined'."
          },
          {
            "text": "  if (x===undefined) return fallback;",
            "why": "TypeScript rejects this line with TS2322. Type '(T & {}) | null' is not assignable to type 'T'.   'T' could be instantiated with an arbitrary type which could be unrelated to '(T & {}) | null'."
          }
        ]
      },
      {
        "correct": "  return x;",
        "why": "The remaining value already has type T.",
        "wrong": [
          {
            "text": "  return fallback;",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 5."
          },
          {
            "text": "  return null;",
            "why": "TypeScript rejects this line with TS2322. Type 'null' is not assignable to type 'T'.   'T' could be instantiated with an arbitrary type which could be unrelated to 'null'."
          },
          {
            "text": "  return undefined;",
            "why": "TypeScript rejects this line with TS2322. Type 'undefined' is not assignable to type 'T'.   'T' could be instantiated with an arbitrary type which could be unrelated to 'undefined'."
          }
        ]
      },
      "}",
      "type Input = {key:string, quotas:Record<string,number|null>, base?:number|null};",
      "function solve(input: Input): number {",
      {
        "correct": "  const key = input.key;",
        "why": "Look up the exact key, including spaces and case.",
        "wrong": [
          {
            "text": "  const key = input.key.toLowerCase();",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          },
          {
            "text": "  const key = input.key.trim();",
            "why": "Expected 9 for {\"key\":\" a \",\"quotas\":{\" a \":9},\"base\":2}. This version returns 2."
          },
          {
            "text": "  const key = \"base\";",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          }
        ]
      },
      {
        "correct": "  const raw = Object.hasOwn(input.quotas,key) ? input.quotas[key] : null;",
        "why": "An absent own key means missing, while a stored zero still overrides.",
        "wrong": [
          {
            "text": "  const raw = input.quotas[key] || null;",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          },
          {
            "text": "  const raw = input.quotas[key] ?? 0;",
            "why": "Expected 5 for {\"key\":\"x\",\"quotas\":{}}. This version returns 0."
          },
          {
            "text": "  const raw = input.base;",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          }
        ]
      },
      {
        "correct": "  const base = choose(input.base,5);",
        "why": "Only missing base quotas choose five.",
        "wrong": [
          {
            "text": "  const base = choose(input.base,0);",
            "why": "Expected 5 for {\"key\":\"x\",\"quotas\":{}}. This version returns 0."
          },
          {
            "text": "  const base = input.base || 5;",
            "why": "Expected 0 for {\"key\":\"x\",\"quotas\":{\"x\":null},\"base\":0}. This version returns 5."
          },
          {
            "text": "  const base = 5;",
            "why": "Expected 0 for {\"key\":\"x\",\"quotas\":{\"x\":null},\"base\":0}. This version returns 5."
          }
        ]
      },
      {
        "correct": "  return choose(raw,base);",
        "why": "Apply the route override after resolving the base.",
        "wrong": [
          {
            "text": "  return raw || base;",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          },
          {
            "text": "  return choose(base,5);",
            "why": "Expected 0 for {\"key\":\"A\",\"quotas\":{\"A\":0},\"base\":7}. This version returns 7."
          },
          {
            "text": "  return choose(raw,5);",
            "why": "Expected 0 for {\"key\":\"x\",\"quotas\":{\"x\":null},\"base\":0}. This version returns 5."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        5,
        3,
        4,
        6
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-quota-prefix",
    "revision": 1,
    "title": "Prefix Quorum",
    "topics": [
      "Sets",
      "Streaming"
    ],
    "problem": "Return the shortest prefix length containing k distinct integers or -1. The integer k is nonnegative. A zero quorum needs no items.",
    "examples": [
      "solve([[2,-1,3,-4,5],2]) → 2",
      "solve([[2,-1,3,-4,5],0]) → 0"
    ],
    "approach": "Distinct counts never decrease, so the first qualifying prefix is shortest.",
    "complexity": "Expected O(n) time and O(min(n,k)) space.",
    "lines": [
      "function solve([xs,k]: [number[],number]): number {",
      {
        "correct": "  if (k===0) return 0;",
        "why": "The empty prefix satisfies a zero target.",
        "wrong": [
          {
            "text": "  if (k<=1) return 0;",
            "why": "Expected 1 for [[2,-1,3,-4,5],1]. This version returns 0."
          },
          {
            "text": "  if (xs.length===0) return 0;",
            "why": "Expected 0 for [[2,-1,3,-4,5],0]. This version returns 1."
          },
          {
            "text": "  if (k<0) return 0;",
            "why": "Expected 0 for [[2,-1,3,-4,5],0]. This version returns 1."
          }
        ]
      },
      {
        "correct": "  const seen = new Set<number>();",
        "why": "No values have been observed at the start.",
        "wrong": [
          {
            "text": "  const seen = new Set(xs);",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "  const seen = new Set([0]);",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "  const seen = new Set(xs.slice(0,2));",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          }
        ]
      },
      "  for (const [i,x] of xs.entries()) {",
      {
        "correct": "    seen.add(x);",
        "why": "Track each actual value, including negatives and repeated occurrences.",
        "wrong": [
          {
            "text": "    seen.add(i);",
            "why": "Expected -1 for [[2,2,2],2]. This version returns 2."
          },
          {
            "text": "    seen.add(Math.abs(x));",
            "why": "Expected 2 for [[9,-9,5,2],2]. This version returns 3."
          },
          {
            "text": "    seen.add(Number(x>0));",
            "why": "Expected 3 for [[2,-1,3,-4,5],3]. This version returns -1."
          }
        ]
      },
      {
        "correct": "    const size = seen.size;",
        "why": "Set size counts unique observations only.",
        "wrong": [
          {
            "text": "    const size = i+1;",
            "why": "Expected -1 for [[2,2,2],2]. This version returns 2."
          },
          {
            "text": "    const size = xs.length;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "    const size = Number(seen.size>0);",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns -1."
          }
        ]
      },
      {
        "correct": "    if (size>=k) {",
        "why": "Reach or exceed the requested number of distinct values.",
        "wrong": [
          {
            "text": "    if (size>k) {",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 3."
          },
          {
            "text": "    if (size<=k) {",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "    if (size===1) {",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          }
        ]
      },
      {
        "correct": "      return i+1;",
        "why": "Convert the last included zero-based position to a length.",
        "wrong": [
          {
            "text": "      return i;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 1."
          },
          {
            "text": "      return size;",
            "why": "Expected 3 for [[5,5,1,5],2]. This version returns 2."
          },
          {
            "text": "      return xs.length;",
            "why": "Expected 2 for [[2,-1,3,-4,5],2]. This version returns 5."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return -1;",
        "why": "A fully scanned insufficient sequence has no solution.",
        "wrong": [
          {
            "text": "  return 0;",
            "why": "Expected -1 for [[2,-1,3,-4,5],8]. This version returns 0."
          },
          {
            "text": "  return seen.size;",
            "why": "Expected -1 for [[2,-1,3,-4,5],8]. This version returns 5."
          },
          {
            "text": "  return xs.length;",
            "why": "Expected -1 for [[2,-1,3,-4,5],8]. This version returns 5."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6
      ]
    ],
    "difficulty": "hard"
  },
  {
    "id": "ts-settled-manifest",
    "revision": 1,
    "title": "The Broken Courier Fleet",
    "topics": [
      "Promises",
      "Narrowing",
      "Partial failure"
    ],
    "problem": "Deliver numbered parcels concurrently. A negative weight rejects with its positive magnitude. Other weights resolve to double their value. Return [delivered weight, rejected weight, failed indices] in request order, even with mixed outcomes. Build the jobs before awaiting, then process each result by status. Use signed integer inputs small enough for exact sums.",
    "examples": [
      "await solve([2,-3,0,-1]) → [4,4,[1,3]]",
      "await solve([]) → [0,0,[]]"
    ],
    "approach": "Each settled result has a literal status that narrows its payload. The aggregate preserves input order regardless of completion order, so the loop index identifies the original parcel.",
    "complexity": "O(n) work and space for n requests, including the jobs and their settled records.",
    "lines": [
      "async function solve(weights: number[]): Promise<[number, number, number[]]> {",
      "  const jobs = weights.map(async w => {",
      {
        "correct": "    if (w < 0) {",
        "why": "Zero still counts as a delivery.",
        "wrong": [
          {
            "text": "    if (w <= 0) {",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,4,[1,2,3]]."
          },
          {
            "text": "    if (w > 0) {",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [-8,-2,[0]]."
          },
          {
            "text": "    if (w < -1) {",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [2,3,[1]]."
          }
        ]
      },
      {
        "correct": "      throw -w;",
        "why": "Throwing inside an async function rejects its promise with the original magnitude.",
        "wrong": [
          {
            "text": "      throw w;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,-4,[1,3]]."
          },
          {
            "text": "      throw 1;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,2,[1,3]]."
          },
          {
            "text": "      throw -w * 2;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,8,[1,3]]."
          }
        ]
      },
      "    }",
      {
        "correct": "    return w * 2;",
        "why": "Successful couriers deliver twice the original weight.",
        "wrong": [
          {
            "text": "    return w;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [2,4,[1,3]]."
          },
          {
            "text": "    return w + 2;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [6,4,[1,3]]."
          },
          {
            "text": "    return Math.max(w, 2);",
            "why": "Expected [18,8,[0,1]] for [-3,-5,1,8]. This version returns [10,8,[0,1]]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const results = await Promise.allSettled(jobs);",
        "why": "Preserve every outcome and its original index, including rejections.",
        "wrong": [
          {
            "text": "  const results = await Promise.allSettled(jobs.concat(jobs));",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [8,8,[1,3,5,7]]."
          },
          {
            "text": "  const results = await Promise.allSettled(jobs.slice().reverse());",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,4,[0,2]]."
          },
          {
            "text": "  const results = await Promise.allSettled([...jobs, jobs[0]]);",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [8,4,[1,3]]."
          }
        ]
      },
      "  let delivered = 0, rejected = 0;",
      "  const failed: number[] = [];",
      "  for (const [i, result] of results.entries()) {",
      {
        "correct": "    if (result.status === \"fulfilled\") {",
        "why": "Narrow the exact object you are about to read.",
        "wrong": [
          {
            "text": "    if (result.status === \"rejected\") {",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "    if (result.status === results[i].status) {",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseSettledResult<number>'.   Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "    if (result.status === results[0].status) {",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseSettledResult<number>'.   Property 'value' does not exist on type 'PromiseRejectedResult'."
          }
        ]
      },
      {
        "correct": "      delivered += result.value;",
        "why": "Add every fulfilled payload once.",
        "wrong": [
          {
            "text": "      delivered = result.value;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [0,4,[1,3]]."
          },
          {
            "text": "      delivered += weights[i];",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [2,4,[1,3]]."
          },
          {
            "text": "      delivered += result.value + 1;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [6,4,[1,3]]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      const weight: number = result.reason;",
        "why": "Only this local producer is known to reject with a number.",
        "wrong": [
          {
            "text": "      const weight: number = Math.abs(result.reason) + 1;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,6,[1,3]]."
          },
          {
            "text": "      const weight: number = result.value;",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "      const weight: number = weights[i];",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,-4,[1,3]]."
          }
        ]
      },
      {
        "correct": "      rejected += weight;",
        "why": "Rejections contribute their original magnitude even when consecutive parcels fail.",
        "wrong": [
          {
            "text": "      rejected = weight;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,1,[1,3]]."
          },
          {
            "text": "      rejected += 1;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,2,[1,3]]."
          },
          {
            "text": "      rejected += weight * 2;",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,8,[1,3]]."
          }
        ]
      },
      {
        "correct": "      failed.push(i);",
        "why": "Append the zero-based request index in traversal order.",
        "wrong": [
          {
            "text": "      failed.unshift(i);",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,4,[3,1]]."
          },
          {
            "text": "      failed.push(i + 1);",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,4,[2,4]]."
          },
          {
            "text": "      failed.push(weight);",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,4,[3,1]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [delivered, rejected, failed];",
        "why": "Keep the two totals separate and preserve the complete list of failures.",
        "wrong": [
          {
            "text": "  return [rejected, delivered, failed];",
            "why": "Expected [0,1,[0]] for [-1]. This version returns [1,0,[0]]."
          },
          {
            "text": "  return [delivered, rejected, failed.slice(1)];",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [4,4,[3]]."
          },
          {
            "text": "  return [delivered + rejected, rejected, failed];",
            "why": "Expected [4,4,[1,3]] for [2,-3,0,-1]. This version returns [8,4,[1,3]]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        8,
        7,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        8,
        6,
        7,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-arrival-budget",
    "revision": 1,
    "title": "The Bell Tower Watermark",
    "topics": [
      "Streaming",
      "Event time",
      "Boundaries"
    ],
    "problem": "Events arrive as [timestamp, signed value] in arbitrary order. Timestamps are nonnegative integer ticks. Track the largest timestamp seen, then subtract the allowed lag to form a watermark. Accept events exactly on or above it. Return [accepted total, rejected indices, final watermark], using null for an empty stream. Update the maximum before checking each event. Record rejection before skipping the addition. All arithmetic fits safe integers.",
    "examples": [
      "solve([2,[[7,3],[5,-1],[4,9],[6,2]]]) → [4,[2],5]",
      "solve([1,[]]) → [0,[],null]"
    ],
    "approach": "A delayed event may trail the current maximum. Keep the maximum monotone so a late packet cannot reopen older time. The acceptance boundary is inclusive.",
    "complexity": "O(n) time and O(r) space for the r rejected positions, with constant extra state.",
    "lines": [
      "function solve([lag, events]: [number, number[][]]): [number,number[],number|null] {",
      {
        "correct": "  let peak = 0;",
        "why": "Zero is a safe initial floor for nonnegative timestamps.",
        "wrong": [
          {
            "text": "  let peak = 1;",
            "why": "Expected [3,[],-4] for [4,[[0,3]]]. This version returns [3,[],-3]."
          },
          {
            "text": "  let peak = lag + 1;",
            "why": "Expected [3,[],-4] for [4,[[0,3]]]. This version returns [0,[0],1]."
          },
          {
            "text": "  let peak = events.length;",
            "why": "Expected [3,[],-4] for [4,[[0,3]]]. This version returns [3,[],-3]."
          }
        ]
      },
      {
        "correct": "  let watermark: number|null = null;",
        "why": "With no arrivals there is no observed watermark.",
        "wrong": [
          {
            "text": "  let watermark: number|null = 0;",
            "why": "Expected [0,[],null] for [1,[]]. This version returns [0,[],0]."
          },
          {
            "text": "  let watermark: number|null = -lag;",
            "why": "Expected [0,[],null] for [1,[]]. This version returns [0,[],-1]."
          },
          {
            "text": "  let watermark: number|null = peak;",
            "why": "Expected [0,[],null] for [1,[]]. This version returns [0,[],0]."
          }
        ]
      },
      "  const rejected: number[] = [];",
      "  let total = 0;",
      "  for (const [i, event] of events.entries()) {",
      {
        "correct": "    const time = event[0];",
        "why": "Read event time independently of arrival position.",
        "wrong": [
          {
            "text": "    const time = event[1];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [12,[1,3],7]."
          },
          {
            "text": "    const time = i;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [13,[],1]."
          },
          {
            "text": "    const time = events[0][0];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [13,[],5]."
          }
        ]
      },
      {
        "correct": "    peak = Math.max(peak, time);",
        "why": "An out-of-order timestamp cannot lower the high-water mark.",
        "wrong": [
          {
            "text": "    peak = time;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [13,[],4]."
          },
          {
            "text": "    peak = Math.min(peak, time);",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [13,[],-2]."
          },
          {
            "text": "    peak = Math.max(peak + 1, time);",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [3,[1,2,3],8]."
          }
        ]
      },
      {
        "correct": "    watermark = peak - lag;",
        "why": "A negative watermark is valid at the beginning of a stream.",
        "wrong": [
          {
            "text": "    watermark = time - lag;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [13,[],4]."
          },
          {
            "text": "    watermark = peak + lag;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [0,[0,1,2,3],9]."
          },
          {
            "text": "    watermark = Math.max(0, peak - lag);",
            "why": "Expected [3,[],-4] for [4,[[0,3]]]. This version returns [3,[],0]."
          }
        ]
      },
      {
        "correct": "    const late = time < watermark;",
        "why": "The exact boundary still belongs to the accepted interval.",
        "wrong": [
          {
            "text": "    const late = time <= watermark;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [5,[1,2],5]."
          },
          {
            "text": "    const late = time < peak;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [3,[1,2,3],5]."
          },
          {
            "text": "    const late = time > watermark;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [8,[0,3],5]."
          }
        ]
      },
      "    if (late) {",
      {
        "correct": "      rejected.push(i);",
        "why": "Clients need original positions in arrival order.",
        "wrong": [
          {
            "text": "      rejected.push(time);",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [4,[4],5]."
          },
          {
            "text": "      rejected.unshift(i);",
            "why": "Expected [7,[3,4],4] for [0,[[0,1],[0,3],[4,2],[1,5],[0,-1],[4,1]]]. This version returns [7,[4,3],4]."
          },
          {
            "text": "      rejected.push(i+1);",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [4,[3],5]."
          }
        ]
      },
      {
        "correct": "      continue;",
        "why": "Discard just this event and keep scanning.",
        "wrong": [
          {
            "text": "      break;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [2,[2],5]."
          },
          {
            "text": "      total += event[1];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [22,[2],5]."
          },
          {
            "text": "      total = 0;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [11,[2],5]."
          }
        ]
      },
      "    }",
      {
        "correct": "    total += event[1];",
        "why": "Preserve negative adjustments in the aggregate.",
        "wrong": [
          {
            "text": "    total = event[1];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [2,[2],5]."
          },
          {
            "text": "    total += Math.abs(event[1]);",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [6,[2],5]."
          },
          {
            "text": "    total += time;",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [18,[2],5]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return [total,rejected,watermark];",
        "why": "Report the final threshold even when the last event was discarded.",
        "wrong": [
          {
            "text": "  return [total,rejected,peak];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [4,[2],7]."
          },
          {
            "text": "  return [total,rejected.slice(1),watermark];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [4,[],5]."
          },
          {
            "text": "  return [total-rejected.length,rejected,watermark];",
            "why": "Expected [4,[2],5] for [2,[[7,3],[5,-1],[4,9],[6,2]]]. This version returns [3,[2],5]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-generic-ledger",
    "revision": 1,
    "title": "The Typed Ledger",
    "topics": [
      "Generics",
      "Indexed access",
      "Joins"
    ],
    "problem": "Build a reusable index for any row type T and chosen key K. Each bucket must retain every row in input order. Use it to return one list of signed amounts per requested guild, preserving repeated requests and returning an empty list for a missing guild. Build the index once before mapping requests. Build a fresh bucket only as needed and write it back after appending the row.",
    "examples": [
      "solve([[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]) → [[-4,0],[],[7],[-4,0]]",
      "solve([[],[\"lost\"]]) → [[]]"
    ],
    "approach": "K extends keyof T ties each lookup key to the chosen property. A Map handles arbitrary guild names, including names shared with built-in object properties. Arrays retain duplicate rows.",
    "complexity": "Expected O(n + q + m) time and O(n + q + m) space for n rows, q requests and m returned amounts.",
    "lines": [
      {
        "correct": "function indexBy<T, K extends keyof T>(rows: readonly T[], key: K) {",
        "why": "Only a property name of T is safe to read on every row.",
        "wrong": [
          {
            "text": "function indexBy<T, K extends string>(rows: readonly T[], key: K) {",
            "why": "TypeScript rejects this line with TS2536. Type 'K' cannot be used to index type 'T'."
          },
          {
            "text": "function indexBy<T, K extends unknown>(rows: readonly T[], key: K) {",
            "why": "TypeScript rejects this line with TS2536. Type 'K' cannot be used to index type 'T'."
          },
          {
            "text": "function indexBy<T, K extends never>(rows: readonly T[], key: K) {",
            "why": "TypeScript rejects this line with TS2345. Argument of type '\"guild\"' is not assignable to parameter of type 'never'."
          }
        ]
      },
      {
        "correct": "  const result = new Map<T[K], T[]>();",
        "why": "Bucket keys are property values, while each bucket contains whole rows.",
        "wrong": [
          {
            "text": "  const result = new Map<K, T[]>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'T[K]' is not assignable to parameter of type 'K'.   'K' could be instantiated with an arbitrary type which could be unrelated to 'T[K]'."
          },
          {
            "text": "  const result = new Map<string, T[]>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'T[K]' is not assignable to parameter of type 'string'.   Type 'T[keyof T]' is not assignable to type 'string'.     Type 'T[string] | T[number] | T[symbol]' is not assignable to type 'string'.       Type 'T[string]' is not assignable to type 'string'."
          },
          {
            "text": "  const result = new Map<T[K], T>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'never[] | NonNullable<T>' is not assignable to parameter of type 'T'.   'T' could be instantiated with an arbitrary type which could be unrelated to 'never[] | NonNullable<T>'."
          }
        ]
      },
      "  for (const row of rows) {",
      {
        "correct": "    const id = row[key];",
        "why": "Read the selected property on the current row.",
        "wrong": [
          {
            "text": "    const id = rows[0][key];",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,7,0],[],[],[-4,7,0]]."
          },
          {
            "text": "    const id = key;",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'K' is not assignable to parameter of type 'T[K]'.   'T[K]' could be instantiated with an arbitrary type which could be unrelated to 'K'."
          },
          {
            "text": "    const id = row;",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'T' is not assignable to parameter of type 'T[K]'.   'T[K]' could be instantiated with an arbitrary type which could be unrelated to 'T'."
          }
        ]
      },
      {
        "correct": "    const bucket = result.get(id) ?? [];",
        "why": "Preserve previous entries for this exact key and allocate an empty array on a miss.",
        "wrong": [
          {
            "text": "    const bucket = result.get(id)?.slice(1) ?? [];",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[0],[],[7],[0]]."
          },
          {
            "text": "    const bucket = result.get(id) ?? [row];",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,-4,0],[],[7,7],[-4,-4,0]]."
          },
          {
            "text": "    const bucket = result.get(rows[0][key]) ?? [];",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,7,0],[],[-4,7,0],[-4,7,0]]."
          }
        ]
      },
      {
        "correct": "    bucket.push(row);",
        "why": "Appending once retains arrival order within a guild.",
        "wrong": [
          {
            "text": "    bucket.unshift(row);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[0,-4],[],[7],[0,-4]]."
          },
          {
            "text": "    bucket.push(rows[0]);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,-4],[],[-4],[-4,-4]]."
          },
          {
            "text": "    bucket.push(row,row);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,-4,0,0],[],[7,7],[-4,-4,0,0]]."
          }
        ]
      },
      {
        "correct": "    result.set(id,bucket);",
        "why": "Register new buckets and keep the full updated group.",
        "wrong": [
          {
            "text": "    result.set(id,bucket.slice(-1));",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[0],[],[7],[0]]."
          },
          {
            "text": "    result.set(rows[0][key],bucket);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[7,0],[],[],[7,0]]."
          },
          {
            "text": "    result.set(id,[...bucket,row]);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,-4,0,0],[],[7,7],[-4,-4,0,0]]."
          }
        ]
      },
      "  }",
      "  return result;",
      "}",
      "type Entry = { guild: string, amount: number };",
      "function solve([rows, requests]: [Entry[], string[]]): number[][] {",
      {
        "correct": "  const index = indexBy(rows,\"guild\");",
        "why": "Choosing guild gives a Map with string keys and Entry arrays.",
        "wrong": [
          {
            "text": "  const index = indexBy(rows.slice(1),\"guild\");",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[0],[],[7],[0]]."
          },
          {
            "text": "  const index = indexBy(rows,\"amount\");",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'string' is not assignable to parameter of type 'number'."
          },
          {
            "text": "  const index = indexBy(rows.filter(row => row.amount > 0),\"guild\");",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[],[],[7],[]]."
          }
        ]
      },
      {
        "correct": "  return requests.map(name => {",
        "why": "One output per request preserves duplicate requests and their order.",
        "wrong": [
          {
            "text": "  return [...new Set(requests)].map(name => {",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,0],[],[7]]."
          },
          {
            "text": "  return requests.slice().sort().map(name => {",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[7],[-4,0],[-4,0],[]]."
          },
          {
            "text": "  return [...index.keys()].map(name => {",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,0],[7]]."
          }
        ]
      },
      {
        "correct": "    const matches = index.get(name) ?? [];",
        "why": "Missing guilds contribute empty lists.",
        "wrong": [
          {
            "text": "    const matches = index.get(name) ?? rows;",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,0],[-4,7,0],[7],[-4,0]]."
          },
          {
            "text": "    const matches = index.get(requests[0]) ?? [];",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,0],[-4,0],[-4,0],[-4,0]]."
          },
          {
            "text": "    const matches = index.get(name)?.slice(0,1) ?? [];",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4],[],[7],[-4]]."
          }
        ]
      },
      {
        "correct": "    return matches.map(row => row.amount);",
        "why": "Project the original signed amount from each matching row.",
        "wrong": [
          {
            "text": "    return matches.map(row => Math.abs(row.amount));",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[4,0],[],[7],[4,0]]."
          },
          {
            "text": "    return matches.map(row => row.guild.length);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[1,1],[],[1],[1,1]]."
          },
          {
            "text": "    return matches.map(row => rows[0].amount);",
            "why": "Expected [[-4,0],[],[7],[-4,0]] for [[{\"guild\":\"b\",\"amount\":-4},{\"guild\":\"a\",\"amount\":7},{\"guild\":\"b\",\"amount\":0}],[\"b\",\"lost\",\"a\",\"b\"]]. This version returns [[-4,-4],[],[-4],[-4,-4]]."
          }
        ]
      },
      "  });",
      "}"
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-escrow-events",
    "revision": 1,
    "title": "Escrow by Exhaustion",
    "topics": [
      "Discriminated unions",
      "Event sourcing",
      "Exhaustiveness"
    ],
    "problem": "Replay valid escrow events. A hold reserves a positive amount, a release frees it, and a capture moves it from held to paid. Releases and captures never exceed the held amount. Count captures. Return [held, paid, capture count]. Make the default branch prove at compile time that every variant was handled. Apply all three capture updates before the next event. All amounts and totals are safe integers.",
    "examples": [
      "solve([{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]) → [4,4,1]",
      "solve([]) → [0,0,0]"
    ],
    "approach": "The tag narrows the union to the matching payload. Once every case exits the switch, the default receives never. Adding a new variant will force an explicit decision about its effect.",
    "complexity": "O(n) time and O(1) auxiliary space.",
    "lines": [
      "type Change = {kind:\"hold\", amount:number} | {kind:\"release\", refund:number}",
      "  | {kind:\"capture\", charge:number};",
      "function solve(events: Change[]): number[] {",
      {
        "correct": "  let held = 0, paid = 0, captures = 0;",
        "why": "Escrow begins empty regardless of the number of events.",
        "wrong": [
          {
            "text": "  let held = events.length, paid = 0, captures = 0;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [7,4,1]."
          },
          {
            "text": "  let held = 1, paid = 0, captures = 0;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [5,4,1]."
          },
          {
            "text": "  let held = -1, paid = 0, captures = 0;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [3,4,1]."
          }
        ]
      },
      {
        "correct": "  for (const e of events) {",
        "why": "Each event contributes exactly once.",
        "wrong": [
          {
            "text": "  for (const e of events.slice(1)) {",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [-6,4,1]."
          },
          {
            "text": "  for (const e of events.slice(0,-1)) {",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [6,4,1]."
          },
          {
            "text": "  for (const e of events.concat(events)) {",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [8,8,2]."
          }
        ]
      },
      {
        "correct": "    switch (e.kind) {",
        "why": "Switching on this literal discriminant narrows the corresponding object.",
        "wrong": [
          {
            "text": "    switch (events[0].kind) {",
            "why": "TypeScript rejects this line with TS2339. Property 'amount' does not exist on type 'Change'.   Property 'amount' does not exist on type '{ kind: \"release\"; refund: number; }'."
          },
          {
            "text": "    switch (String(e.kind)) {",
            "why": "TypeScript rejects this line with TS2339. Property 'amount' does not exist on type 'Change'.   Property 'amount' does not exist on type '{ kind: \"release\"; refund: number; }'."
          },
          {
            "text": "    switch (e.kind.toLowerCase()) {",
            "why": "TypeScript rejects this line with TS2339. Property 'amount' does not exist on type 'Change'.   Property 'amount' does not exist on type '{ kind: \"release\"; refund: number; }'."
          }
        ]
      },
      "      case \"hold\":",
      {
        "correct": "        held += e.amount;",
        "why": "Multiple holds accumulate.",
        "wrong": [
          {
            "text": "        held = e.amount;",
            "why": "Expected [3,11,2] for [{\"kind\":\"hold\",\"amount\":6},{\"kind\":\"hold\",\"amount\":8},{\"kind\":\"capture\",\"charge\":5},{\"kind\":\"capture\",\"charge\":6}]. This version returns [-3,11,2]."
          },
          {
            "text": "        held += 1;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [-5,4,1]."
          },
          {
            "text": "        held -= e.amount;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [-16,4,1]."
          }
        ]
      },
      "        break;",
      "      case \"release\":",
      {
        "correct": "        held -= e.refund;",
        "why": "Released funds leave escrow without becoming payments.",
        "wrong": [
          {
            "text": "        held += e.refund;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [8,4,1]."
          },
          {
            "text": "        held = e.refund;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [2,4,1]."
          },
          {
            "text": "        held -= 1;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [5,4,1]."
          }
        ]
      },
      "        break;",
      "      case \"capture\":",
      {
        "correct": "        held -= e.charge;",
        "why": "A capture consumes the charged portion of the hold.",
        "wrong": [
          {
            "text": "        held += e.charge;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [12,4,1]."
          },
          {
            "text": "        held = e.charge;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [2,4,1]."
          },
          {
            "text": "        held -= 1;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [7,4,1]."
          }
        ]
      },
      {
        "correct": "        paid += e.charge;",
        "why": "Preserve all prior payments.",
        "wrong": [
          {
            "text": "        paid = e.charge;",
            "why": "Expected [3,11,2] for [{\"kind\":\"hold\",\"amount\":6},{\"kind\":\"hold\",\"amount\":8},{\"kind\":\"capture\",\"charge\":5},{\"kind\":\"capture\",\"charge\":6}]. This version returns [3,6,2]."
          },
          {
            "text": "        paid += held;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [4,6,1]."
          },
          {
            "text": "        paid += 1;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [4,1,1]."
          }
        ]
      },
      {
        "correct": "        captures += 1;",
        "why": "Count capture events independently of their amounts.",
        "wrong": [
          {
            "text": "        captures += e.charge;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [4,4,4]."
          },
          {
            "text": "        captures = 1;",
            "why": "Expected [3,11,2] for [{\"kind\":\"hold\",\"amount\":6},{\"kind\":\"hold\",\"amount\":8},{\"kind\":\"capture\",\"charge\":5},{\"kind\":\"capture\",\"charge\":6}]. This version returns [3,11,1]."
          },
          {
            "text": "        captures += paid;",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [4,4,4]."
          }
        ]
      },
      "        break;",
      "      default: {",
      {
        "correct": "        const exhaustive: never = e;",
        "why": "Assigning the remaining variant to never turns missing cases into type errors.",
        "wrong": [
          {
            "text": "        const exhaustive: never = e.kind;",
            "why": "TypeScript rejects this line with TS2322. Type 'any' is not assignable to type 'never'."
          },
          {
            "text": "        const exhaustive: never = events[0];",
            "why": "TypeScript rejects this line with TS2322. Type 'Change' is not assignable to type 'never'.   Type '{ kind: \"hold\"; amount: number; }' is not assignable to type 'never'."
          },
          {
            "text": "        const exhaustive: never = undefined;",
            "why": "TypeScript rejects this line with TS2322. Type 'undefined' is not assignable to type 'never'."
          }
        ]
      },
      "        return exhaustive;",
      "      }",
      "    }",
      "  }",
      {
        "correct": "  return [held,paid,captures];",
        "why": "Expose the remaining reserve, cumulative payments and event count in the agreed order.",
        "wrong": [
          {
            "text": "  return [paid,held,captures];",
            "why": "Expected [3,11,2] for [{\"kind\":\"hold\",\"amount\":6},{\"kind\":\"hold\",\"amount\":8},{\"kind\":\"capture\",\"charge\":5},{\"kind\":\"capture\",\"charge\":6}]. This version returns [11,3,2]."
          },
          {
            "text": "  return [held+paid,paid,captures];",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [8,4,1]."
          },
          {
            "text": "  return [held,captures,paid];",
            "why": "Expected [4,4,1] for [{\"kind\":\"hold\",\"amount\":10},{\"kind\":\"capture\",\"charge\":4},{\"kind\":\"release\",\"refund\":2}]. This version returns [4,1,4]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        6,
        7,
        5,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        7,
        5,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        7,
        6,
        5,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-shared-flight",
    "revision": 1,
    "title": "One Flight per Rune",
    "topics": [
      "Promises",
      "Memoization",
      "Concurrency"
    ],
    "problem": "Launch one asynchronous lookup per distinct rune, keyed case-sensitively within a batch. A lookup returns the rune’s UTF-16 length plus its one-based launch number. Pass the same pending promise to repeat callers, then await the batch in request order. Return [launch count, results]. Keep the counter and cache local. Define the loader before mapping requests.",
    "examples": [
      "await solve([\"aa\",\"b\",\"aa\",\"b\"]) → [2,[3,3,3,3]]",
      "await solve([]) → [0,[]]"
    ],
    "approach": "The first caller puts its promise in the map synchronously, before the next callback can observe a miss. Promise.all preserves request order and reports duplicate requests separately. This cache lives for one batch.",
    "complexity": "Expected O(n) work and O(n) space for n requests, assuming constant-time key operations. There are k launches for k distinct runes.",
    "lines": [
      "async function solve(keys: string[]): Promise<[number, number[]]> {",
      {
        "correct": "  let launches = 0;",
        "why": "Each batch starts with zero actual launches.",
        "wrong": [
          {
            "text": "  let launches = 1;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [3,[4,4,4,4]]."
          },
          {
            "text": "  let launches = keys.length;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [6,[7,7,7,7]]."
          },
          {
            "text": "  let launches = -1;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [1,[2,2,2,2]]."
          }
        ]
      },
      {
        "correct": "  const cache = new Map<string, Promise<number>>();",
        "why": "Share pending numeric results so every caller observes the same operation.",
        "wrong": [
          {
            "text": "  const cache = new Map<string, number>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'Promise<number>' is not assignable to parameter of type 'number'."
          },
          {
            "text": "  const cache = new Map<string, Promise<string>>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'Promise<number>' is not assignable to parameter of type 'Promise<string>'.   Type 'number' is not assignable to type 'string'."
          },
          {
            "text": "  const cache = new Map<string, Promise<Promise<number>>>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'Promise<number>' is not assignable to parameter of type 'Promise<Promise<number>>'.   Type 'number' is not assignable to type 'Promise<number>'."
          }
        ]
      },
      "  async function load(key: string) {",
      {
        "correct": "    const ticket = ++launches;",
        "why": "Allocate a one-based ordinal only when load really starts.",
        "wrong": [
          {
            "text": "    const ticket = launches++;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[2,2,2,2]]."
          },
          {
            "text": "    const ticket = launches += key.length;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [3,[4,4,4,4]]."
          },
          {
            "text": "    const ticket = launches += 2;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [4,[4,5,4,5]]."
          }
        ]
      },
      {
        "correct": "    return ticket + key.length;",
        "why": "JavaScript string length counts UTF-16 code units.",
        "wrong": [
          {
            "text": "    return ticket;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[1,2,1,2]]."
          },
          {
            "text": "    return launches * key.length;",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[2,2,2,2]]."
          },
          {
            "text": "    return ticket + [...key].length;",
            "why": "Expected [3,[1,4,6,1,4]] for [\"\",\"🚪\",\" x \",\"\",\"🚪\"]. This version returns [3,[1,3,6,1,3]]."
          }
        ]
      },
      "  }",
      "  const jobs = keys.map(key => {",
      {
        "correct": "    const prior = cache.get(key);",
        "why": "Reuse exactly the same rune, respecting case.",
        "wrong": [
          {
            "text": "    const prior = cache.get(key.toLowerCase());",
            "why": "Expected [3,[2,3,2,3,6]] for [\"A\",\"a\",\"A\",\"a\",\"xyz\"]. This version returns [3,[2,3,3,3,6]]."
          },
          {
            "text": "    const prior = cache.get(keys[0]);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [1,[3,3,3,3]]."
          },
          {
            "text": "    const prior = cache.get(String(key.length));",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [4,[3,3,5,5]]."
          }
        ]
      },
      {
        "correct": "    if (prior) return prior;",
        "why": "Return the stored promise before launching any duplicate work.",
        "wrong": [
          {
            "text": "    if (prior) return load(key);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [4,[3,3,5,5]]."
          },
          {
            "text": "    if (prior) return Promise.resolve(launches);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,3,2,2]]."
          },
          {
            "text": "    if (prior) return Promise.resolve(key.length);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,3,2,1]]."
          }
        ]
      },
      {
        "correct": "    const pending = load(key);",
        "why": "Supply the unmodified key to the first lookup.",
        "wrong": [
          {
            "text": "    const pending = load(keys[0]);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,4,3,4]]."
          },
          {
            "text": "    const pending = load(key.trim());",
            "why": "Expected [3,[1,4,6,1,4]] for [\"\",\"🚪\",\" x \",\"\",\"🚪\"]. This version returns [3,[1,4,4,1,4]]."
          },
          {
            "text": "    const pending = load(String(launches));",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[2,3,2,3]]."
          }
        ]
      },
      {
        "correct": "    cache.set(key,pending);",
        "why": "Publish the pending result under the original key before the callback returns.",
        "wrong": [
          {
            "text": "    cache.set(keys[0],pending);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [3,[3,3,3,4]]."
          },
          {
            "text": "    cache.set(key,Promise.resolve(launches));",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,3,1,2]]."
          },
          {
            "text": "    cache.set(String(key.length),pending);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [4,[3,3,5,5]]."
          }
        ]
      },
      "    return pending;",
      "  });",
      {
        "correct": "  const values = await Promise.all(jobs);",
        "why": "Resolve one entry per request in its input position.",
        "wrong": [
          {
            "text": "  const values = await Promise.all(jobs.slice().reverse());",
            "why": "Expected [3,[2,3,2,3,6]] for [\"A\",\"a\",\"A\",\"a\",\"xyz\"]. This version returns [3,[6,3,2,3,2]]."
          },
          {
            "text": "  const values = await Promise.all([...cache.values()]);",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,3]]."
          },
          {
            "text": "  const values = await Promise.all(jobs.slice(1));",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,3,3]]."
          }
        ]
      },
      {
        "correct": "  return [launches,values];",
        "why": "Report actual launches alongside every delivered value.",
        "wrong": [
          {
            "text": "  return [keys.length,values];",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [4,[3,3,3,3]]."
          },
          {
            "text": "  return [launches,values.slice(1)];",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3,3,3]]."
          },
          {
            "text": "  return [launches,[...new Set(values)]];",
            "why": "Expected [2,[3,3,3,3]] for [\"aa\",\"b\",\"aa\",\"b\"]. This version returns [2,[3]]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-critical-forge",
    "revision": 1,
    "title": "Critical Forge Schedule",
    "topics": [
      "Graphs",
      "Dynamic programming",
      "Scheduling"
    ],
    "problem": "Jobs arrive in topological order as [positive duration, distinct prerequisite indices]. Unlimited workers start a job as soon as its prerequisites finish. Return [last finish, number of prerequisite chains achieving it], counting a source by itself as one chain. For no jobs return [0,0]. Process predecessors in input order, record the finish before its count, then update the overall result. All arithmetic fits safe integers.",
    "examples": [
      "solve([[2,[]],[2,[]],[3,[0,1]]]) → [5,2]",
      "solve([]) → [0,0]"
    ],
    "approach": "A job starts at the latest predecessor finish. Replace the accumulated count on a later finish and add counts on a tie. With positive durations the source baseline of zero cannot tie a real predecessor. Apply the same rule to the final finish across jobs.",
    "complexity": "O(n + e) time and O(n) auxiliary space for n jobs and e prerequisite links.",
    "lines": [
      "function solve(jobs: [number,number[]][]): [number,number] {",
      "  const end: number[] = [], ways: number[] = [];",
      "  let latest = 0, count = 0;",
      "  for (const [duration, deps] of jobs) {",
      {
        "correct": "    let start = 0, paths = 1;",
        "why": "A source contributes one chain consisting of itself.",
        "wrong": [
          {
            "text": "    let start = 0, paths = 0;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,0]."
          },
          {
            "text": "    let start = 0, paths = deps.length;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,0]."
          },
          {
            "text": "    let start = 0, paths = ways.length;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          }
        ]
      },
      {
        "correct": "    for (const i of deps) {",
        "why": "Inspect each prerequisite exactly once.",
        "wrong": [
          {
            "text": "    for (const i of deps.slice(1)) {",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          },
          {
            "text": "    for (const i of deps.slice(0,1)) {",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          },
          {
            "text": "    for (const i of deps.concat(deps)) {",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,4]."
          }
        ]
      },
      {
        "correct": "      if (end[i] > start) {",
        "why": "A strictly later finish supersedes all prior candidate chains.",
        "wrong": [
          {
            "text": "      if (end[i] >= start) {",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          },
          {
            "text": "      if (end[i] < start) {",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [3,1]."
          },
          {
            "text": "      if (end[i] > latest) {",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [3,1]."
          }
        ]
      },
      {
        "correct": "        start = end[i];",
        "why": "This predecessor becomes the blocking time.",
        "wrong": [
          {
            "text": "        start = duration;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [6,1]."
          },
          {
            "text": "        start = latest;",
            "why": "Expected [5,3] for [[1,[]],[2,[]],[2,[]],[1,[0,1,2]],[1,[1]],[2,[3,4]]]. This version returns [6,4]."
          },
          {
            "text": "        start = start + end[i];",
            "why": "Expected [5,3] for [[1,[]],[2,[]],[2,[]],[1,[0,1,2]],[1,[1]],[2,[3,4]]]. This version returns [6,1]."
          }
        ]
      },
      {
        "correct": "        paths = ways[i];",
        "why": "Replace the count with the number of chains reaching this new blocker.",
        "wrong": [
          {
            "text": "        paths = 1;",
            "why": "Expected [5,3] for [[1,[]],[2,[]],[2,[]],[1,[0,1,2]],[1,[1]],[2,[3,4]]]. This version returns [5,2]."
          },
          {
            "text": "        paths = paths + ways[i];",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,3]."
          },
          {
            "text": "        paths = deps.length;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,3]."
          }
        ]
      },
      "      } else if (end[i] === start) {",
      {
        "correct": "        paths += ways[i];",
        "why": "Tied predecessors supply disjoint chain endings.",
        "wrong": [
          {
            "text": "        paths += 1;",
            "why": "Expected [5,4] for [[2,[]],[2,[]],[1,[0,1]],[3,[]],[2,[3,2]],[5,[]]]. This version returns [5,3]."
          },
          {
            "text": "        paths = ways[i];",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          },
          {
            "text": "        paths += paths;",
            "why": "Expected [5,3] for [[1,[]],[2,[]],[2,[]],[1,[0,1,2]],[1,[1]],[2,[3,4]]]. This version returns [5,4]."
          }
        ]
      },
      "      }",
      "    }",
      {
        "correct": "    const finish = start + duration;",
        "why": "Each job consumes its full duration after its own dependencies complete.",
        "wrong": [
          {
            "text": "    const finish = Math.max(start,duration);",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [3,2]."
          },
          {
            "text": "    const finish = latest + duration;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [7,1]."
          },
          {
            "text": "    const finish = duration;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [3,2]."
          }
        ]
      },
      "    end.push(finish);",
      {
        "correct": "    ways.push(paths);",
        "why": "Future dependents need this job’s entire chain multiplicity.",
        "wrong": [
          {
            "text": "    ways.push(count);",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          },
          {
            "text": "    ways.push(1);",
            "why": "Expected [5,3] for [[1,[]],[2,[]],[2,[]],[1,[0,1,2]],[1,[1]],[2,[3,4]]]. This version returns [5,2]."
          },
          {
            "text": "    ways.push(deps.length);",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,0]."
          }
        ]
      },
      "    if (finish > latest) {",
      "      latest = finish;",
      {
        "correct": "      count = paths;",
        "why": "An improved global finish discards earlier candidates.",
        "wrong": [
          {
            "text": "      count = count + paths;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,4]."
          },
          {
            "text": "      count = 1;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,1]."
          },
          {
            "text": "      count = ways.length;",
            "why": "Expected [5,2] for [[2,[]],[2,[]],[3,[0,1]]]. This version returns [5,3]."
          }
        ]
      },
      "    } else if (finish === latest) {",
      {
        "correct": "      count += paths;",
        "why": "Different terminal jobs can finish together with unequal numbers of chains.",
        "wrong": [
          {
            "text": "      count += 1;",
            "why": "Expected [2,3] for [[1,[]],[1,[]],[2,[]],[1,[0,1]]]. This version returns [2,2]."
          },
          {
            "text": "      count = paths;",
            "why": "Expected [5,3] for [[4,[]],[2,[]],[2,[1]],[1,[0,2]],[1,[0]]]. This version returns [5,1]."
          },
          {
            "text": "      count += count;",
            "why": "Expected [5,3] for [[4,[]],[2,[]],[2,[1]],[1,[0,2]],[1,[0]]]. This version returns [5,4]."
          }
        ]
      },
      "    }",
      "  }",
      "  return [latest,count];",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-customs-parser",
    "revision": 1,
    "title": "Customs at the Unknown Gate",
    "topics": [
      "Unknown",
      "Narrowing",
      "Validation"
    ],
    "problem": "Read an array of arbitrary JSON values. Keep only non-array objects with a string id that is nonempty after trimming, and an integer quantity from 0 through 99. Return [trimmed id, quantity] pairs in arrival order, retaining duplicates. Reject coercions. Check shape before casting. Finish validating the id before reading the quantity.",
    "examples": [
      "solve([{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]) → [[\"A\",0]]",
      "solve([{\"id\":\"  \",\"quantity\":2},{\"id\":\"West Bay\",\"quantity\":99}]) → [[\"West Bay\",99]]"
    ],
    "approach": "The input type forces a sequence of runtime checks. A record with unknown values permits field lookup while retaining the obligation to validate each field. JSON objects here have ordinary unmodified prototypes. The id and quantity names are absent from those prototypes.",
    "complexity": "O(n + s) time for n records and s inspected string code units. The result and trimmed strings require O(n + s) space.",
    "lines": [
      "function solve(items: unknown[]): [string,number][] {",
      "  const out: [string,number][] = [];",
      {
        "correct": "  for (const raw of items) {",
        "why": "Keep every input position in arrival order.",
        "wrong": [
          {
            "text": "  for (const raw of items.slice(1)) {",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "  for (const raw of items.filter(Boolean).slice(1)) {",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "  for (const raw of items.slice(0,2)) {",
            "why": "Expected [[\"X\",5],[\"Y\",2],[\"Y\",2]] for [{\"id\":\" X\",\"quantity\":5},{\"id\":\"Y \",\"quantity\":2},{\"id\":\"Y \",\"quantity\":2}]. This version returns [[\"X\",5],[\"Y\",2]]."
          }
        ]
      },
      {
        "correct": "    if (typeof raw !== \"object\" || raw === null || Array.isArray(raw)) continue;",
        "why": "Null passes the typeof object test. Exclude it before reading any fields.",
        "wrong": [
          {
            "text": "    if (typeof raw !== \"object\" || Array.isArray(raw)) continue;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version throws TypeError."
          },
          {
            "text": "    if (typeof raw !== \"object\" || raw === null || !Array.isArray(raw)) continue;",
            "why": "TypeScript rejects this line with TS2352. Conversion of type 'any[]' to type 'Record<string, unknown>' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.   Index signature for type 'string' is missing in type 'any[]'."
          },
          {
            "text": "    if (typeof raw !== \"object\" || raw === null || Array.isArray(raw) || Object.keys(raw).length > 1) continue;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          }
        ]
      },
      {
        "correct": "    const row = raw as Record<string,unknown>;",
        "why": "Describe a readable dictionary while leaving every field unknown.",
        "wrong": [
          {
            "text": "    const row = raw as object;",
            "why": "TypeScript rejects this line with TS2339. Property 'id' does not exist on type 'object'."
          },
          {
            "text": "    const row = raw as unknown;",
            "why": "TypeScript rejects this line with TS18046. 'row' is of type 'unknown'."
          },
          {
            "text": "    const row = raw as Record<\"name\",unknown>;",
            "why": "TypeScript rejects this line with TS2339. Property 'id' does not exist on type 'Record<\"name\", unknown>'."
          }
        ]
      },
      {
        "correct": "    const id = row.id;",
        "why": "Read the identifier without coercing numbers or missing values.",
        "wrong": [
          {
            "text": "    const id = row.name;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "    const id = row.quantity;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "    const id = String(row.id);",
            "why": "Expected [] for [{},7,[],false,{\"id\":42,\"quantity\":1},{\"id\":\"x\",\"quantity\":null},{\"id\":\"x\",\"quantity\":true}]. This version returns [[\"42\",1]]."
          }
        ]
      },
      "    if (typeof id !== \"string\") continue;",
      {
        "correct": "    const name = id.trim();",
        "why": "Remove surrounding whitespace while preserving case and interior spacing.",
        "wrong": [
          {
            "text": "    const name = id.trimStart();",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns [[\"A \",0]]."
          },
          {
            "text": "    const name = id.trimEnd();",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns [[\" A\",0]]."
          },
          {
            "text": "    const name = id.trim().toLowerCase();",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns [[\"a\",0]]."
          }
        ]
      },
      {
        "correct": "    if (!name) continue;",
        "why": "Reject identifiers that become empty after trimming.",
        "wrong": [
          {
            "text": "    if (!id) continue;",
            "why": "Expected [[\"West Bay\",99]] for [{\"id\":\"  \",\"quantity\":2},{\"id\":\"West Bay\",\"quantity\":99}]. This version returns [[\"\",2],[\"West Bay\",99]]."
          },
          {
            "text": "    if (name.length < 2) continue;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "    if (name.includes(\" \")) continue;",
            "why": "Expected [[\"West Bay\",99]] for [{\"id\":\"  \",\"quantity\":2},{\"id\":\"West Bay\",\"quantity\":99}]. This version returns [[\"\",2]]."
          }
        ]
      },
      {
        "correct": "    const quantity = row.quantity;",
        "why": "Preserve the original JSON type until validation.",
        "wrong": [
          {
            "text": "    const quantity = Number(row.quantity);",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns [[\"A\",0],[\"B\",2]]."
          },
          {
            "text": "    const quantity = row.count;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "    const quantity = row.id;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          }
        ]
      },
      {
        "correct": "    if (typeof quantity !== \"number\" || !Number.isInteger(quantity)) continue;",
        "why": "Finite fractions still violate the integer contract.",
        "wrong": [
          {
            "text": "    if (typeof quantity !== \"number\" || !Number.isFinite(quantity)) continue;",
            "why": "Expected [] for [{\"id\":\"a\",\"quantity\":-1},{\"id\":\"b\",\"quantity\":100},{\"id\":\"c\",\"quantity\":3.5}]. This version returns [[\"c\",3.5]]."
          },
          {
            "text": "    if (typeof quantity !== \"number\" || !Number.isNaN(quantity)) continue;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "    if (typeof quantity !== \"number\" || !Number.isInteger(Math.round(quantity))) continue;",
            "why": "Expected [] for [{\"id\":\"a\",\"quantity\":-1},{\"id\":\"b\",\"quantity\":100},{\"id\":\"c\",\"quantity\":3.5}]. This version returns [[\"c\",3.5]]."
          }
        ]
      },
      {
        "correct": "    if (quantity < 0 || quantity > 99) continue;",
        "why": "Both endpoints are valid.",
        "wrong": [
          {
            "text": "    if (quantity <= 0 || quantity > 99) continue;",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns []."
          },
          {
            "text": "    if (quantity < 0 || quantity >= 99) continue;",
            "why": "Expected [[\"West Bay\",99]] for [{\"id\":\"  \",\"quantity\":2},{\"id\":\"West Bay\",\"quantity\":99}]. This version returns []."
          },
          {
            "text": "    if (quantity < 0 && quantity > 99) continue;",
            "why": "Expected [] for [{\"id\":\"a\",\"quantity\":-1},{\"id\":\"b\",\"quantity\":100},{\"id\":\"c\",\"quantity\":3.5}]. This version returns [[\"a\",-1],[\"b\",100]]."
          }
        ]
      },
      {
        "correct": "    out.push([name,quantity]);",
        "why": "Pair the normalized identifier with the validated quantity and retain duplicates.",
        "wrong": [
          {
            "text": "    out.push([id,quantity]);",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns [[\" A \",0]]."
          },
          {
            "text": "    out.unshift([name,quantity]);",
            "why": "Expected [[\"X\",5],[\"Y\",2],[\"Y\",2]] for [{\"id\":\" X\",\"quantity\":5},{\"id\":\"Y \",\"quantity\":2},{\"id\":\"Y \",\"quantity\":2}]. This version returns [[\"Y\",2],[\"Y\",2],[\"X\",5]]."
          },
          {
            "text": "    out.push([name,Math.max(1,quantity)]);",
            "why": "Expected [[\"A\",0]] for [{\"id\":\" A \",\"quantity\":0},{\"id\":\"B\",\"quantity\":\"2\"},null]. This version returns [[\"A\",1]]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}"
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-profile-history",
    "revision": 1,
    "title": "Snapshots of a Shape-Shifter",
    "topics": [
      "Partial",
      "Readonly",
      "Null handling"
    ],
    "problem": "Start with [name, badge, rank] equal to [\"guest\",\"plain\",0]. Apply a sequence of partial patches and return the whole history, including that initial snapshot. Omitted fields inherit their old values. An explicit null resets only the badge to \"plain\". Preserve empty strings, case and zero ranks. Compute all three fields before appending each snapshot.",
    "examples": [
      "solve([{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]) → [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]]",
      "solve([]) → [[\"guest\",\"plain\",0]]"
    ],
    "approach": "Partial allows omission while the badge union separately models a reset. Nullish coalescing preserves meaningful falsy values. Each transition creates a separate tuple, so later patches leave earlier states intact.",
    "complexity": "O(n) time and O(n) result space for n patches, sharing immutable strings.",
    "lines": [
      "type Fields = {name:string, badge:string|null, rank:number};",
      "type Snapshot = readonly [string,string,number];",
      {
        "correct": "function solve(patches: Partial<Fields>[]): Snapshot[] {",
        "why": "Keep all three typed fields available even when a patch omits some.",
        "wrong": [
          {
            "text": "function solve(patches: Partial<Pick<Fields,\"badge\">>[]): Snapshot[] {",
            "why": "TypeScript rejects this line with TS2339. Property 'name' does not exist on type 'Partial<Pick<Fields, \"badge\">>'."
          },
          {
            "text": "function solve(patches: Partial<Omit<Fields,\"name\">>[]): Snapshot[] {",
            "why": "TypeScript rejects this line with TS2339. Property 'name' does not exist on type 'Partial<Omit<Fields, \"name\">>'."
          },
          {
            "text": "function solve(patches: unknown[]): Snapshot[] {",
            "why": "TypeScript rejects this line with TS18046. 'p' is of type 'unknown'."
          }
        ]
      },
      {
        "correct": "  const history: Snapshot[] = [[\"guest\",\"plain\",0]];",
        "why": "Include a real initial snapshot even when there are no patches.",
        "wrong": [
          {
            "text": "  const history: Snapshot[] = [[\"\",\"plain\",0]];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"\",\"plain\",0],[\"\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "  const history: Snapshot[] = [[\"guest\",\"\",0]];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "  const history: Snapshot[] = [[\"guest\",\"plain\",1]];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",1],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]]."
          }
        ]
      },
      {
        "correct": "  for (const p of patches) {",
        "why": "Every patch contributes one new history entry.",
        "wrong": [
          {
            "text": "  for (const p of patches.slice(1)) {",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"Ada\",\"plain\",0],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "  for (const p of patches.slice().reverse()) {",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"plain\",0],[\"Ada\",\"plain\",0],[\"Ada\",\"oak\",4]]."
          },
          {
            "text": "  for (const p of patches.filter(p => p.name !== undefined)) {",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"Ada\",\"plain\",0]]."
          }
        ]
      },
      {
        "correct": "    const prev = history[history.length - 1];",
        "why": "Each transition builds on the immediately preceding snapshot.",
        "wrong": [
          {
            "text": "    const prev = history[0];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"plain\",0],[\"guest\",\"plain\",0]]."
          },
          {
            "text": "    const prev = history[Math.max(0,history.length - 2)];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"plain\",0],[\"guest\",\"plain\",0]]."
          },
          {
            "text": "    const prev = history[history.length];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version throws TypeError."
          }
        ]
      },
      {
        "correct": "    const name = p.name ?? prev[0];",
        "why": "An empty string is a deliberate name.",
        "wrong": [
          {
            "text": "    const name = p.name || prev[0];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"\",\"\",1],[\"\",\"\",1]] for [{\"name\":\"\",\"badge\":\"\",\"rank\":1},{}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"\",1],[\"guest\",\"\",1]]."
          },
          {
            "text": "    const name = p.name ?? \"guest\";",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"guest\",\"plain\",0]]."
          },
          {
            "text": "    const name = p.name ?? prev[1];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"plain\",\"oak\",4],[\"Ada\",\"oak\",4],[\"oak\",\"plain\",0]]."
          }
        ]
      },
      {
        "correct": "    const reset = p.badge === null;",
        "why": "Only explicit null requests a reset.",
        "wrong": [
          {
            "text": "    const reset = p.badge == null;",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"plain\",4],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "    const reset = !p.badge;",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"plain\",4],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "    const reset = p.badge === undefined;",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"plain\",4],[\"Ada\",\"plain\",0]]."
          }
        ]
      },
      {
        "correct": "    const badge = reset ? \"plain\" : p.badge ?? prev[1];",
        "why": "A missing badge inherits the previous badge, even an empty one.",
        "wrong": [
          {
            "text": "    const badge = reset ? \"plain\" : p.badge || prev[1];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"\",\"\",1],[\"\",\"\",1]] for [{\"name\":\"\",\"badge\":\"\",\"rank\":1},{}]. This version returns [[\"guest\",\"plain\",0],[\"\",\"plain\",1],[\"\",\"plain\",1]]."
          },
          {
            "text": "    const badge = reset ? \"plain\" : p.badge ?? \"plain\";",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"plain\",4],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "    const badge = reset ? \"plain\" : p.badge ?? prev[0];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"guest\",4],[\"Ada\",\"plain\",0]]."
          }
        ]
      },
      {
        "correct": "    const rank = p.rank ?? prev[2];",
        "why": "Preserve a supplied zero and inherit only on omission.",
        "wrong": [
          {
            "text": "    const rank = p.rank || prev[2];",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",4]]."
          },
          {
            "text": "    const rank = p.rank ?? 0;",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",0],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "    const rank = p.rank ?? history.length;",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",2],[\"Ada\",\"plain\",0]]."
          }
        ]
      },
      {
        "correct": "    history.push([name,badge,rank]);",
        "why": "Store all three newly computed values together.",
        "wrong": [
          {
            "text": "    history.push([badge,name,rank]);",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"oak\",\"guest\",4],[\"guest\",\"Ada\",4],[\"plain\",\"guest\",0]]."
          },
          {
            "text": "    history.push([name,badge,prev[2]]);",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"oak\",0],[\"Ada\",\"oak\",0],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "    history.push([name,prev[1],rank]);",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"plain\",0],[\"guest\",\"plain\",4],[\"Ada\",\"plain\",4],[\"Ada\",\"plain\",0]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return history;",
        "why": "Keep every snapshot in chronological order.",
        "wrong": [
          {
            "text": "  return history.slice(1);",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "  return history.slice(-1);",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"Ada\",\"plain\",0]]."
          },
          {
            "text": "  return history.reverse();",
            "why": "Expected [[\"guest\",\"plain\",0],[\"guest\",\"oak\",4],[\"Ada\",\"oak\",4],[\"Ada\",\"plain\",0]] for [{\"badge\":\"oak\",\"rank\":4},{\"name\":\"Ada\"},{\"badge\":null,\"rank\":0}]. This version returns [[\"Ada\",\"plain\",0],[\"Ada\",\"oak\",4],[\"guest\",\"oak\",4],[\"guest\",\"plain\",0]]."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        7,
        5,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        7,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        5,
        6,
        4,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        5,
        6,
        7,
        4,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        5,
        7,
        4,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        5,
        7,
        6,
        4,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        7,
        4,
        5,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        7,
        5,
        4,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        7,
        5,
        6,
        4,
        8,
        9
      ],
      [
        0,
        1,
        2,
        5,
        3,
        4,
        6,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        5,
        3,
        4,
        7,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        5,
        3,
        6,
        4,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        5,
        3,
        6,
        7,
        4,
        8,
        9
      ],
      [
        0,
        1,
        2,
        5,
        3,
        7,
        4,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        5,
        3,
        7,
        6,
        4,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-cooldown-contracts",
    "revision": 1,
    "title": "The Contract Cooldown",
    "topics": [
      "Binary search",
      "Dynamic programming",
      "Scheduling"
    ],
    "problem": "Choose nonoverlapping contracts for one worker. Each [start, end, profit] has integer start < end and positive profit. After earning profit at end, wait a nonnegative cooldown before starting another contract. Equality is allowed. Return the maximum profit, or zero for no work. Sort a copy by finish and initialize the empty prefix before the loop. For each contract, compute the compatible prefix by binary search, then compare taking and skipping each contract. All arithmetic fits safe integers.",
    "examples": [
      "solve([1,[[4,5,8],[0,3,6],[0,5,12]]]) → 14",
      "solve([3,[]]) → 0"
    ],
    "approach": "The best schedule through a contract either skips it or combines it with an optimal compatible prefix. Sorted finishes let an upper-bound search count all earlier jobs whose cooldown expires in time.",
    "complexity": "O(n log n) time with a comparison sort and O(n) extra space for the sorted copy and prefix table.",
    "lines": [
      "type Contract = [number,number,number];",
      "function solve([gap, jobs]: [number,Contract[]]): number {",
      {
        "correct": "  const sorted = jobs.slice();",
        "why": "Include every candidate while leaving the caller’s array untouched.",
        "wrong": [
          {
            "text": "  const sorted = jobs.slice(1);",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "  const sorted = jobs.slice(0,-1);",
            "why": "Expected 21 for [2,[[0,2,3],[3,4,10],[6,7,7],[9,10,4]]]. This version returns 17."
          },
          {
            "text": "  const sorted = jobs.filter(j => j[0] > 0);",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 8."
          }
        ]
      },
      {
        "correct": "  sorted.sort((a,b) => a[1]-b[1]);",
        "why": "Finish order makes compatible earlier contracts a prefix.",
        "wrong": [
          {
            "text": "  sorted.sort((a,b) => a[0]-b[0]);",
            "why": "Expected 22 for [0,[[1,10,20],[2,3,6],[3,4,7],[4,6,8],[6,8,1]]]. This version returns 36."
          },
          {
            "text": "  sorted.sort((a,b) => b[1]-a[1]);",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "  sorted.sort((a,b) => a[2]-b[2]);",
            "why": "Expected 40 for [0,[[0,1,10],[1,2,4],[2,3,8],[1,5,30],[4,6,1]]]. This version returns 30."
          }
        ]
      },
      {
        "correct": "  const best = [0];",
        "why": "A prefix of length zero earns nothing.",
        "wrong": [
          {
            "text": "  const best = [1];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 15."
          },
          {
            "text": "  const best = [gap];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 15."
          },
          {
            "text": "  const best = [jobs.length];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 17."
          }
        ]
      },
      "  for (const [i, job] of sorted.entries()) {",
      {
        "correct": "    const deadline = job[0]-gap;",
        "why": "A prior job must finish early enough to leave the full cooldown.",
        "wrong": [
          {
            "text": "    const deadline = job[0]+gap;",
            "why": "Expected 21 for [2,[[0,2,3],[3,4,10],[6,7,7],[9,10,4]]]. This version returns 24."
          },
          {
            "text": "    const deadline = job[1]-gap;",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 18."
          },
          {
            "text": "    const deadline = job[0];",
            "why": "Expected 21 for [2,[[0,2,3],[3,4,10],[6,7,7],[9,10,4]]]. This version returns 24."
          }
        ]
      },
      "    let lo = 0, hi = i;",
      "    while (lo < hi) {",
      "      const mid = Math.floor((lo+hi)/2);",
      {
        "correct": "      const end = sorted[mid][1];",
        "why": "Compare the middle contract’s finish with the deadline.",
        "wrong": [
          {
            "text": "      const end = sorted[mid][0];",
            "why": "Expected 40 for [0,[[0,1,10],[1,2,4],[2,3,8],[1,5,30],[4,6,1]]]. This version returns 45."
          },
          {
            "text": "      const end = sorted[mid][2];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "      const end = sorted[lo][1];",
            "why": "Expected 40 for [0,[[0,1,10],[1,2,4],[2,3,8],[1,5,30],[4,6,1]]]. This version returns 44."
          }
        ]
      },
      {
        "correct": "      if (end <= deadline) lo = mid+1;",
        "why": "Equality permits the prior contract and advances past it.",
        "wrong": [
          {
            "text": "      if (end < deadline) lo = mid+1;",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "      if (end >= deadline) lo = mid+1;",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 26."
          },
          {
            "text": "      if (end === deadline) lo = mid+1;",
            "why": "Expected 21 for [2,[[0,2,3],[3,4,10],[6,7,7],[9,10,4]]]. This version returns 17."
          }
        ]
      },
      "      else hi = mid;",
      "    }",
      {
        "correct": "    const take = job[2]+best[lo];",
        "why": "The insertion index counts compatible jobs, matching the prefix table exactly.",
        "wrong": [
          {
            "text": "    const take = job[2]+best[i];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 26."
          },
          {
            "text": "    const take = job[2];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "    const take = job[2]+best[Math.max(0,lo-1)];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          }
        ]
      },
      {
        "correct": "    const skip = best[i];",
        "why": "Skipping preserves the best schedule through every earlier contract.",
        "wrong": [
          {
            "text": "    const skip = best[lo];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "    const skip = best[0];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          },
          {
            "text": "    const skip = best[Math.max(0,i-1)];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          }
        ]
      },
      {
        "correct": "    best.push(Math.max(take,skip));",
        "why": "Taking and skipping are mutually exclusive choices.",
        "wrong": [
          {
            "text": "    best.push(take+skip);",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 32."
          },
          {
            "text": "    best.push(Math.min(take,skip));",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 0."
          },
          {
            "text": "    best.push(take);",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 12."
          }
        ]
      },
      "  }",
      {
        "correct": "  return best[sorted.length];",
        "why": "The final prefix covers every job.",
        "wrong": [
          {
            "text": "  return best[0];",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 0."
          },
          {
            "text": "  return best[Math.max(0,sorted.length-1)];",
            "why": "Expected 21 for [2,[[0,2,3],[3,4,10],[6,7,7],[9,10,4]]]. This version returns 17."
          },
          {
            "text": "  return best.length;",
            "why": "Expected 14 for [1,[[4,5,8],[0,3,6],[0,5,12]]]. This version returns 4."
          }
        ]
      },
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ],
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        0,
        2,
        1,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-retry-transcript",
    "revision": 1,
    "title": "The Retry Transcript",
    "topics": [
      "Promises",
      "Error handling",
      "Backoff"
    ],
    "problem": "Simulate sequential calls with a finite script. A positive integer resolves successfully, a negative integer rejects with its magnitude as the minimum retry delay, and zero throws a permanent error. Return [result or null, attempted start ticks]. Start at tick zero. On transient failure wait the larger of the server minimum and the current local delay. Double only the local delay after scheduling, capping it at cap. The initial delay is 1 and cap is at least 1. Use safe integer arithmetic. Record each tick before awaiting its call.",
    "examples": [
      "await solve([4,[-7,-1,5]]) → [5,[0,7,9]]",
      "await solve([2,[-1,0,9]]) → [null,[0,1]]"
    ],
    "approach": "Await inside the try block to observe rejected promises there. A caught value starts as unknown, so isolate numeric retry requests. A server minimum can exceed the local cap and does not change the local exponential sequence.",
    "complexity": "O(a) work and result space for a attempted calls. Only one call is outstanding at a time.",
    "lines": [
      "async function solve([cap, script]: [number,number[]]): Promise<[number|null,number[]]> {",
      "  async function call(step: number) {",
      "    if (step === 0) throw new Error(\"permanent\");",
      {
        "correct": "    if (step < 0) throw -step;",
        "why": "Expose the positive server minimum without applying the local cap.",
        "wrong": [
          {
            "text": "    if (step < 0) throw step;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,1,3]]."
          },
          {
            "text": "    if (step < 0) throw 1;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,1,3]]."
          },
          {
            "text": "    if (step < 0) throw Math.min(cap,-step);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,4,6]]."
          }
        ]
      },
      "    return step;",
      "  }",
      {
        "correct": "  let now = 0, delay = 1;",
        "why": "The first local interval is one tick regardless of cap.",
        "wrong": [
          {
            "text": "  let now = 0, delay = cap;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,7,11]]."
          },
          {
            "text": "  let now = 0, delay = 2;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,7,11]]."
          },
          {
            "text": "  let now = 0, delay = 0;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,7,8]]."
          }
        ]
      },
      "  const ticks: number[] = [];",
      {
        "correct": "  for (const step of script) {",
        "why": "Consume the finite script in order until the first terminal outcome.",
        "wrong": [
          {
            "text": "  for (const step of script.slice(1)) {",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,1]]."
          },
          {
            "text": "  for (const step of script.filter(Boolean)) {",
            "why": "Expected [null,[0,1]] for [2,[-1,0,9]]. This version returns [9,[0,1]]."
          },
          {
            "text": "  for (const step of script.slice(0,2)) {",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [null,[0,7]]."
          }
        ]
      },
      {
        "correct": "    ticks.push(now);",
        "why": "Record the actual start, including the first attempt at tick zero.",
        "wrong": [
          {
            "text": "    ticks.push(delay);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[1,2,4]]."
          },
          {
            "text": "    ticks.unshift(now);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[9,7,0]]."
          },
          {
            "text": "    ticks.push(now+delay);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[1,9,13]]."
          }
        ]
      },
      "    try {",
      {
        "correct": "      const value = await call(step);",
        "why": "Awaiting here sends a rejection to this catch block.",
        "wrong": [
          {
            "text": "      const value = call(step);",
            "why": "TypeScript rejects this line with TS2322. Type 'Promise<number>' is not assignable to type 'number'."
          },
          {
            "text": "      const value = await call(Math.abs(step));",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [7,[0]]."
          },
          {
            "text": "      const value = await call(script[0]);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [null,[0,7,14]]."
          }
        ]
      },
      {
        "correct": "      return [value,ticks];",
        "why": "The first successful result terminates the sequence.",
        "wrong": [
          {
            "text": "      return [step+1,ticks];",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [6,[0,7,9]]."
          },
          {
            "text": "      return [null,ticks];",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [null,[0,7,9]]."
          },
          {
            "text": "      return [value,ticks.slice(0,-1)];",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,7]]."
          }
        ]
      },
      "    } catch (error) {",
      {
        "correct": "      if (typeof error !== \"number\") break;",
        "why": "A nonnumeric failure is terminal. The numeric branch can safely perform arithmetic.",
        "wrong": [
          {
            "text": "      if (error instanceof Error) break;",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'unknown' is not assignable to parameter of type 'number'."
          },
          {
            "text": "      if (typeof error === \"number\") break;",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'unknown' is not assignable to parameter of type 'number'."
          },
          {
            "text": "      if (typeof error !== \"number\" || error > cap) break;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [null,[0]]."
          }
        ]
      },
      {
        "correct": "      now += Math.max(delay,error);",
        "why": "Honor both lower bounds even when the server asks for more than the local cap.",
        "wrong": [
          {
            "text": "      now += Math.min(delay,error);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,1,2]]."
          },
          {
            "text": "      now += delay + error;",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,8,11]]."
          },
          {
            "text": "      now += Math.min(cap,Math.max(delay,error));",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,4,6]]."
          }
        ]
      },
      {
        "correct": "      delay = Math.min(cap,delay*2);",
        "why": "Grow the local sequence independently of the server suggestion.",
        "wrong": [
          {
            "text": "      delay = Math.min(cap,Math.max(delay,error)*2);",
            "why": "Expected [5,[0,7,9]] for [4,[-7,-1,5]]. This version returns [5,[0,7,11]]."
          },
          {
            "text": "      delay = delay*2;",
            "why": "Expected [8,[0,1,3,6,9]] for [3,[-1,-1,-1,-1,8]]. This version returns [8,[0,1,3,7,15]]."
          },
          {
            "text": "      delay = Math.min(cap,delay+1);",
            "why": "Expected [null,[0,1,3,7]] for [8,[-1,-1,-1,-1]]. This version returns [null,[0,1,3,6]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [null,ticks];",
        "why": "Exhaustion and permanent failure share a null result. No additional call starts.",
        "wrong": [
          {
            "text": "  return [0,ticks];",
            "why": "Expected [null,[0,1]] for [2,[-1,0,9]]. This version returns [0,[0,1]]."
          },
          {
            "text": "  return [null,ticks.slice(1)];",
            "why": "Expected [null,[0,1]] for [2,[-1,0,9]]. This version returns [null,[1]]."
          },
          {
            "text": "  return [null,[...ticks,now]];",
            "why": "Expected [null,[0,1]] for [2,[-1,0,9]]. This version returns [null,[0,1,1]]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-revision-inbox",
    "revision": 1,
    "title": "The Revision Inbox",
    "topics": [
      "Event sourcing",
      "Deduplication",
      "Type guards",
      "Narrowing"
    ],
    "problem": "Metadata is [tenant, revision] with nonnegative integer revisions. Publish only the highest revision for each tenant. Last arrival wins equal revisions. Emit winners in their actual arrival order. Keep a tenant-to-row map, compare the prior revision before updating, then sort the winning row indexes. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Read unknown JSON. Accept a non-array object with an own amount field containing a positive safe integer. Return that amount or null on rejection.",
    "examples": [
      "await solve([[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]) → [[1,null],[2,null]]",
      "await solve([[[\"u\",0],{\"amount\":1}],[[\"v\",0],{\"amount\":\"2\"}],[[\"u\",1],null]]) → [[1,null],[2,null]]"
    ],
    "approach": "A Map replacement preserves the key’s insertion position. Sorting stored indexes restores the arrival order of the winning revisions. For each accepted payload, apply this rule. Narrow one property at a time. The in check narrows the object type, and the own-property test excludes inherited fields.",
    "complexity": "For n rows, routing takes expected O(n log n) time with comparison sorting and O(n) space. Add the following cost per evaluated payload. O(1) time and space for a fixed field name on ordinary JSON.",
    "lines": [
      "function evaluate(value: unknown): number | null {",
      {
        "correct": "  if (typeof value !== \"object\" || !value || Array.isArray(value)) return null;",
        "why": "Null has object type, so reject it explicitly along with arrays and primitives.",
        "wrong": [
          {
            "text": "  if (typeof value !== \"object\") return null;",
            "why": "TypeScript rejects this line with TS18047. 'value' is possibly 'null'."
          },
          {
            "text": "  if (!value) return null;",
            "why": "TypeScript rejects this line with TS2638. Type '{}' may represent a primitive value, which is not permitted as the right operand of the 'in' operator."
          },
          {
            "text": "  if (typeof value !== \"object\" || !value || !Array.isArray(value)) return null;",
            "why": "Expected [[0,1]] for [[[\"A\",5],{\"amount\":1}],[[\"A\",2],{\"amount\":\"2\"}]]. This version returns [[0,null]]."
          }
        ]
      },
      {
        "correct": "  if (!(\"amount\" in value) || !Object.hasOwn(value, \"amount\")) return null;",
        "why": "Require the field on the object itself and narrow its shape for the compiler.",
        "wrong": [
          {
            "text": "  if (!Object.hasOwn(value, \"amount\")) return null;",
            "why": "TypeScript rejects this line with TS2339. Property 'amount' does not exist on type 'object'."
          },
          {
            "text": "  if (!(\"amount\" in value) || Object.hasOwn(value, \"amount\")) return null;",
            "why": "Expected [[0,1]] for [[[\"A\",5],{\"amount\":1}],[[\"A\",2],{\"amount\":\"2\"}]]. This version returns [[0,null]]."
          },
          {
            "text": "  if (!(\"amount\" in value) || !(\"total\" in value)) return null;",
            "why": "Expected [[0,1]] for [[[\"A\",5],{\"amount\":1}],[[\"A\",2],{\"amount\":\"2\"}]]. This version returns [[0,null]]."
          }
        ]
      },
      "  const n = value.amount;",
      {
        "correct": "  if (typeof n !== \"number\") return null;",
        "why": "Only primitive numbers can cross this boundary.",
        "wrong": [
          {
            "text": "  if (typeof n === \"number\") return null;",
            "why": "TypeScript rejects this line with TS2322. Type 'unknown' is not assignable to type 'number | null'."
          },
          {
            "text": "  if (!n) return null;",
            "why": "TypeScript rejects this line with TS2322. Type '{}' is not assignable to type 'number'."
          },
          {
            "text": "  if (typeof n !== \"number\" || n === 1) return null;",
            "why": "Expected [[0,1]] for [[[\"A\",5],{\"amount\":1}],[[\"A\",2],{\"amount\":\"2\"}]]. This version returns [[0,null]]."
          }
        ]
      },
      {
        "correct": "  if (!Number.isSafeInteger(n)) return null;",
        "why": "Reject fractional or potentially imprecise integer values.",
        "wrong": [
          {
            "text": "  if (!Number.isInteger(n)) return null;",
            "why": "Expected [[0,null]] for [[[\"a\",1],{\"amount\":9007199254740992}]]. This version returns [[0,9007199254740992]]."
          },
          {
            "text": "  if (!Number.isFinite(n)) return null;",
            "why": "Expected [[0,null]] for [[[\"a\",1],{\"amount\":1.2}]]. This version returns [[0,1.2]]."
          },
          {
            "text": "  if (Number.isSafeInteger(n)) return null;",
            "why": "Expected [[0,1]] for [[[\"A\",5],{\"amount\":1}],[[\"A\",2],{\"amount\":\"2\"}]]. This version returns [[0,null]]."
          }
        ]
      },
      {
        "correct": "  return n > 0 ? n : null;",
        "why": "The smallest admissible amount is one.",
        "wrong": [
          {
            "text": "  return n >= 0 ? n : null;",
            "why": "Expected [[0,null]] for [[[\"a\",1],{\"amount\":0}]]. This version returns [[0,0]]."
          },
          {
            "text": "  return n > 1 ? n : null;",
            "why": "Expected [[0,1]] for [[[\"A\",5],{\"amount\":1}],[[\"A\",2],{\"amount\":\"2\"}]]. This version returns [[0,null]]."
          },
          {
            "text": "  return Math.abs(n);",
            "why": "Expected [[0,null]] for [[[\"a\",1],{\"amount\":0}]]. This version returns [[0,0]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[string,number],Payload][]): Promise<Output> {",
      "  const latest = new Map<string,number>();",
      "  for (const [i,[[tenant,revision]]] of rows.entries()) {",
      {
        "correct": "    const prior = latest.get(tenant);",
        "why": "The tenant identifies the previous winner.",
        "wrong": [
          {
            "text": "    const prior = latest.get(tenant.toLowerCase());",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[1,null],[3,null]]."
          },
          {
            "text": "    const prior = latest.get(String(i));",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[1,null],[3,null]]."
          },
          {
            "text": "    const prior = latest.get(String(revision));",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[1,null],[3,null]]."
          }
        ]
      },
      {
        "correct": "    if (prior !== undefined && rows[prior][0][1] > revision) continue;",
        "why": "Strict comparison lets equal revisions replace the earlier row.",
        "wrong": [
          {
            "text": "    if (prior !== undefined && rows[prior][0][1] >= revision) continue;",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[0,1],[1,null]]."
          },
          {
            "text": "    if (prior !== undefined && rows[prior][0][1] < revision) continue;",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[1,null],[3,null]]."
          },
          {
            "text": "    if (prior !== undefined && prior > revision) continue;",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[1,null],[3,null]]."
          }
        ]
      },
      {
        "correct": "    latest.set(tenant, i);",
        "why": "Store the winning row index so its payload remains available.",
        "wrong": [
          {
            "text": "    latest.set(tenant, revision);",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version throws TypeError."
          },
          {
            "text": "    latest.set(tenant, 0);",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[0,1],[0,1]]."
          },
          {
            "text": "    latest.set(tenant, prior ?? i);",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[0,1],[1,null]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  const chosen = [...latest.values()];",
        "why": "Values hold the selected indexes, one per tenant.",
        "wrong": [
          {
            "text": "  const chosen = [...latest.values()].slice(1);",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[1,null]]."
          },
          {
            "text": "  const chosen = [...rows.keys()];",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[0,1],[1,null],[2,null],[3,null]]."
          },
          {
            "text": "  const chosen = [...latest.keys()].map(Number);",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version throws TypeError."
          }
        ]
      },
      "  const out: Output = [];",
      {
        "correct": "  for (const i of chosen.sort((a,b)=>a-b)) {",
        "why": "Index order reconstructs arrival order after replacements.",
        "wrong": [
          {
            "text": "  for (const i of chosen.sort((a,b)=>b-a)) {",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[2,null],[1,null]]."
          },
          {
            "text": "  for (const i of chosen.sort(()=>0)) {",
            "why": "Expected [[1,null],[2,null]] for [[[\"A\",4],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}],[[\"A\",4],null],[[\"A\",2],[]]]. This version returns [[2,null],[1,null]]."
          },
          {
            "text": "  for (const i of chosen.sort((a,b)=>rows[a][0][1]-rows[b][0][1])) {",
            "why": "Expected [[0,1],[1,null]] for [[[\"a\",2],{\"amount\":1}],[[\"b\",1],{\"amount\":\"2\"}]]. This version returns [[1,null],[0,1]]."
          }
        ]
      },
      "    out.push([i,await evaluate(rows[i][1])]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-dead-letter",
    "revision": 1,
    "title": "Last Chance Queue",
    "topics": [
      "Retries",
      "State machines",
      "Exponential backoff"
    ],
    "problem": "Metadata is [id, state] with state retry, ok or fatal. Process in arrival order. Ignore all events for a closed ID. Computing a tentative count before the closed check is fine. An ok closes silently. A fatal event or third retry closes the ID and dispatches that row to the dead-letter queue. Count only retry events. Record the count before checking terminal status. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. For a zero-based attempt, compute a power-of-two factor, multiply by the positive base delay, cap at maxDelay, add signed jitter, then clamp the result to [0,maxDelay]. Attempts are 0 through 15. All times are small integers.",
    "examples": [
      "await solve([[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]) → [[3,4]]",
      "await solve([[[\"x\",\"ok\"],[3,5,30,-3]],[[\"x\",\"fatal\"],[0,5,30,-8]]]) → []"
    ],
    "approach": "A closed-ID set prevents duplicate terminal work. Keep independent retry counts so interleaved tasks cannot spend one another’s budgets. For each accepted payload, apply this rule. Cap before applying jitter so a negative adjustment can still shorten a saturated retry. Clamp again to enforce the final deadline bounds.",
    "complexity": "For n rows, routing takes expected O(n) time and O(n) space. Add the following cost per evaluated payload. O(1) time and space.",
    "lines": [
      "function evaluate([attempt,base,maxDelay,jitter]: number[]): number {",
      {
        "correct": "  const factor = 2 ** attempt;",
        "why": "Attempt zero uses a factor of one.",
        "wrong": [
          {
            "text": "  const factor = 2 * attempt;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,1]]."
          },
          {
            "text": "  const factor = 2 ** (attempt+1);",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,7]]."
          },
          {
            "text": "  const factor = attempt+1;",
            "why": "Expected [[0,27],[1,0]] for [[[\"x\",\"fatal\"],[3,5,30,-3]],[[\"y\",\"fatal\"],[0,5,30,-8]]]. This version returns [[0,17],[1,0]]."
          }
        ]
      },
      {
        "correct": "  const raw = base * factor;",
        "why": "Scale the base multiplicatively.",
        "wrong": [
          {
            "text": "  const raw = base + factor;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,5]]."
          },
          {
            "text": "  const raw = factor;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,2]]."
          },
          {
            "text": "  const raw = base ** factor;",
            "why": "Expected [[0,16]] for [[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[0,50]]."
          }
        ]
      },
      {
        "correct": "  const capped = Math.min(maxDelay,raw);",
        "why": "Limit the delay before jitter.",
        "wrong": [
          {
            "text": "  const capped = raw;",
            "why": "Expected [[0,27],[1,0]] for [[[\"x\",\"fatal\"],[3,5,30,-3]],[[\"y\",\"fatal\"],[0,5,30,-8]]]. This version returns [[0,30],[1,0]]."
          },
          {
            "text": "  const capped = Math.max(maxDelay,raw);",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,20]]."
          },
          {
            "text": "  const capped = Math.min(maxDelay,base);",
            "why": "Expected [[0,27],[1,0]] for [[[\"x\",\"fatal\"],[3,5,30,-3]],[[\"y\",\"fatal\"],[0,5,30,-8]]]. This version returns [[0,2],[1,0]]."
          }
        ]
      },
      {
        "correct": "  const adjusted = capped + jitter;",
        "why": "Add the signed adjustment to the capped delay.",
        "wrong": [
          {
            "text": "  const adjusted = capped - jitter;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,2]]."
          },
          {
            "text": "  const adjusted = capped;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,3]]."
          },
          {
            "text": "  const adjusted = capped + Math.abs(jitter);",
            "why": "Expected [[0,27],[1,0]] for [[[\"x\",\"fatal\"],[3,5,30,-3]],[[\"y\",\"fatal\"],[0,5,30,-8]]]. This version returns [[0,30],[1,13]]."
          }
        ]
      },
      {
        "correct": "  return Math.max(0,Math.min(maxDelay,adjusted));",
        "why": "Enforce both lower and upper bounds on the adjusted result.",
        "wrong": [
          {
            "text": "  return Math.min(maxDelay,adjusted);",
            "why": "Expected [[0,27],[1,0]] for [[[\"x\",\"fatal\"],[3,5,30,-3]],[[\"y\",\"fatal\"],[0,5,30,-8]]]. This version returns [[0,27],[1,-3]]."
          },
          {
            "text": "  return Math.max(0,adjusted);",
            "why": "Expected [[2,20]] for [[[\"t\",\"retry\"],[3,5,30,-3]],[[\"t\",\"retry\"],[0,5,30,-8]],[[\"t\",\"retry\"],[2,3,20,10]]]. This version returns [[2,22]]."
          },
          {
            "text": "  return adjusted;",
            "why": "Expected [[0,27],[1,0]] for [[[\"x\",\"fatal\"],[3,5,30,-3]],[[\"y\",\"fatal\"],[0,5,30,-8]]]. This version returns [[0,27],[1,-3]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "type Status = \"ok\" | \"retry\" | \"fatal\";",
      "async function solve(rows: [[string,Status],Payload][]): Promise<Output> {",
      "  const closed = new Set<string>(), attempts = new Map<string,number>();",
      "  const out: Output = [];",
      "  for (const [i,[[id,status],payload]] of rows.entries()) {",
      {
        "correct": "    if (closed.has(id)) continue;",
        "why": "A terminal event seals only its own ID.",
        "wrong": [
          {
            "text": "    if (!closed.has(id)) continue;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns []."
          },
          {
            "text": "    if (closed.size > 0) continue;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns []."
          },
          {
            "text": "    if (attempts.has(id)) continue;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    const n = (attempts.get(id) ?? 0) + Number(status===\"retry\");",
        "why": "Only a retry increases this ID’s count.",
        "wrong": [
          {
            "text": "    const n = attempts.size+1;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[2,20]]."
          },
          {
            "text": "    const n = i+1;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[2,20]]."
          },
          {
            "text": "    const n = attempts.get(id) ?? 0;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[4,16]]."
          }
        ]
      },
      "    attempts.set(id,n);",
      {
        "correct": "    if (status===\"retry\" && n<3) continue;",
        "why": "A retry remains pending through the second attempt.",
        "wrong": [
          {
            "text": "    if (status===\"retry\" && n<=3) continue;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[4,16]]."
          },
          {
            "text": "    if (status===\"retry\" && n<2) continue;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[2,20]]."
          },
          {
            "text": "    if (status===\"retry\") continue;",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[4,16]]."
          }
        ]
      },
      {
        "correct": "    closed.add(id);",
        "why": "Remember the terminal ID before examining later events.",
        "wrong": [
          {
            "text": "    closed.add(String(i));",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,4],[4,16]]."
          },
          {
            "text": "    closed.add(status);",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,4],[4,16]]."
          },
          {
            "text": "    closed.add(id.toUpperCase());",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[3,4],[4,16]]."
          }
        ]
      },
      {
        "correct": "    if (status!==\"ok\") out.push([i,await evaluate(payload)]);",
        "why": "Only failures enter the dead-letter queue.",
        "wrong": [
          {
            "text": "    if (status===\"fatal\") out.push([i,await evaluate(payload)]);",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns []."
          },
          {
            "text": "    if (status!==\"retry\") out.push([i,await evaluate(payload)]);",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[1,0]]."
          },
          {
            "text": "    if (status===\"ok\") out.push([i,await evaluate(payload)]);",
            "why": "Expected [[3,4]] for [[[\"x\",\"retry\"],[3,5,30,-3]],[[\"y\",\"ok\"],[0,5,30,-8]],[[\"x\",\"retry\"],[2,3,20,10]],[[\"x\",\"retry\"],[0,3,20,1]],[[\"x\",\"fatal\"],[3,2,50,0]]]. This version returns [[1,0]]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9,
        8
      ],
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5,
        7,
        9,
        8
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-sensor-shards",
    "revision": 1,
    "title": "Fair Sensor Polling",
    "topics": [
      "Queues",
      "Scheduling",
      "Sorting",
      "Arithmetic"
    ],
    "problem": "Metadata is a shard name. Poll one pending row from each shard per round, visiting shards in first-seen order and preserving FIFO order inside each shard. Build shard queues of row indexes, then traverse by round number. Stop after n rounds at the latest. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Compute the median of a nonempty integer array. Sort a copy numerically, then locate the two middle indices, read their sum and divide it by two. Either index may be computed first.",
    "examples": [
      "await solve([[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]) → [[0,2],[2,1],[3,1.5],[1,0],[4,2]]",
      "await solve([]) → []"
    ],
    "approach": "Partitioning by shard prevents a busy channel from monopolizing the first round. A Map preserves discovery order. For each accepted payload, apply this rule. For odd lengths the two indices coincide, so the same formula covers both parities.",
    "complexity": "For n rows, routing takes O(nk) time and O(n) space with k shards and expected constant-time lookups. Add the following cost per evaluated payload. O(n log n) with a comparison sort, O(n) space.",
    "lines": [
      "function evaluate(xs: number[]): number {",
      {
        "correct": "  const sorted = [...xs].sort((a,b)=>a-b);",
        "why": "Numeric comparisons put negatives and multi-digit entries in value order.",
        "wrong": [
          {
            "text": "  const sorted = [...xs].sort();",
            "why": "Expected [[0,3]] for [[\"A\",[10,2,3]]]. This version returns [[0,2]]."
          },
          {
            "text": "  const sorted = [...xs];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,4],[2,1],[3,1.5],[1,0],[4,1]]."
          },
          {
            "text": "  const sorted = [...xs].sort((a,b)=>Math.abs(a)-Math.abs(b));",
            "why": "Expected [[0,5]] for [[\"A\",[5,-5,5]]]. This version returns [[0,-5]]."
          }
        ]
      },
      {
        "correct": "  const left = Math.floor((sorted.length-1)/2);",
        "why": "The lower middle index rounds down after subtracting one.",
        "wrong": [
          {
            "text": "  const left = Math.floor(sorted.length/2);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[2,1],[3,2],[1,0],[4,2]]."
          },
          {
            "text": "  const left = 0;",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,0.5],[2,1],[3,1.5],[1,0],[4,1.5]]."
          },
          {
            "text": "  const left = Math.floor((sorted.length-2)/2);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,1],[2,NaN],[3,1.5],[1,NaN],[4,1.5]]."
          }
        ]
      },
      {
        "correct": "  const right = Math.floor(sorted.length/2);",
        "why": "The upper middle index rounds down from half the length.",
        "wrong": [
          {
            "text": "  const right = Math.floor(sorted.length/3);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,1],[2,1],[3,1],[1,0],[4,2]]."
          },
          {
            "text": "  const right = sorted.length-1;",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,3],[2,1],[3,1.5],[1,0],[4,2.5]]."
          },
          {
            "text": "  const right = Math.ceil(sorted.length/2);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,3],[2,NaN],[3,1.5],[1,NaN],[4,2.5]]."
          }
        ]
      },
      {
        "correct": "  const total = sorted[left]+sorted[right];",
        "why": "Average the values at these positions.",
        "wrong": [
          {
            "text": "  const total = left+right;",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[2,0],[3,0.5],[1,0],[4,1]]."
          },
          {
            "text": "  const total = sorted[left]*sorted[right];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[2,0.5],[3,1],[1,0],[4,2]]."
          },
          {
            "text": "  const total = sorted[right]-sorted[left];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,0],[2,0],[3,0.5],[1,0],[4,0]]."
          }
        ]
      },
      {
        "correct": "  return total/2;",
        "why": "Division by two retains half-integer medians.",
        "wrong": [
          {
            "text": "  return Math.floor(total/2);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[2,1],[3,1],[1,0],[4,2]]."
          },
          {
            "text": "  return total;",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,4],[2,2],[3,3],[1,0],[4,4]]."
          },
          {
            "text": "  return Math.abs(total/2);",
            "why": "Expected [[0,-3]] for [[\"A\",[-3,-2,-4]]]. This version returns [[0,3]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [string,Payload][]): Promise<Output> {",
      "  const groups = new Map<string,number[]>();",
      "  for (const [i,[name]] of rows.entries()) {",
      {
        "correct": "    const bucket = groups.get(name) ?? [];",
        "why": "Recover this exact shard’s queue or start an empty one.",
        "wrong": [
          {
            "text": "    const bucket = groups.get(name.toLowerCase()) ?? [];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[1,0],[2,1],[3,1.5],[4,2]]."
          },
          {
            "text": "    const bucket = [i];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[1,0],[4,2],[3,1.5],[1,0],[4,2],[3,1.5]]."
          },
          {
            "text": "    const bucket = groups.get(String(i)) ?? [];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[1,0],[4,2],[3,1.5]]."
          }
        ]
      },
      {
        "correct": "    bucket.push(i);",
        "why": "Appending preserves FIFO and keeps original positions.",
        "wrong": [
          {
            "text": "    bucket.unshift(i);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[1,0],[4,2],[3,1.5],[0,2],[2,1]]."
          },
          {
            "text": "    bucket.push(0);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[0,2],[0,2],[0,2],[0,2]]."
          },
          {
            "text": "    bucket.push(bucket.length);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[0,2],[0,2],[1,0],[1,0]]."
          }
        ]
      },
      "    groups.set(name,bucket);",
      "  }",
      "  const out: Output = [];",
      "  for (let round=0; round<rows.length; round++) {",
      {
        "correct": "    for (const bucket of groups.values()) {",
        "why": "Map iteration visits every shard in first-seen order.",
        "wrong": [
          {
            "text": "    for (const bucket of [...groups.values()].reverse()) {",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[3,1.5],[2,1],[0,2],[4,2],[1,0]]."
          },
          {
            "text": "    for (const bucket of [...groups.values()].slice(1)) {",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[2,1],[3,1.5],[4,2]]."
          },
          {
            "text": "    for (const bucket of [...groups.values()].slice(0,1)) {",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[1,0]]."
          }
        ]
      },
      {
        "correct": "      const i = bucket[round];",
        "why": "The round selects the same queue offset within each shard.",
        "wrong": [
          {
            "text": "      const i = bucket[0];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[2,1],[3,1.5],[0,2],[2,1],[3,1.5],[0,2],[2,1],[3,1.5],[0,2],[2,1],[3,1.5],[0,2],[2,1],[3,1.5]]."
          },
          {
            "text": "      const i = bucket[round+1];",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[1,0],[4,2]]."
          },
          {
            "text": "      const i = bucket.at(-1);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[1,0],[4,2],[3,1.5],[1,0],[4,2],[3,1.5],[1,0],[4,2],[3,1.5],[1,0],[4,2],[3,1.5],[1,0],[4,2],[3,1.5]]."
          }
        ]
      },
      {
        "correct": "      if (i!==undefined) out.push([i!,await evaluate(rows[i!][1])]);",
        "why": "A missing offset is undefined and index zero is valid.",
        "wrong": [
          {
            "text": "      if (i!>0) out.push([i!,await evaluate(rows[i!][1])]);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[2,1],[3,1.5],[1,0],[4,2]]."
          },
          {
            "text": "      if (i===0) out.push([i!,await evaluate(rows[i!][1])]);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2]]."
          },
          {
            "text": "      if (i!==undefined && round===0) out.push([i!,await evaluate(rows[i!][1])]);",
            "why": "Expected [[0,2],[2,1],[3,1.5],[1,0],[4,2]] for [[\"A\",[4,2,4,-1,0]],[\"A\",[0]],[\"b\",[1]],[\"C\",[1,2]],[\"b\",[2,1,3]]]. This version returns [[0,2],[2,1],[3,1.5]]."
          }
        ]
      },
      "    }",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-fenced-owner",
    "revision": 1,
    "title": "Fencing Tokens",
    "topics": [
      "Concurrency",
      "Monotonicity",
      "Records",
      "State machines"
    ],
    "problem": "Metadata is [resource, fencingToken, sequence]. All numbers are nonnegative. For each resource accept only strictly increasing lexicographic pairs. A newer token resets the sequence constraint. Emit accepted rows in arrival order. Read both previous fields in either order. Update the remembered pair only after accepting the new one. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Given [revision,value] events with nonnegative integer revisions, return the value of the first event at the highest revision, or null for an empty stream.",
    "examples": [
      "await solve([[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]) → [[0,8],[1,null]]",
      "await solve([[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]) → [[0,8],[2,0]]"
    ],
    "approach": "A generation distinguishes a newly elected owner from a delayed old owner. Sequence numbers break ties only inside the same generation. For each accepted payload, apply this rule. Require strictly newer revisions. The first event at any revision wins ties.",
    "complexity": "For n rows, routing takes expected O(n) time and O(n) space. Add the following cost per evaluated payload. O(n) time and O(1) space.",
    "lines": [
      "function evaluate(events: number[][]): number | null {",
      {
        "correct": "  let latest = -1;",
        "why": "The sentinel must precede revision zero.",
        "wrong": [
          {
            "text": "  let latest = 0;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8],[2,null]]."
          },
          {
            "text": "  let latest = 1;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,null],[1,null]]."
          },
          {
            "text": "  let latest = events.length;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,null],[1,null]]."
          }
        ]
      },
      {
        "correct": "  let value: number | null = null;",
        "why": "No observed event has a value yet.",
        "wrong": [
          {
            "text": "  let value: number | null = 0;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,0]]."
          },
          {
            "text": "  let value: number | null = -1;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,-1]]."
          },
          {
            "text": "  let value: number | null = events.length;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,0]]."
          }
        ]
      },
      "  for (const [rev, next] of events) {",
      {
        "correct": "    if (rev <= latest) continue;",
        "why": "Skip equal revisions as well as older revisions.",
        "wrong": [
          {
            "text": "    if (rev < latest) continue;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,9],[1,null]]."
          },
          {
            "text": "    if (rev >= latest) continue;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,null],[1,null]]."
          },
          {
            "text": "    if (rev === latest) continue;",
            "why": "Expected [[0,10]] for [[[\"x\",1,2],[[4,10],[2,3]]]]. This version returns [[0,3]]."
          }
        ]
      },
      {
        "correct": "    latest = rev;",
        "why": "Remember the revision of this accepted event.",
        "wrong": [
          {
            "text": "    latest = next;",
            "why": "Expected [[0,9]] for [[[\"x\",1,2],[[0,8],[1,9]]]]. This version returns [[0,8]]."
          },
          {
            "text": "    latest = latest+1;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,9],[1,null]]."
          },
          {
            "text": "    latest = rev+2;",
            "why": "Expected [[0,9]] for [[[\"x\",1,2],[[0,8],[1,9]]]]. This version returns [[0,8]]."
          }
        ]
      },
      {
        "correct": "    value = next;",
        "why": "Store even a zero payload unchanged.",
        "wrong": [
          {
            "text": "    value = rev;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,1],[1,null]]."
          },
          {
            "text": "    value = value ?? next;",
            "why": "Expected [[0,9]] for [[[\"x\",1,2],[[0,8],[1,9]]]]. This version returns [[0,8]]."
          },
          {
            "text": "    value = next || null;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8],[2,null]]."
          }
        ]
      },
      "  }",
      "  return value;",
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[string,number,number],Payload][]): Promise<Output> {",
      "  const seen = new Map<string,[number,number]>();",
      "  const out: Output = [];",
      "  for (const [i,[[key,token,seq],payload]] of rows.entries()) {",
      {
        "correct": "    const previous = seen.get(key);",
        "why": "Look up the last accepted pair for this resource.",
        "wrong": [
          {
            "text": "    const previous = seen.get(key.toLowerCase());",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          },
          {
            "text": "    const previous = seen.get(String(i));",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          },
          {
            "text": "    const previous = seen.get(String(seq));",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          }
        ]
      },
      {
        "correct": "    const t = previous?.[0] ?? -1;",
        "why": "A sentinel below every valid token permits the first event.",
        "wrong": [
          {
            "text": "    const t = previous?.[1] ?? -1;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8]]."
          },
          {
            "text": "    const t = previous?.[0] ?? 1;",
            "why": "Expected [[0,8],[1,null]] for [[[\"a\",0,0],[[1,8],[1,9]]],[[\"b\",0,0],[]]]. This version returns []."
          },
          {
            "text": "    const t = -1;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          }
        ]
      },
      {
        "correct": "    const s = previous?.[1] ?? -1;",
        "why": "Read the sequence from the second field with a negative sentinel.",
        "wrong": [
          {
            "text": "    const s = previous?.[0] ?? -1;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          },
          {
            "text": "    const s = (previous?.[1] ?? -1)*2;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8]]."
          },
          {
            "text": "    const s = -1;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          }
        ]
      },
      {
        "correct": "    if (token<t || (token===t && seq<=s)) continue;",
        "why": "Only a tied generation needs a strict sequence comparison.",
        "wrong": [
          {
            "text": "    if (token<t || seq<=s) continue;",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[2,0]]."
          },
          {
            "text": "    if (token<t || (token===t && seq<s)) continue;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          },
          {
            "text": "    if (token<=t) continue;",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8]]."
          }
        ]
      },
      {
        "correct": "    seen.set(key,[token,seq]);",
        "why": "The next comparison needs both fields of this accepted pair.",
        "wrong": [
          {
            "text": "    seen.set(key,[seq,token]);",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8]]."
          },
          {
            "text": "    seen.set(key,[token,0]);",
            "why": "Expected [[0,8],[2,0]] for [[[\"X\",1,4],[[1,8],[1,9]]],[[\"X\",1,4],[]],[[\"X\",1,5],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          },
          {
            "text": "    seen.set(key,[0,seq]);",
            "why": "Expected [[0,8],[1,null]] for [[[\"X\",2,4],[[1,8],[1,9]]],[[\"X\",3,0],[]],[[\"X\",2,9],[[0,0]]]]. This version returns [[0,8],[1,null],[2,0]]."
          }
        ]
      },
      "    out.push([i,await evaluate(payload)]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ],
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        1,
        0,
        2,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ],
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6,
        7,
        8,
        9
      ],
      [
        0,
        1,
        2,
        4,
        3,
        5,
        7,
        6,
        8,
        9
      ],
      [
        1,
        0,
        2,
        4,
        3,
        5,
        6,
        7,
        8,
        9
      ],
      [
        1,
        0,
        2,
        4,
        3,
        5,
        7,
        6,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-mirror-commit",
    "revision": 1,
    "title": "Two Mirror Commit",
    "topics": [
      "Coordination",
      "Quorums",
      "Strings",
      "Search"
    ],
    "problem": "Metadata is [key, mirror], where mirror is 0 or 1. Publish exactly the row that first brings each key to two distinct mirrors, preserving arrival order. Read the current mask and derive the mirror bit in either order. Compute the updated mask, persist it, then test the transition. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Find the longest shared prefix of two ASCII strings. Return an empty string if they share no initial characters.",
    "examples": [
      "await solve([[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]) → [[1,\"ab\"]]",
      "await solve([[[\"y\",1],[\"castle\",\"cast\"]],[[\"y\",1],[\"aby\",\"abz\"]],[[\"y\",0],[\"\",\"a\"]]]) → [[2,\"\"]]"
    ],
    "approach": "A two-bit mask makes repeated acknowledgments idempotent. Detect the transition into the full mask to publish only once. For each accepted payload, apply this rule. Every position before the counter has matched. One mismatch rules out all longer prefixes.",
    "complexity": "For n rows, routing takes expected O(n) time and O(n) space. Add the following cost per evaluated payload. O(min(n,m)) time and O(1) auxiliary space excluding output.",
    "lines": [
      "function evaluate([a,b]: string[]): string {",
      {
        "correct": "  const limit = Math.min(a.length,b.length);",
        "why": "Stop at the shorter length.",
        "wrong": [
          {
            "text": "  const limit = Math.min(a.length,b.length)-1;",
            "why": "Expected [[1,\"cast\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"castle\",\"cast\"]]]. This version returns [[1,\"cas\"]]."
          },
          {
            "text": "  const limit = Number(a.length>0);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"a\"]]."
          },
          {
            "text": "  const limit = Math.floor(Math.min(a.length,b.length)/2);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"a\"]]."
          }
        ]
      },
      {
        "correct": "  let count = 0;",
        "why": "No characters have matched before scanning.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"aby\"]]."
          },
          {
            "text": "  let count = -2;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"\"]]."
          },
          {
            "text": "  let count = limit;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"aby\"]]."
          }
        ]
      },
      "  for (let i = 0; i < limit; i++) {",
      {
        "correct": "    if (a[i] !== b[i]) break;",
        "why": "Compare corresponding characters and stop at the first mismatch.",
        "wrong": [
          {
            "text": "    if (a[i] === b[i]) break;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"\"]]."
          },
          {
            "text": "    if (a[i] !== b[0]) break;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"a\"]]."
          },
          {
            "text": "    if (a[0] !== b[0]) break;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"aby\"]]."
          }
        ]
      },
      {
        "correct": "    count += 1;",
        "why": "Each consecutive match extends the prefix once.",
        "wrong": [
          {
            "text": "    count = i;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"a\"]]."
          },
          {
            "text": "    count += 2;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"aby\"]]."
          },
          {
            "text": "    count = 1;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"a\"]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return a.slice(0,count);",
        "why": "The exclusive endpoint equals the number of matches.",
        "wrong": [
          {
            "text": "  return a.slice(count);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"y\"]]."
          },
          {
            "text": "  return a.slice(0,count*2);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"aby\"]]."
          },
          {
            "text": "  return a.slice(1,count);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"b\"]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[string,number],Payload][]): Promise<Output> {",
      "  const masks = new Map<string,number>();",
      "  const out: Output = [];",
      "  for (const [i,[[key,mirror],payload]] of rows.entries()) {",
      {
        "correct": "    const before = masks.get(key) ?? 0;",
        "why": "An unseen key has no mirror acknowledgments.",
        "wrong": [
          {
            "text": "    const before = masks.get(key) ?? 1;",
            "why": "Expected [[2,\"\"]] for [[[\"y\",1],[\"castle\",\"cast\"]],[[\"y\",1],[\"aby\",\"abz\"]],[[\"y\",0],[\"\",\"a\"]]]. This version returns [[0,\"cast\"]]."
          },
          {
            "text": "    const before = masks.get(key) ?? 2;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[0,\"cast\"]]."
          },
          {
            "text": "    const before = masks.size;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"ab\"],[3,\"\"]]."
          }
        ]
      },
      {
        "correct": "    const bit = 1<<mirror;",
        "why": "Each mirror contributes a separate bit.",
        "wrong": [
          {
            "text": "    const bit = mirror;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns []."
          },
          {
            "text": "    const bit = 1;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns []."
          },
          {
            "text": "    const bit = 2;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    const after = before|bit;",
        "why": "Bitwise OR keeps prior votes even on a duplicate.",
        "wrong": [
          {
            "text": "    const after = before^bit;",
            "why": "Expected [[2,\"\"]] for [[[\"y\",1],[\"castle\",\"cast\"]],[[\"y\",1],[\"aby\",\"abz\"]],[[\"y\",0],[\"\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    const after = before+bit;",
            "why": "Expected [[2,\"\"]] for [[[\"y\",1],[\"castle\",\"cast\"]],[[\"y\",1],[\"aby\",\"abz\"]],[[\"y\",0],[\"\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    const after = before&bit;",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    masks.set(key,after);",
        "why": "Persist the cumulative mask for the next acknowledgment.",
        "wrong": [
          {
            "text": "    masks.set(key,before);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns []."
          },
          {
            "text": "    masks.set(key,bit);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"ab\"],[2,\"\"],[3,\"\"]]."
          },
          {
            "text": "    masks.set(key,3);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    if (before!==3 && after===3) out.push([i,await evaluate(payload)]);",
        "why": "Fire only when this event completes the mask.",
        "wrong": [
          {
            "text": "    if (after===3) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[1,\"ab\"],[2,\"\"],[3,\"\"]]."
          },
          {
            "text": "    if (before===3) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[2,\"\"],[3,\"\"]]."
          },
          {
            "text": "    if (after!==0) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[1,\"ab\"]] for [[[\"x\",0],[\"castle\",\"cast\"]],[[\"x\",1],[\"aby\",\"abz\"]],[[\"x\",0],[\"\",\"a\"]],[[\"x\",1],[\"a\",\"b\"]]]. This version returns [[0,\"cast\"],[1,\"ab\"],[2,\"\"],[3,\"\"]]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9
      ],
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        1,
        0,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-quiet-flush",
    "revision": 1,
    "title": "Debounced Dispatch",
    "topics": [
      "Timers",
      "Streaming",
      "Time",
      "Intervals"
    ],
    "problem": "Metadata is a nondecreasing integer timestamp. Consecutive gaps under 4 ticks extend the same burst. Dispatch its final row, including the final burst at end of stream. Emit in time order. Read the next timestamp, then calculate the gap using infinity at EOF. Bind the end index only after confirming the burst is complete. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. A gate opens at integer tick start and stays open for duration ticks, possibly zero. If the gate is open at now, return the number of open ticks left, including now. Return -1 outside that interval.",
    "examples": [
      "await solve([[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]) → [[2,1],[4,-1],[5,-1]]",
      "await solve([[1,[5,2,5]],[4,[5,2,7]],[7,[5,2,6]]]) → [[2,1]]"
    ],
    "approach": "Looking ahead once per row distinguishes a pending burst from a completed one. The EOF sentinel flushes even a single isolated arrival. For each accepted payload, apply this rule. Check both ends of the half-open interval before interpreting time remaining. At the final admitted tick there is still one tick to use.",
    "complexity": "For n rows, routing takes O(n) time and O(1) auxiliary space beyond output. Add the following cost per evaluated payload. O(1) time and space.",
    "lines": [
      "function evaluate([start, duration, now]: number[]): number {",
      {
        "correct": "  const end = start + duration;",
        "why": "Measure duration relative to opening.",
        "wrong": [
          {
            "text": "  const end = duration;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,-1],[4,-1],[5,-1]]."
          },
          {
            "text": "  const end = start - duration;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,-1],[4,-1],[5,-1]]."
          },
          {
            "text": "  const end = start + 2 * duration;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,3],[4,-1],[5,-1]]."
          }
        ]
      },
      {
        "correct": "  const started = now >= start;",
        "why": "Include the opening tick.",
        "wrong": [
          {
            "text": "  const started = now > start;",
            "why": "Expected [[0,2],[1,-1]] for [[1,[5,2,5]],[5,[5,2,7]]]. This version returns [[0,-1],[1,-1]]."
          },
          {
            "text": "  const started = now < start;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,-1],[4,-1],[5,-1]]."
          },
          {
            "text": "  const started = now === start;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,-1],[4,-1],[5,-1]]."
          }
        ]
      },
      {
        "correct": "  const active = started && now < end;",
        "why": "Require both bounds.",
        "wrong": [
          {
            "text": "  const active = started && now <= end;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,0],[5,-1]]."
          },
          {
            "text": "  const active = started || now < end;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,0],[5,-2]]."
          },
          {
            "text": "  const active = started && now !== end;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,-1],[5,-2]]."
          }
        ]
      },
      {
        "correct": "  const remaining = end - now;",
        "why": "The exclusive end minus now counts available ticks.",
        "wrong": [
          {
            "text": "  const remaining = duration;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,2],[4,-1],[5,-1]]."
          },
          {
            "text": "  const remaining = end - now - 1;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,0],[4,-1],[5,-1]]."
          },
          {
            "text": "  const remaining = now - start;",
            "why": "Expected [[0,2],[1,-1]] for [[1,[5,2,5]],[5,[5,2,7]]]. This version returns [[0,0],[1,-1]]."
          }
        ]
      },
      {
        "correct": "  return active ? remaining : -1;",
        "why": "Use the sentinel on either side of the interval.",
        "wrong": [
          {
            "text": "  return active ? -1 : remaining;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,-1],[4,0],[5,-2]]."
          },
          {
            "text": "  return active ? remaining : 0;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,0],[5,0]]."
          },
          {
            "text": "  return started ? remaining : -1;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,0],[5,-2]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [number,Payload][]): Promise<Output> {",
      "  const out: Output = [];",
      {
        "correct": "  for (let i=0;i<rows.length;i++) {",
        "why": "Inspect every arrival, including the last.",
        "wrong": [
          {
            "text": "  for (let i=0;i<rows.length-1;i++) {",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,-1]]."
          },
          {
            "text": "  for (let i=0;i<Math.min(1,rows.length);i++) {",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns []."
          },
          {
            "text": "  for (let i=0;i<Math.ceil(rows.length/2);i++) {",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1]]."
          }
        ]
      },
      {
        "correct": "    const next = rows[i+1]?.[0];",
        "why": "Only the immediate successor can extend this burst.",
        "wrong": [
          {
            "text": "    const next = rows[i]?.[0];",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns []."
          },
          {
            "text": "    const next = rows[i+2]?.[0];",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[0,2],[1,-1],[2,1],[3,-1],[4,-1],[5,-1]]."
          },
          {
            "text": "    const next = rows[0]?.[0];",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    const gap = (next ?? Infinity)-rows[i][0];",
        "why": "A missing successor counts as an infinite forward gap.",
        "wrong": [
          {
            "text": "    const gap = (next ?? 0)-rows[i][0];",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[2,1],[4,-1]]."
          },
          {
            "text": "    const gap = (next ?? Infinity)-rows[0][0];",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[1,-1],[2,1],[3,-1],[4,-1],[5,-1]]."
          },
          {
            "text": "    const gap = rows[i][0]-(next ?? Infinity);",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    if (gap<4) continue;",
        "why": "Equality opens a fresh burst.",
        "wrong": [
          {
            "text": "    if (gap<=4) continue;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[4,-1],[5,-1]]."
          },
          {
            "text": "    if (gap<3) continue;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[1,-1],[2,1],[4,-1],[5,-1]]."
          },
          {
            "text": "    if (gap>=4) continue;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[0,2],[1,-1],[3,-1]]."
          }
        ]
      },
      {
        "correct": "    const end = i;",
        "why": "Dispatch the current row when its successor starts a new burst.",
        "wrong": [
          {
            "text": "    const end = i-1;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[1,-1],[3,-1],[4,-1]]."
          },
          {
            "text": "    const end = i+1;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version throws TypeError."
          },
          {
            "text": "    const end = 0;",
            "why": "Expected [[2,1],[4,-1],[5,-1]] for [[0,[5,2,5]],[2,[5,2,7]],[5,[5,2,6]],[9,[5,2,4]],[9,[5,0,5]],[14,[5,2,9]]]. This version returns [[0,2],[0,2],[0,2]]."
          }
        ]
      },
      "    out.push([end,await evaluate(rows[end][1])]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        0,
        3,
        1,
        2,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      [
        1,
        0,
        3,
        2,
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-revocation-log",
    "revision": 1,
    "title": "Revocation Ledger",
    "topics": [
      "Discriminated unions",
      "Authorization",
      "Bit masks",
      "Strings"
    ],
    "problem": "Metadata events grant, revoke or use one exact badge ID. Start with no grants. A grant adds one reusable permission. Repeated grants are idempotent. Revoke removes that permission. Emit only authorized uses, in arrival order. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Given unsigned bytes granted and required, compute the overlap, then the required-only mask. Render it as two uppercase hexadecimal digits prefixed with 0x, using an intermediate unpadded string and a padded string.",
    "examples": [
      "await solve([[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]) → [[3,\"0x10\"]]",
      "await solve([[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]) → [[2,\"0x00\"],[5,\"0xAF\"]]"
    ],
    "approach": "The event kind narrows the available property. A set models a reusable capability and a revoke erases it regardless of the number of previous grants. For each accepted payload, apply this rule. XOR clears the granted subset from the required mask. Padding comes before the prefix.",
    "complexity": "For n rows, routing takes expected O(n) time and O(n) space. Add the following cost per evaluated payload. O(1) time and space for bytes.",
    "lines": [
      "function evaluate([granted, required]: number[]): string {",
      {
        "correct": "  const overlap = granted & required;",
        "why": "Intersect each bit independently.",
        "wrong": [
          {
            "text": "  const overlap = granted | required;",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x01\"]]."
          },
          {
            "text": "  const overlap = granted ^ required;",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x05\"]]."
          },
          {
            "text": "  const overlap = granted && required;",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x00\"]]."
          }
        ]
      },
      {
        "correct": "  const missing = required ^ overlap;",
        "why": "Toggle exactly the common bits off.",
        "wrong": [
          {
            "text": "  const missing = granted & overlap;",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x04\"]]."
          },
          {
            "text": "  const missing = required | overlap;",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x14\"]]."
          },
          {
            "text": "  const missing = required + overlap;",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x18\"]]."
          }
        ]
      },
      {
        "correct": "  const digits = missing.toString(16);",
        "why": "Hexadecimal uses radix sixteen.",
        "wrong": [
          {
            "text": "  const digits = String(missing);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x16\"]]."
          },
          {
            "text": "  const digits = missing.toString(8);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x20\"]]."
          },
          {
            "text": "  const digits = missing.toString(2);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x10000\"]]."
          }
        ]
      },
      {
        "correct": "  const padded = digits.padStart(2, \"0\");",
        "why": "Add a leading zero to one-digit masks.",
        "wrong": [
          {
            "text": "  const padded = digits.padEnd(2, \"0\");",
            "why": "Expected [[1,\"0x04\"]] for [[{\"kind\":\"grant\",\"id\":\"a\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]]]. This version returns [[1,\"0x40\"]]."
          },
          {
            "text": "  const padded = digits.padStart(3, \"0\");",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0x010\"]]."
          },
          {
            "text": "  const padded = digits;",
            "why": "Expected [[2,\"0x00\"],[5,\"0xAF\"]] for [[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]. This version returns [[2,\"0x0\"],[5,\"0xAF\"]]."
          }
        ]
      },
      {
        "correct": "  return \"0x\" + padded.toUpperCase();",
        "why": "Uppercase only the digits.",
        "wrong": [
          {
            "text": "  return \"0x\" + padded;",
            "why": "Expected [[2,\"0x00\"],[5,\"0xAF\"]] for [[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]. This version returns [[2,\"0x00\"],[5,\"0xaf\"]]."
          },
          {
            "text": "  return \"0X\" + padded.toUpperCase();",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[3,\"0X10\"]]."
          },
          {
            "text": "  return \"0x\" + digits.toUpperCase();",
            "why": "Expected [[2,\"0x00\"],[5,\"0xAF\"]] for [[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]. This version returns [[2,\"0x0\"],[5,\"0xAF\"]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "type EventRow = {kind:\"grant\",id:string} | {kind:\"revoke\",id:string} | {kind:\"use\",badge:string};",
      "async function solve(rows: [EventRow,Payload][]): Promise<Output> {",
      "  const active = new Set<string>();",
      "  const out: Output = [];",
      "  for (const [i,[event,payload]] of rows.entries()) {",
      {
        "correct": "    if (event.kind===\"grant\") {",
        "why": "A grant carries the ID to activate.",
        "wrong": [
          {
            "text": "    if (event.kind===\"revoke\") {",
            "why": "TypeScript rejects this line with TS2367. This comparison appears to be unintentional because the types '\"grant\" | \"use\"' and '\"revoke\"' have no overlap."
          },
          {
            "text": "    if (event.kind===\"use\") {",
            "why": "TypeScript rejects this line with TS2339. Property 'id' does not exist on type '{ kind: \"use\"; badge: string; }'."
          },
          {
            "text": "    if (event.kind!==\"use\") {",
            "why": "TypeScript rejects this line with TS2367. This comparison appears to be unintentional because the types '\"use\"' and '\"revoke\"' have no overlap."
          }
        ]
      },
      {
        "correct": "      active.add(event.id);",
        "why": "Set insertion repeats harmlessly and preserves case.",
        "wrong": [
          {
            "text": "      active.delete(event.id);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns []."
          },
          {
            "text": "      active.add(event.id.toUpperCase());",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[2,\"0x00\"]]."
          },
          {
            "text": "      active.add(String(i));",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns []."
          }
        ]
      },
      "    } else if (event.kind===\"revoke\") {",
      {
        "correct": "      active.delete(event.id);",
        "why": "A revoke affects this ID alone.",
        "wrong": [
          {
            "text": "      active.add(event.id);",
            "why": "Expected [[2,\"0x00\"],[5,\"0xAF\"]] for [[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]. This version returns [[2,\"0x00\"],[4,\"0x04\"],[5,\"0xAF\"]]."
          },
          {
            "text": "      active.clear();",
            "why": "Expected [[2,\"0x00\"],[5,\"0xAF\"]] for [[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]. This version returns [[2,\"0x00\"]]."
          },
          {
            "text": "      active.delete(event.id.toUpperCase());",
            "why": "Expected [[2,\"0x00\"],[5,\"0xAF\"]] for [[{\"kind\":\"grant\",\"id\":\"x\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"y\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"y\"},[255,2]],[{\"kind\":\"revoke\",\"id\":\"x\"},[5,20]],[{\"kind\":\"use\",\"badge\":\"x\"},[3,5]],[{\"kind\":\"use\",\"badge\":\"y\"},[0,175]]]. This version returns [[2,\"0x00\"],[4,\"0x04\"],[5,\"0xAF\"]]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      const badge = event.badge;",
        "why": "The remaining union member is a use event with a badge field.",
        "wrong": [
          {
            "text": "      const badge = event.badge.toUpperCase();",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns []."
          },
          {
            "text": "      const badge = String(i);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns []."
          },
          {
            "text": "      const badge = event.id;",
            "why": "TypeScript rejects this line with TS2339. Property 'id' does not exist on type '{ kind: \"use\"; badge: string; }'."
          }
        ]
      },
      {
        "correct": "      if (active.has(badge)) out.push([i,await evaluate(payload)]);",
        "why": "Membership grants each use until revoked.",
        "wrong": [
          {
            "text": "      if (!active.has(badge)) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[0,\"0x04\"],[2,\"0x00\"]]."
          },
          {
            "text": "      if (active.size>0) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[2,\"0x00\"],[3,\"0x10\"]]."
          },
          {
            "text": "      if (active.size===1) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[3,\"0x10\"]] for [[{\"kind\":\"use\",\"badge\":\"a\"},[3,5]],[{\"kind\":\"grant\",\"id\":\"a\"},[0,175]],[{\"kind\":\"use\",\"badge\":\"A\"},[255,2]],[{\"kind\":\"use\",\"badge\":\"a\"},[5,20]]]. This version returns [[2,\"0x00\"],[3,\"0x10\"]]."
          }
        ]
      },
      "    }",
      "  }",
      "  return out;",
      "}"
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-priority-aging",
    "revision": 1,
    "title": "The Aging Queue",
    "topics": [
      "Scheduling",
      "Stable sorting",
      "Discriminated unions",
      "Reduction"
    ],
    "problem": "Metadata is [arrival, priority] with arrivals in 0..30 and integer priorities. At tick 30, dispatch all rows by descending effective priority. Add one point per five full ticks waited. Break ties by earlier arrival, then input order. Define the score function and collect indexes in either order. Do the stable comparison in this priority order. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Each job is either a success with units or a retry with delay. Sum strictly positive units from successes, cap the final sum at ten, and report remaining capacity. Narrow first, then clamp after the loop.",
    "examples": [
      "await solve([[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]) → [[1,10],[3,9],[0,0],[2,10]]",
      "await solve([[[29,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]) → [[1,10],[2,10],[3,9],[0,0]]"
    ],
    "approach": "Integer division rounds waiting time down. A comparator that resolves each tie in turn makes the original row index the last deciding factor. For each accepted payload, apply this rule. The discriminant unlocks units. Saturate once after summing accepted work.",
    "complexity": "For n rows, routing takes O(n log n) time with comparison sorting and O(n) space. Add the following cost per evaluated payload. O(n) time and O(1) space.",
    "lines": [
      "type Job = {kind:\"ok\", units:number} | {kind:\"retry\", delay:number};",
      "function evaluate(jobs: Job[]): number {",
      {
        "correct": "  let total = 0;",
        "why": "Start with no units consumed.",
        "wrong": [
          {
            "text": "  let total = 1;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,9],[3,8],[0,0],[2,9]]."
          },
          {
            "text": "  let total = -1;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,11],[3,10],[0,1],[2,11]]."
          },
          {
            "text": "  let total = jobs.length;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,9],[3,7],[0,0],[2,8]]."
          }
        ]
      },
      "  for (const job of jobs) {",
      {
        "correct": "    if (job.kind !== \"ok\") continue;",
        "why": "Narrow to the success variant before reading units.",
        "wrong": [
          {
            "text": "    if (job.kind === \"ok\") continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'units' does not exist on type '{ kind: \"retry\"; delay: number; }'."
          },
          {
            "text": "    if (\"units\" in job) continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'units' does not exist on type '{ kind: \"retry\"; delay: number; }'."
          },
          {
            "text": "    if (job.kind !== \"ok\" || job.units === 1) continue;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,10],[0,0],[2,10]]."
          }
        ]
      },
      {
        "correct": "    total += Math.max(0,job.units);",
        "why": "Ignore negative units and preserve positive magnitudes.",
        "wrong": [
          {
            "text": "    total += job.units;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,9],[0,1],[2,10]]."
          },
          {
            "text": "    total += Math.abs(job.units);",
            "why": "Expected [[0,10]] for [[[0,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":-3},{\"kind\":\"ok\",\"units\":-2},{\"kind\":\"ok\",\"units\":-4}]]]. This version returns [[0,1]]."
          },
          {
            "text": "    total += Number(job.units > 0);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,9],[0,7],[2,10]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  const used = Math.min(10,total);",
        "why": "Apply the ceiling after accumulating.",
        "wrong": [
          {
            "text": "  const used = Math.max(10,total);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,0],[3,0],[0,0],[2,0]]."
          },
          {
            "text": "  const used = total;",
            "why": "Expected [[0,0]] for [[[0,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":7},{\"kind\":\"ok\",\"units\":3},{\"kind\":\"ok\",\"units\":5},{\"kind\":\"ok\",\"units\":8},{\"kind\":\"ok\",\"units\":6}]]]. This version returns [[0,-19]]."
          },
          {
            "text": "  const used = Math.min(9,total);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,9],[0,1],[2,10]]."
          }
        ]
      },
      {
        "correct": "  return 10-used;",
        "why": "Subtract used units from the available capacity.",
        "wrong": [
          {
            "text": "  return used;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,0],[3,1],[0,10],[2,0]]."
          },
          {
            "text": "  return 10-total;",
            "why": "Expected [[0,0]] for [[[0,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":7},{\"kind\":\"ok\",\"units\":3},{\"kind\":\"ok\",\"units\":5},{\"kind\":\"ok\",\"units\":8},{\"kind\":\"ok\",\"units\":6}]]]. This version returns [[0,-19]]."
          },
          {
            "text": "  return 10+used;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,11],[0,20],[2,10]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[number,number],Payload][]): Promise<Output> {",
      {
        "correct": "  const score = ([at,p]:number[]) => p+Math.floor((30-at)/5);",
        "why": "Count complete waiting intervals and retain the base score.",
        "wrong": [
          {
            "text": "  const score = ([at,p]:number[]) => p+Math.ceil((30-at)/5);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[2,10],[3,9],[0,0]]."
          },
          {
            "text": "  const score = ([at,p]:number[]) => p+Math.floor(at/5);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0],[3,9],[1,10],[2,10]]."
          },
          {
            "text": "  const score = ([at,p]:number[]) => p;",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0],[3,9],[1,10],[2,10]]."
          }
        ]
      },
      {
        "correct": "  const ids = [...rows.keys()];",
        "why": "Collect each original position exactly once.",
        "wrong": [
          {
            "text": "  const ids = [...rows.keys()].slice(1);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,9],[2,10]]."
          },
          {
            "text": "  const ids = [...rows.keys()].slice(0,1);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0]]."
          },
          {
            "text": "  const ids = rows.map(r=>r[0][0]);",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version throws TypeError."
          }
        ]
      },
      "  ids.sort((a,b)=>",
      {
        "correct": "    score(rows[b][0])-score(rows[a][0]) ||",
        "why": "The higher effective score sorts first.",
        "wrong": [
          {
            "text": "    score(rows[a][0])-score(rows[b][0]) ||",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[2,10],[1,10],[3,9],[0,0]]."
          },
          {
            "text": "    rows[b][0][1]-rows[a][0][1] ||",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0],[3,9],[1,10],[2,10]]."
          },
          {
            "text": "    0 ||",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[2,10],[3,9],[0,0]]."
          }
        ]
      },
      {
        "correct": "    rows[a][0][0]-rows[b][0][0] ||",
        "why": "Earlier arrivals win equal adjusted scores.",
        "wrong": [
          {
            "text": "    rows[b][0][0]-rows[a][0][0] ||",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0],[3,9],[1,10],[2,10]]."
          },
          {
            "text": "    a-b ||",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0],[1,10],[3,9],[2,10]]."
          },
          {
            "text": "    rows[b][0][1]-rows[a][0][1] ||",
            "why": "Expected [[1,10],[3,9],[0,0],[2,10]] for [[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[20,0],[{\"kind\":\"retry\",\"delay\":2}]],[[24,0],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[25,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[0,0],[3,9],[1,10],[2,10]]."
          }
        ]
      },
      {
        "correct": "    a-b);",
        "why": "The smaller original index resolves the last tie.",
        "wrong": [
          {
            "text": "    b-a);",
            "why": "Expected [[1,10],[2,10],[3,9],[0,0]] for [[[29,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[3,9],[2,10],[1,10],[0,0]]."
          },
          {
            "text": "    (a%2)-(b%2));",
            "why": "Expected [[1,10],[2,10],[3,9],[0,0]] for [[[29,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[2,10],[1,10],[3,9],[0,0]]."
          },
          {
            "text": "    (b%2)-(a%2));",
            "why": "Expected [[1,10],[2,10],[3,9],[0,0]] for [[[29,1],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":2},{\"kind\":\"ok\",\"units\":4},{\"kind\":\"ok\",\"units\":-1},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":0}]],[[30,2],[{\"kind\":\"retry\",\"delay\":2},{\"kind\":\"ok\",\"units\":1}]]]. This version returns [[1,10],[3,9],[2,10],[0,0]]."
          }
        ]
      },
      "  const out: Output = [];",
      "  for (const i of ids) out.push([i,await evaluate(rows[i][1])]);",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-rollback-buffer",
    "revision": 1,
    "title": "Savepoint Buffer",
    "topics": [
      "Transactions",
      "Stacks",
      "Parsing"
    ],
    "problem": "Metadata is open, write, commit or abort. Open pushes a nested savepoint. A write joins the current frame. Commit appends that frame to its parent. Abort drops it. The root always commits at EOF. Inputs are balanced and never close the root. Emit surviving writes in their original order. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Validate a sequence made only of parentheses and square brackets. Scan left to right, push opening brackets, then check the matching opener on each close.",
    "examples": [
      "await solve([[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]) → [[0,true],[4,false]]",
      "await solve([[\"open\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"commit\",\"[]\"],[\"abort\",\"(\"]]) → []"
    ],
    "approach": "Only the current frame is writable. Merging a child into its parent defers visibility until every enclosing savepoint commits. For each accepted payload, apply this rule. A stack remembers the most recent unclosed bracket. Every closer must match it, and nothing can remain at the end.",
    "complexity": "For n rows, routing takes O(n²) worst-case time for nested copies and O(n) live space. Add the following cost per evaluated payload. O(n) time and O(n) space.",
    "lines": [
      "function evaluate(s: string): boolean {",
      "  const stack: string[] = [];",
      "  for (const ch of s) {",
      {
        "correct": "    if (ch === \"(\" || ch === \"[\") {",
        "why": "Both opener kinds start nested scopes.",
        "wrong": [
          {
            "text": "    if (ch !== \")\") {",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "    if (ch === \"(\") {",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "    if (ch === \"[\") {",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          }
        ]
      },
      {
        "correct": "      stack.push(ch);",
        "why": "Store the actual opener for this position.",
        "wrong": [
          {
            "text": "      stack.push(\"(\");",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "      stack.push(\"[\");",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "      stack.push(s[0]);",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      const expected = ch === \")\" ? \"(\" : \"[\";",
        "why": "Translate each closer to its own opener.",
        "wrong": [
          {
            "text": "      const expected = ch === \")\" ? \"[\" : \"(\";",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "      const expected = \"(\";",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "      const expected = \"[\";",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          }
        ]
      },
      {
        "correct": "      if (stack.pop() !== expected) return false;",
        "why": "Consume the newest opener and reject absence or mismatch.",
        "wrong": [
          {
            "text": "      if (stack.shift() !== expected) return false;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "      if (stack.at(-1) !== expected) return false;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          },
          {
            "text": "      if (stack.pop() === expected) return false;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,false]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return stack.length === 0;",
        "why": "Unclosed scopes invalidate the input.",
        "wrong": [
          {
            "text": "  return stack.length <= 1;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[4,true]]."
          },
          {
            "text": "  return stack.length !== 0;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,false],[4,true]]."
          },
          {
            "text": "  return true;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[4,true]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [string,Payload][]): Promise<Output> {",
      "  const stack: number[][] = [[]];",
      "  for (const [i,[op]] of rows.entries()) {",
      {
        "correct": "    if (op===\"open\") stack.push([]);",
        "why": "A new frame owns an independent empty buffer.",
        "wrong": [
          {
            "text": "    if (op===\"open\") stack.push(stack[0]);",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[2,true],[4,false]]."
          },
          {
            "text": "    if (op===\"open\") stack.push([i]);",
            "why": "Expected [[0,true],[2,true],[3,true]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"write\",\"[]\"],[\"commit\",\"(\"]]. This version returns [[0,true],[1,false],[2,true],[3,true]]."
          },
          {
            "text": "    if (op===\"open\") stack.push(stack.at(-1)!.slice());",
            "why": "Expected [[0,true],[2,true],[3,true]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"write\",\"[]\"],[\"commit\",\"(\"]]. This version returns [[0,true],[0,true],[2,true],[3,true]]."
          }
        ]
      },
      {
        "correct": "    else if (op===\"write\") stack.at(-1)!.push(i);",
        "why": "Append the original position to the innermost frame.",
        "wrong": [
          {
            "text": "    else if (op===\"write\") stack[0].push(i);",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[2,true],[4,false]]."
          },
          {
            "text": "    else if (op===\"write\") stack.at(-1)!.unshift(i);",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[4,false],[0,true]]."
          },
          {
            "text": "    else if (op===\"write\") stack.at(-1)!.push(0);",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[0,true]]."
          }
        ]
      },
      "    else {",
      {
        "correct": "      const child = stack.pop()!;",
        "why": "Closing detaches exactly the innermost frame.",
        "wrong": [
          {
            "text": "      const child = stack.shift()!;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[2,true],[4,false]]."
          },
          {
            "text": "      const child = stack.at(-1)!;",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true]]."
          },
          {
            "text": "      const child = stack[0];",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true]]."
          }
        ]
      },
      {
        "correct": "      if (op===\"commit\") {",
        "why": "Only a commit transfers staged rows.",
        "wrong": [
          {
            "text": "      if (op===\"abort\") {",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[2,true],[4,false]]."
          },
          {
            "text": "      if (stack.length===1) {",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[2,true],[4,false]]."
          },
          {
            "text": "      if (child.length>0) {",
            "why": "Expected [[0,true],[4,false]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"abort\",\"[]\"],[\"write\",\"(\"]]. This version returns [[0,true],[2,true],[4,false]]."
          }
        ]
      },
      {
        "correct": "        for (const id of child.slice()) stack.at(-1)!.push(id);",
        "why": "Append surviving writes to the immediate parent in order.",
        "wrong": [
          {
            "text": "        for (const id of child.slice()) stack[0].push(id);",
            "why": "Expected [] for [[\"open\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"commit\",\"[]\"],[\"abort\",\"(\"]]. This version returns [[2,true]]."
          },
          {
            "text": "        for (const id of child.slice()) stack.at(-1)!.unshift(id);",
            "why": "Expected [[0,true],[2,true],[3,true]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"write\",\"[]\"],[\"commit\",\"(\"]]. This version returns [[3,true],[2,true],[0,true]]."
          },
          {
            "text": "        for (const id of child.slice()) stack.at(-1)!.push(i);",
            "why": "Expected [[0,true],[2,true],[3,true]] for [[\"write\",\"([])\"],[\"open\",\"([)]\"],[\"write\",\"()\"],[\"write\",\"[]\"],[\"commit\",\"(\"]]. This version returns [[0,true],[4,false],[4,false]]."
          }
        ]
      },
      "      }",
      "    }",
      "  }",
      "  const out: Output = [];",
      "  for (const i of stack[0]) out.push([i,await evaluate(rows[i][1])]);",
      "  return out;",
      "}"
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-quota-split",
    "revision": 1,
    "title": "Reserved Capacity",
    "topics": [
      "Admission control",
      "Greedy algorithms",
      "FlatMap",
      "Sets"
    ],
    "problem": "Metadata is [isPremium, cost] with positive integer costs. Start with 8 units. Non-premium work must leave at least 3 units. Premium work may use the whole balance. Consider every row in arrival order, skipping unaffordable work without charging it. Compute the reserve and projected balance in either order. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Flatten batches of tags, trim them, discard blanks, deduplicate case-sensitively in first-seen order and keep the final two unique tags. Follow that sequence.",
    "examples": [
      "await solve([[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]) → [[0,[\"b\",\"c\"]],[2,[\"0\"]]]",
      "await solve([[[true,9],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[true,8],[]]]) → [[1,[]]]"
    ],
    "approach": "A reserve is a lower bound on the balance after this admission. Charge only an accepted request so a large rejection leaves room for smaller work. For each accepted payload, apply this rule. Trimming precedes deduplication because whitespace can disguise duplicate tags.",
    "complexity": "For n rows, routing takes O(n) time and O(1) auxiliary space beyond output. Add the following cost per evaluated payload. Expected O(n) time and space in total input size.",
    "lines": [
      "function evaluate(batches: string[][]): string[] {",
      {
        "correct": "  const flat = batches.flat();",
        "why": "Flatten exactly one batch level without reordering.",
        "wrong": [
          {
            "text": "  const flat = batches[0] ?? [];",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"A\",\"b\"]],[2,[\"0\"]]]."
          },
          {
            "text": "  const flat = batches.flat().reverse();",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"A\",\"b\"]],[2,[\"0\"]]]."
          },
          {
            "text": "  const flat = batches.flatMap(b=>b.slice(1));",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[2,[]]]."
          }
        ]
      },
      {
        "correct": "  const trimmed = flat.map(s=>s.trim());",
        "why": "Remove only surrounding whitespace.",
        "wrong": [
          {
            "text": "  const trimmed = flat.map(s=>s.trimStart());",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"A\",\"c\"]],[2,[\"0\"]]]."
          },
          {
            "text": "  const trimmed = flat.map(s=>s.trimEnd());",
            "why": "Expected [[0,[\"A\"]]] for [[[false,1],[[\" A \"]]]]. This version returns [[0,[\" A\"]]]."
          },
          {
            "text": "  const trimmed = flat.map(s=>s.trim().toLowerCase());",
            "why": "Expected [[0,[\"A\"]]] for [[[false,1],[[\" A \"]]]]. This version returns [[0,[\"a\"]]]."
          }
        ]
      },
      {
        "correct": "  const valid = trimmed.filter(s=>s.length > 0);",
        "why": "Keep every nonempty string including a single character.",
        "wrong": [
          {
            "text": "  const valid = trimmed.filter(s=>s.length > 1);",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[]],[2,[]]]."
          },
          {
            "text": "  const valid = trimmed.filter(s=>s !== \"0\");",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[2,[\"\"]]]."
          },
          {
            "text": "  const valid = trimmed.filter(s=>s.length === 0);",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[]],[2,[\"\"]]]."
          }
        ]
      },
      {
        "correct": "  const unique = [...new Set(valid)];",
        "why": "Set iteration preserves first appearances.",
        "wrong": [
          {
            "text": "  const unique = valid;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"A\",\"c\"]],[2,[\"0\"]]]."
          },
          {
            "text": "  const unique = [...new Set(valid)].sort();",
            "why": "Expected [[0,[\"z\",\"x\"]]] for [[[false,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"x\",\"z\"]]]."
          },
          {
            "text": "  const unique = valid.filter((x,i)=>valid.lastIndexOf(x)===i);",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"A\",\"c\"]],[2,[\"0\"]]]."
          }
        ]
      },
      {
        "correct": "  return unique.slice(-2);",
        "why": "A suffix of length two also works on short inputs.",
        "wrong": [
          {
            "text": "  return unique.slice(0,2);",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"A\",\"b\"]],[2,[\"0\"]]]."
          },
          {
            "text": "  return unique.slice(-1);",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"c\"]],[2,[\"0\"]]]."
          },
          {
            "text": "  return unique.slice(1);",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[2,[]]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[boolean,number],Payload][]): Promise<Output> {",
      {
        "correct": "  let remaining = 8;",
        "why": "All eight units initially remain available.",
        "wrong": [
          {
            "text": "  let remaining = 7;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "  let remaining = 5;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "  let remaining = 11;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          }
        ]
      },
      "  const out: Output = [];",
      "  for (const [i,[[premium,cost],payload]] of rows.entries()) {",
      {
        "correct": "    const reserve = premium ? 0 : 3;",
        "why": "Only ordinary work must protect three units.",
        "wrong": [
          {
            "text": "    const reserve = premium ? 3 : 0;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]]]."
          },
          {
            "text": "    const reserve = 0;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    const reserve = 3;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]]]."
          }
        ]
      },
      {
        "correct": "    const projected = remaining-cost;",
        "why": "Subtract this request once from the current balance.",
        "wrong": [
          {
            "text": "    const projected = 8-cost;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    const projected = remaining+cost;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    const projected = remaining-cost-reserve;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          }
        ]
      },
      {
        "correct": "    if (projected<reserve) continue;",
        "why": "Equality is affordable, and rejection leaves the balance intact.",
        "wrong": [
          {
            "text": "    if (projected<=reserve) continue;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    if (projected<0) continue;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    if (cost<reserve) continue;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          }
        ]
      },
      {
        "correct": "    remaining = projected;",
        "why": "Carry the new balance forward for the next decision.",
        "wrong": [
          {
            "text": "    remaining = remaining;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[2,[\"0\"]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    remaining = remaining-reserve;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[3,[\"z\",\"x\"]]]."
          },
          {
            "text": "    remaining = cost;",
            "why": "Expected [[0,[\"b\",\"c\"]],[2,[\"0\"]]] for [[[false,5],[[\" A \",\"b\"],[\" A\",\"c\"]]],[[false,1],[]],[[true,3],[[\"0\",\" \"]]],[[true,1],[[\"z\",\"x\",\"z\"]]]]. This version returns [[0,[\"b\",\"c\"]],[1,[]],[3,[\"z\",\"x\"]]]."
          }
        ]
      },
      "    out.push([i,await evaluate(payload)]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        6,
        8,
        9
      ]
    ],
    "difficulty": "expert"
  },
  {
    "id": "ts-bridge-survey",
    "revision": 1,
    "title": "The Bridge Survey",
    "topics": [
      "Union-find",
      "Connectivity",
      "Graphs",
      "Queues"
    ],
    "problem": "Each report joins two outposts labeled 0 through 5. Process undirected edges in arrival order. Inspect the attached map only when the edge joins previously disconnected components. Follow parent links to find each root. Check for a shared root before writing any parent link. Merge the first root into the second before recording the accepted report. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Given the adjacency lists of a nonempty directed graph, return shortest edge counts from vertex zero. Use -1 for unreachable vertices. Use a FIFO array and mark vertices on enqueue. Inputs have at most 30 vertices and valid indexes.",
    "examples": [
      "await solve([[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]) → [[0,[0,2,1,-1]],[1,[0]]]",
      "await solve([[[4,5],[[2],[],[1,0],[]]],[[2,3],[[]]],[[4,2],[[1,2],[3],[4],[],[]]],[[5,3],[[0]]]]) → [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]]]"
    ],
    "approach": "A forest summarizes transitive connectivity. Checking endpoint labels alone misses cycles that cross multiple bridges. Every accepted bridge reduces the component count by one. For each accepted payload, apply this rule. The first discovery occurs at minimum distance because earlier queue layers are exhausted before later layers. Discovery marking also prevents duplicates on cycles.",
    "complexity": "For n rows, routing takes O(n) time and O(1) auxiliary space for the fixed six outposts, excluding output. Add the following cost per evaluated payload. O(V+E) time and O(V) auxiliary space.",
    "lines": [
      "function evaluate(graph: number[][]): number[] {",
      {
        "correct": "  const dist = Array<number>(graph.length).fill(-1);",
        "why": "Allocate exactly one missing-distance sentinel per vertex.",
        "wrong": [
          {
            "text": "  const dist = Array<number>(graph.length).fill(0);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,0,0,0]],[1,[0]]]."
          },
          {
            "text": "  const dist = Array<number>(graph.length).fill(1);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,1,1,1]],[1,[0]]]."
          },
          {
            "text": "  const dist = Array<number>(graph.length+1).fill(-1);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1,-1]],[1,[0,-1]]]."
          }
        ]
      },
      {
        "correct": "  dist[0] = 0;",
        "why": "The source is zero edges from itself.",
        "wrong": [
          {
            "text": "  dist[0] = 1;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[1,3,2,-1]],[1,[1]]]."
          },
          {
            "text": "  dist[0] = 2;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[2,4,3,-1]],[1,[2]]]."
          },
          {
            "text": "  dist[0] = graph.length;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[4,6,5,-1]],[1,[1]]]."
          }
        ]
      },
      {
        "correct": "  const queue = [0];",
        "why": "Explore outgoing edges from vertex zero first.",
        "wrong": [
          {
            "text": "  const queue = [graph.length-1];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,-1,-1]],[1,[0]]]."
          },
          {
            "text": "  const queue = [1];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,-1,-1]],[1,[0]]]."
          },
          {
            "text": "  const queue = [graph.length];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,-1,-1]],[1,[0]]]."
          }
        ]
      },
      "  for (let head=0; head<queue.length && head<graph.length; head++) {",
      "    const v = queue[head];",
      {
        "correct": "    for (const next of graph[v] ?? []) {",
        "why": "Traverse all outgoing edges of the dequeued vertex.",
        "wrong": [
          {
            "text": "    for (const next of graph[0]) {",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,1,-1]],[1,[0]]]."
          },
          {
            "text": "    for (const next of graph[v]?.slice(1) ?? []) {",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,-1,-1]],[1,[0]]]."
          },
          {
            "text": "    for (const next of graph.at(-1) ?? []) {",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,-1,-1]],[1,[0]]]."
          }
        ]
      },
      {
        "correct": "      if (dist[next] !== -1) continue;",
        "why": "Skip every already discovered vertex, including the source.",
        "wrong": [
          {
            "text": "      if (dist[next] === -1) continue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,-1,-1]],[1,[0]]]."
          },
          {
            "text": "      if (dist[next] > 0) continue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[2,2,1,-1]],[1,[0]]]."
          },
          {
            "text": "      if (next <= v) continue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,-1,1,-1]],[1,[0]]]."
          }
        ]
      },
      {
        "correct": "      dist[next] = dist[v]+1;",
        "why": "Traversing one edge extends the shortest known route by one.",
        "wrong": [
          {
            "text": "      dist[next] = dist[v];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,0,0,-1]],[1,[0]]]."
          },
          {
            "text": "      dist[next] = head+1;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]]] for [[[4,5],[[2],[],[1,0],[]]],[[2,3],[[]]],[[4,2],[[1,2],[3],[4],[],[]]],[[5,3],[[0]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,3]]]."
          },
          {
            "text": "      dist[next] = next;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,1,2,-1]],[1,[0]]]."
          }
        ]
      },
      "      queue.push(next);",
      "    }",
      "  }",
      {
        "correct": "  return dist;",
        "why": "Report distances indexed by vertex, including unreachable vertices.",
        "wrong": [
          {
            "text": "  return dist.slice(1);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[2,1,-1]],[1,[]]]."
          },
          {
            "text": "  return dist.map(Math.abs);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,1]],[1,[0]]]."
          },
          {
            "text": "  return queue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1]],[1,[0]]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[number,number],Payload][]): Promise<Output> {",
      {
        "correct": "  const parent = [0,1,2,3,4,5];",
        "why": "Initially every outpost is its own component.",
        "wrong": [
          {
            "text": "  const parent = [0,0,0,0,0,0];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns []."
          },
          {
            "text": "  const parent = [0,1,2,3,4,4];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]]] for [[[4,5],[[2],[],[1,0],[]]],[[2,3],[[]]],[[4,2],[[1,2],[3],[4],[],[]]],[[5,3],[[0]]]]. This version returns [[1,[0]],[2,[0,1,1,2,2]]]."
          },
          {
            "text": "  const parent = [0,0,2,3,4,5];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[1,[0]]]."
          }
        ]
      },
      "  function root(v:number) {",
      {
        "correct": "    for (let hops=0;hops<6 && parent[v]!==v;hops++) v = parent[v];",
        "why": "Each hop follows the parent of the current vertex.",
        "wrong": [
          {
            "text": "    for (let hops=0;hops<6 && parent[v]!==v;hops++) v = v;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]]]."
          },
          {
            "text": "    for (let hops=0;hops<6 && parent[v]!==v;hops++) v = parent[0];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]]]."
          },
          {
            "text": "    for (let hops=0;hops<6 && parent[v]!==v;hops++) v = parent[5];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]]]."
          }
        ]
      },
      "    return v;",
      "  }",
      "  const out: Output = [];",
      "  for (const [i,[[a,b],payload]] of rows.entries()) {",
      {
        "correct": "    const left = root(a);",
        "why": "The first endpoint may be far from its representative.",
        "wrong": [
          {
            "text": "    const left = a;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]]]."
          },
          {
            "text": "    const left = root(b);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns []."
          },
          {
            "text": "    const left = root(0);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[4,[0,2,1,-1]]]."
          }
        ]
      },
      {
        "correct": "    const right = root(b);",
        "why": "Resolve the second endpoint independently.",
        "wrong": [
          {
            "text": "    const right = b;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[3,[0]]]."
          },
          {
            "text": "    const right = parent[b];",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[3,[0]]]."
          },
          {
            "text": "    const right = root(5);",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[3,[0]],[4,[0,2,1,-1]]]."
          }
        ]
      },
      {
        "correct": "    if (left===right) continue;",
        "why": "A shared root means the bridge closes a cycle.",
        "wrong": [
          {
            "text": "    if (left!==right) continue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[4,[0,2,1,-1]]]."
          },
          {
            "text": "    if (a===b) continue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]]]."
          },
          {
            "text": "    if (left>right) continue;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]],[4,[0,2,1,-1]]]."
          }
        ]
      },
      {
        "correct": "    parent[left]=right;",
        "why": "Redirecting the representative moves the entire first component.",
        "wrong": [
          {
            "text": "    parent[a]=right;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]]] for [[[4,5],[[2],[],[1,0],[]]],[[2,3],[[]]],[[4,2],[[1,2],[3],[4],[],[]]],[[5,3],[[0]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]]]."
          },
          {
            "text": "    parent[left]=left;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]]]."
          },
          {
            "text": "    parent[right]=right;",
            "why": "Expected [[0,[0,2,1,-1]],[1,[0]]] for [[[0,1],[[2],[],[1,0],[]]],[[1,2],[[]]],[[0,2],[[1,2],[3],[4],[],[]]],[[2,0],[[0]]],[[3,3],[[2],[],[1,0],[]]]]. This version returns [[0,[0,2,1,-1]],[1,[0]],[2,[0,1,1,2,2]],[3,[0]]]."
          }
        ]
      },
      "    out.push([i,await evaluate(payload)]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        10,
        9,
        11,
        12
      ],
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        10,
        9,
        11,
        12
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        10,
        9,
        11,
        12
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-patrol-planner",
    "revision": 1,
    "title": "The Patrol Planner",
    "topics": [
      "Greedy scheduling",
      "Intervals",
      "Sorting"
    ],
    "problem": "Each proposed patrol occupies a half-open interval [start,end) with integer start < end. Select a maximum-size compatible set by earliest finish, resolving equal ends by original input order. Emit in dispatch order. Read the last end before iterating over the sorted row indexes. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Merge touching or overlapping closed intervals [start,end] with start ≤ end. Copy and sort by start. For each interval inspect the final merged interval, append a fresh pair if disjoint, otherwise extend its right edge. Return the intervals in ascending order. Use a numeric tuple for each output pair.",
    "examples": [
      "await solve([[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]) → [[1,[]],[2,[[0,9],[10,10]]]]",
      "await solve([[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]) → [[0,[[-1,5]]],[2,[[0,9],[10,10]]]]"
    ],
    "approach": "An earliest-finishing compatible patrol leaves at least as much room as any other first choice. Repeat on the remaining suffix. Touching patrols share no occupied time. For each accepted payload, apply this rule. Sorted starts guarantee that only the last merged interval can overlap the incoming one. An enclosed interval cannot shrink the union.",
    "complexity": "For n rows, routing takes O(n log n) time with comparison sorting and O(n) space. Add the following cost per evaluated payload. O(n log n) with a comparison sort and O(n) space.",
    "lines": [
      "function evaluate(ranges: number[][]): number[][] {",
      {
        "correct": "  const sorted = ranges.slice();",
        "why": "Copy every interval, including singleton intervals.",
        "wrong": [
          {
            "text": "  const sorted = ranges.slice(1);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[1,2],[10,10]]]]."
          },
          {
            "text": "  const sorted = ranges.slice(0,-1);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,9]]]]."
          },
          {
            "text": "  const sorted = ranges.filter(([a,b])=>a<b);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,9]]]]."
          }
        ]
      },
      {
        "correct": "  sorted.sort(([a],[b])=>a-b);",
        "why": "Visit lower bounds in ascending numeric order.",
        "wrong": [
          {
            "text": "  sorted.sort(([a],[b])=>b-a);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[10,10]]]]."
          },
          {
            "text": "  sorted.sort(([a],[b])=>Math.abs(a)-Math.abs(b));",
            "why": "Expected [[0,[[-8,-3],[3,3],[4,4]]]] for [[[0,1],[[4,4],[3,3],[-8,-3]]]]. This version returns [[0,[[3,3],[4,4]]]]."
          },
          {
            "text": "  sorted.sort(([a],[b])=>0);",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns [[0,[[4,5]]],[2,[[0,9],[10,10]]]]."
          }
        ]
      },
      "  const result: [number,number][] = [];",
      "  for (const [a,b] of sorted) {",
      {
        "correct": "    const last = result.at(-1);",
        "why": "Only the last accumulated interval can still grow.",
        "wrong": [
          {
            "text": "    const last = result[0];",
            "why": "Expected [[0,[[1,2],[4,7]]]] for [[[0,1],[[1,2],[4,6],[5,7]]]]. This version returns [[0,[[1,2],[4,6],[5,7]]]]."
          },
          {
            "text": "    const last = result.at(-2);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,9],[1,2],[10,10]]]]."
          },
          {
            "text": "    const last = result[1];",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,9],[1,2],[10,10]]]]."
          }
        ]
      },
      {
        "correct": "    if (!last || a>last[1]) {",
        "why": "A shared endpoint belongs to both closed intervals.",
        "wrong": [
          {
            "text": "    if (!last || a>=last[1]) {",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns [[0,[[-1,2],[2,4],[4,5]]],[2,[[0,9],[10,10]]]]."
          },
          {
            "text": "    if (!last || b>last[1]) {",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns [[0,[[-1,2],[2,4],[4,5]]],[2,[[0,9],[10,10]]]]."
          },
          {
            "text": "    if (!last || a>last[1]+1) {",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,10]]]]."
          }
        ]
      },
      {
        "correct": "      result.push([a,b]);",
        "why": "Start an independent pair with the original bounds.",
        "wrong": [
          {
            "text": "      result.push([b,a]);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[9,0],[2,1],[10,10]]]]."
          },
          {
            "text": "      result.push([a,a]);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,0],[1,1],[10,10]]]]."
          },
          {
            "text": "      result.push([a,b+1]);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,10]]]]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      last[1] = Math.max(last[1],b);",
        "why": "Keep the farther endpoint even when the incoming interval is nested.",
        "wrong": [
          {
            "text": "      last[1] = b;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,2],[10,10]]]]."
          },
          {
            "text": "      last[1] = Math.min(last[1],b);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,2],[10,10]]]]."
          },
          {
            "text": "      last[1] = Math.max(last[1],a);",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns [[0,[[-1,2],[4,5]]],[2,[[0,9],[10,10]]]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return result;",
        "why": "Return the merged intervals in the accumulated order.",
        "wrong": [
          {
            "text": "  return result.reverse();",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[10,10],[0,9]]]]."
          },
          {
            "text": "  return sorted;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,9],[1,2],[10,10]]]]."
          },
          {
            "text": "  return result.slice(0,1);",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[2,[[0,9]]]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[number,number],Payload][]): Promise<Output> {",
      "  const ids = [...rows.keys()].sort((a,b)=>",
      {
        "correct": "    rows[a][0][1]-rows[b][0][1] ||",
        "why": "Sort by the earliest free time.",
        "wrong": [
          {
            "text": "    rows[a][0][0]-rows[b][0][0] ||",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[0,[[-1,5]]]]."
          },
          {
            "text": "    rows[b][0][1]-rows[a][0][1] ||",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[0,[[-1,5]]]]."
          },
          {
            "text": "    a-b ||",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[0,[[-1,5]]]]."
          }
        ]
      },
      {
        "correct": "    a-b);",
        "why": "Preserve proposal order on equal ends.",
        "wrong": [
          {
            "text": "    b-a);",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns [[1,[]],[2,[[0,9],[10,10]]]]."
          },
          {
            "text": "    rows[a][0][0]-rows[b][0][0]);",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns [[1,[]],[2,[[0,9],[10,10]]]]."
          },
          {
            "text": "    rows[b][0][0]-rows[a][0][0]);",
            "why": "Expected [[0,[[-1,5]]]] for [[[0,4],[[4,5],[-1,2],[2,4]]],[[2,4],[]]]. This version returns [[1,[]]]."
          }
        ]
      },
      {
        "correct": "  let free = -Infinity;",
        "why": "Even a negative start is initially feasible.",
        "wrong": [
          {
            "text": "  let free = 0;",
            "why": "Expected [[0,[[-1,5]]],[2,[[0,9],[10,10]]]] for [[[-3,-1],[[4,5],[-1,2],[2,4]]],[[-4,-1],[]],[[-1,0],[[0,9],[1,2],[10,10]]]]. This version returns []."
          },
          {
            "text": "  let free = Infinity;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns []."
          },
          {
            "text": "  let free = rows.length;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns []."
          }
        ]
      },
      "  const out: Output = [];",
      "  for (const i of ids) {",
      "    const [start,end] = rows[i][0];",
      {
        "correct": "    if (start<free) continue;",
        "why": "Only a strict overlap conflicts.",
        "wrong": [
          {
            "text": "    if (start<=free) continue;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]]]."
          },
          {
            "text": "    if (end<free) continue;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[3,[[1,2],[4,7]]],[2,[[0,9],[10,10]]],[0,[[-1,5]]]]."
          },
          {
            "text": "    if (start>=free) continue;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    free = end;",
        "why": "The selected end becomes the first available instant.",
        "wrong": [
          {
            "text": "    free = start;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[3,[[1,2],[4,7]]],[2,[[0,9],[10,10]]]]."
          },
          {
            "text": "    free = end+1;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]]]."
          },
          {
            "text": "    free = free;",
            "why": "Expected [[1,[]],[2,[[0,9],[10,10]]]] for [[[0,8],[[4,5],[-1,2],[2,4]]],[[0,2],[]],[[2,4],[[0,9],[1,2],[10,10]]],[[1,3],[[1,2],[4,6],[5,7]]]]. This version returns [[1,[]],[3,[[1,2],[4,7]]],[2,[[0,9],[10,10]]],[0,[[-1,5]]]]."
          }
        ]
      },
      "    out.push([i,await evaluate(rows[i][1])]);",
      "  }",
      "  return out;",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-dependency-release",
    "revision": 1,
    "title": "Release the Dependency Queue",
    "topics": [
      "Topological sort",
      "Dependencies",
      "Promises",
      "Errors"
    ],
    "problem": "Metadata lists distinct prerequisite row indexes. Cycles and self-edges are possible. Repeatedly run the lowest-index unfinished row with every prerequisite complete. Stop when none is ready, retaining the runnable prefix. Mark a chosen row before recording its result. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Each job is an integer. A negative job rejects and a nonnegative job doubles. Start one promise per job, wait for every outcome in input order, encode failures as null, count successes including zero and return [count,values].",
    "examples": [
      "await solve([[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]) → [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]]",
      "await solve([[[1],[2,-1,3,-4,5]],[[0],[]],[[],[0]],[[2],[1]],[[4],[-5]]]) → [[2,[1,[0]]],[3,[1,[2]]]]"
    ],
    "approach": "A completed set turns the prerequisite list into a readiness test. Searching from index zero each time lets a newly enabled low index outrank an old ready job. A stalled scan identifies blocked work. For each accepted payload, apply this rule. An independent rejection must leave its position in the result. The settled-result tag narrows the fulfilled branch before its value is read.",
    "complexity": "For n rows, routing takes expected O(n(n+e)) time for e dependencies and O(n) auxiliary space. Add the following cost per evaluated payload. O(n) work and O(n) space for n jobs.",
    "lines": [
      "async function evaluate(jobs: number[]): Promise<[number,(number|null)[]]> {",
      "  const pending = jobs.map(async n=>{",
      {
        "correct": "    if (n<0) throw new Error(\"failed\");",
        "why": "Only negatives reject.",
        "wrong": [
          {
            "text": "    if (n<=0) throw new Error(\"failed\");",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[0,[null]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]]."
          },
          {
            "text": "    if (n>0) throw new Error(\"failed\");",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[2,[null,-2,null,-8,null]]],[3,[0,[null]]]]."
          },
          {
            "text": "    if (n===-1) throw new Error(\"failed\");",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[4,[4,null,6,-8,10]]],[3,[1,[2]]]]."
          }
        ]
      },
      {
        "correct": "    return 2*n;",
        "why": "A successful job doubles its input.",
        "wrong": [
          {
            "text": "    return n+n+1;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[1]]],[0,[3,[5,null,7,null,11]]],[3,[1,[3]]]]."
          },
          {
            "text": "    return n*n;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,9,null,25]]],[3,[1,[1]]]]."
          },
          {
            "text": "    return n;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[2,null,3,null,5]]],[3,[1,[1]]]]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const outcomes = await Promise.allSettled(pending);",
        "why": "Wait for each original task in input order and keep rejections visible.",
        "wrong": [
          {
            "text": "  const outcomes = await Promise.allSettled(pending.reverse());",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[10,null,6,null,4]]],[3,[1,[2]]]]."
          },
          {
            "text": "  const outcomes = await Promise.allSettled([...pending,...pending]);",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[2,[0,0]]],[0,[6,[4,null,6,null,10,4,null,6,null,10]]],[3,[2,[2,2]]]]."
          },
          {
            "text": "  const outcomes = await Promise.allSettled(pending.map(p=>p.catch(()=>0)));",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[5,[4,0,6,0,10]]],[3,[1,[2]]]]."
          }
        ]
      },
      "  const values = outcomes.map(out=>{",
      {
        "correct": "    if (out.status === \"rejected\") return null;",
        "why": "Handle rejection before reading a fulfilled value.",
        "wrong": [
          {
            "text": "    if (out.status === \"fulfilled\") return null;",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "    if (\"value\" in out) return null;",
            "why": "TypeScript rejects this line with TS2339. Property 'value' does not exist on type 'PromiseRejectedResult'."
          },
          {
            "text": "    if (out.status === \"rejected\" || out.value===0) return null;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[0,[null]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]]."
          }
        ]
      },
      {
        "correct": "    return out.value;",
        "why": "Zero remains a successful result.",
        "wrong": [
          {
            "text": "    return out.value || null;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[0,[null]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]]."
          },
          {
            "text": "    return out.value+1;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[1]]],[0,[3,[5,null,7,null,11]]],[3,[1,[3]]]]."
          },
          {
            "text": "    return 0;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[0,null,0,null,0]]],[3,[1,[0]]]]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const count = values.filter(n=>n!==null).length;",
        "why": "Only the null sentinel denotes failure.",
        "wrong": [
          {
            "text": "  const count = values.filter(Boolean).length;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[0,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]]."
          },
          {
            "text": "  const count = values.length;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[5,[4,null,6,null,10]]],[3,[1,[2]]]]."
          },
          {
            "text": "  const count = values.filter(n=>n===null).length;",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[0,[0]]],[0,[2,[4,null,6,null,10]]],[3,[0,[2]]]]."
          }
        ]
      },
      {
        "correct": "  return [count,values];",
        "why": "Preserve order and all positions.",
        "wrong": [
          {
            "text": "  return [count,values.map(n=>n ?? 0)];",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,0,6,0,10]]],[3,[1,[2]]]]."
          },
          {
            "text": "  return [count,values.filter(Boolean)];",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[]]],[0,[3,[4,6,10]]],[3,[1,[2]]]]."
          },
          {
            "text": "  return [count,values.slice(1)];",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[]]],[0,[3,[null,6,null,10]]],[3,[1,[]]]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [number[],Payload][]): Promise<Output> {",
      {
        "correct": "  const done = new Set<number>();",
        "why": "No job has run at the start.",
        "wrong": [
          {
            "text": "  const done = new Set([0]);",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[3,[1,[2]]]]."
          },
          {
            "text": "  const done = new Set(rows.keys());",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns []."
          },
          {
            "text": "  const done = new Set([rows.length-1]);",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]]]."
          }
        ]
      },
      "  const out: Output = [];",
      {
        "correct": "  for (let pass=0;pass<rows.length;pass++) {",
        "why": "Allow one pass for each potentially executable row.",
        "wrong": [
          {
            "text": "  for (let pass=0;pass<rows.length-1;pass++) {",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]]]."
          },
          {
            "text": "  for (let pass=0;pass<1;pass++) {",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]]]."
          },
          {
            "text": "  for (let pass=0;pass<Math.floor(rows.length/2);pass++) {",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]]]."
          }
        ]
      },
      "    const i = rows.findIndex(([needs],id)=>",
      {
        "correct": "      !done.has(id) &&",
        "why": "A completed row cannot be selected twice.",
        "wrong": [
          {
            "text": "      done.has(id) &&",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns []."
          },
          {
            "text": "      id>=done.size &&",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[1,[0,[]]],[1,[0,[]]],[1,[0,[]]]]."
          },
          {
            "text": "      id>0 && !done.has(id) &&",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[2,[1,[0]]],[3,[1,[2]]]]."
          }
        ]
      },
      {
        "correct": "      needs.every(dep=>done.has(dep)));",
        "why": "Every listed prerequisite must actually have completed.",
        "wrong": [
          {
            "text": "      needs.some(dep=>done.has(dep)));",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns []."
          },
          {
            "text": "      needs.every(dep=>dep<done.size));",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[3,[1,[2]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]]]."
          },
          {
            "text": "      needs.every(dep=>dep!==id));",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[0,[3,[4,null,6,null,10]]],[1,[0,[]]],[2,[1,[0]]],[3,[1,[2]]]]."
          }
        ]
      },
      "    if (i<0) break;",
      {
        "correct": "    done.add(i);",
        "why": "Downstream jobs depend on the chosen ID.",
        "wrong": [
          {
            "text": "    done.add(pass);",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[1,[0,[]]],[2,[1,[0]]],[3,[1,[2]]]]."
          },
          {
            "text": "    done.add(i+1);",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[0,[3,[4,null,6,null,10]]],[0,[3,[4,null,6,null,10]]],[0,[3,[4,null,6,null,10]]]]."
          },
          {
            "text": "    done.add(rows.length);",
            "why": "Expected [[1,[0,[]]],[2,[1,[0]]],[0,[3,[4,null,6,null,10]]],[3,[1,[2]]]] for [[[2],[2,-1,3,-4,5]],[[],[]],[[1],[0]],[[],[1]]]. This version returns [[1,[0,[]]],[1,[0,[]]],[1,[0,[]]],[1,[0,[]]]]."
          }
        ]
      },
      "    out.push([i,await evaluate(rows[i][1])]);",
      "  }",
      "  return out;",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-rolling-alarms",
    "revision": 1,
    "title": "Rolling Alarm Champions",
    "topics": [
      "Monotonic queue",
      "Sliding windows",
      "Sliding window",
      "Maps"
    ],
    "problem": "Metadata is an integer severity. For each complete window of three rows emit its maximum-severity row, choosing the newest tie. A winner may repeat. Before appending each row, expire the old front, then discard dominated tails. After appending, skip incomplete windows before reading the front. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Return the length of the longest substring without repeated letters in lowercase ASCII text. Track the most recent position of each letter in one pass.",
    "examples": [
      "await solve([[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]) → [[0,4],[1,0],[4,2],[4,2]]",
      "await solve([[1,\"abracadabra\"],[3,\"\"],[3,\"a\"],[2,\"ab\"],[1,\"aba\"]]) → [[2,1],[2,1],[2,1]]"
    ],
    "approach": "The queue holds increasing positions and strictly decreasing severity. A newer equal or stronger candidate survives longer, so the older one can never win a future window. For each accepted payload, apply this rule. A repeat pushes the window past the earlier position only if it still lies inside. Recording the latest occurrence makes that check constant expected time.",
    "complexity": "For n rows, routing takes O(n) time and O(1) auxiliary space beyond output because the queue holds at most three candidates. Add the following cost per evaluated payload. Expected O(n) time and O(k) space for k distinct letters.",
    "lines": [
      "function evaluate(text: string): number {",
      "  const last = new Map<string,number>();",
      {
        "correct": "  let left = 0;",
        "why": "The initial window begins at zero.",
        "wrong": [
          {
            "text": "  let left = 1;",
            "why": "Expected [[2,1],[2,1],[2,1]] for [[1,\"abracadabra\"],[3,\"\"],[3,\"a\"],[2,\"ab\"],[1,\"aba\"]]. This version returns [[2,0],[2,0],[2,0]]."
          },
          {
            "text": "  let left = text.length;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,0],[1,0],[4,0],[4,0]]."
          },
          {
            "text": "  let left = 2;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[1,0],[4,1],[4,1]]."
          }
        ]
      },
      "  let best = 0;",
      "  for (let i=0; i<text.length; i++) {",
      {
        "correct": "    const c = text[i];",
        "why": "Read the current character, including the final position.",
        "wrong": [
          {
            "text": "    const c = text[0];",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,1],[1,0],[4,1],[4,1]]."
          },
          {
            "text": "    const c = text[i+1];",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[1,0],[4,3],[4,3]]."
          },
          {
            "text": "    const c = text[i%2];",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,2],[1,0],[4,2],[4,2]]."
          }
        ]
      },
      {
        "correct": "    const prior = last.get(c) ?? -1;",
        "why": "Use minus one so a missing character imposes no lower bound.",
        "wrong": [
          {
            "text": "    const prior = last.get(c) ?? 0;",
            "why": "Expected [[2,1],[2,1],[2,1]] for [[1,\"abracadabra\"],[3,\"\"],[3,\"a\"],[2,\"ab\"],[1,\"aba\"]]. This version returns [[2,0],[2,0],[2,0]]."
          },
          {
            "text": "    const prior = last.get(text[0]) ?? -1;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,3],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    const prior = last.size-1;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,6],[1,0],[4,1],[4,1]]."
          }
        ]
      },
      {
        "correct": "    left = Math.max(left,prior+1);",
        "why": "Never move the left endpoint backwards.",
        "wrong": [
          {
            "text": "    left = prior+1;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,7],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    left = Math.max(left,prior);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,5],[1,0],[4,3],[4,3]]."
          },
          {
            "text": "    left = Math.min(left,prior+1);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,11],[1,0],[4,3],[4,3]]."
          }
        ]
      },
      {
        "correct": "    last.set(c, i);",
        "why": "Remember the current absolute position for a later repeat.",
        "wrong": [
          {
            "text": "    last.set(c, left);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,7],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    last.set(c, 0);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,10],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    last.set(c, text.length-i);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,3],[1,0],[4,2],[4,2]]."
          }
        ]
      },
      {
        "correct": "    best = Math.max(best,i-left+1);",
        "why": "Both endpoints belong to the current window.",
        "wrong": [
          {
            "text": "    best = Math.max(best,i-left);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,3],[1,0],[4,1],[4,1]]."
          },
          {
            "text": "    best = i-left+1;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,3],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    best = Math.max(best,last.size);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,5],[1,0],[4,2],[4,2]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return best;",
        "why": "The global best can end well before the final character.",
        "wrong": [
          {
            "text": "  return last.size;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,5],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "  return left;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,8],[1,0],[4,1],[4,1]]."
          },
          {
            "text": "  return text.length;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,11],[1,0],[4,3],[4,3]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [number,Payload][]): Promise<Output> {",
      "  const queue:number[] = [];",
      "  const out: Output = [];",
      "  for (let i=0;i<rows.length;i++) {",
      {
        "correct": "    if (queue[0]<=i-3) queue.shift();",
        "why": "The first valid position is i minus two.",
        "wrong": [
          {
            "text": "    if (queue[0]<i-3) queue.shift();",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[0,4],[4,2],[4,2]]."
          },
          {
            "text": "    if (queue[0]<=i-2) queue.shift();",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[1,0],[3,2],[4,2],[4,2]]."
          },
          {
            "text": "    if (queue[0]===i) queue.shift();",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[0,4],[0,4],[0,4]]."
          }
        ]
      },
      {
        "correct": "    while (queue.length && rows[queue.at(-1)!][0]<=rows[i][0]) queue.pop();",
        "why": "Remove weaker tails and older ties.",
        "wrong": [
          {
            "text": "    while (queue.length && rows[queue.at(-1)!][0]<rows[i][0]) queue.pop();",
            "why": "Expected [[2,1],[2,1],[2,1]] for [[1,\"abracadabra\"],[3,\"\"],[3,\"a\"],[2,\"ab\"],[1,\"aba\"]]. This version returns [[1,0],[1,0],[2,1]]."
          },
          {
            "text": "    while (queue.length && rows[queue.at(-1)!][0]>=rows[i][0]) queue.pop();",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[2,1],[3,2],[3,2],[3,2]]."
          },
          {
            "text": "    while (queue.length && queue.at(-1)!<=i) queue.pop();",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[2,1],[3,2],[4,2],[5,1]]."
          }
        ]
      },
      {
        "correct": "    queue.push(i);",
        "why": "Position records both age and payload identity.",
        "wrong": [
          {
            "text": "    queue.unshift(i);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[2,1],[3,2],[4,2],[5,1]]."
          },
          {
            "text": "    queue.push(0);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[0,4],[0,4],[0,4]]."
          },
          {
            "text": "    queue.push(rows[i][0]);",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version throws TypeError."
          }
        ]
      },
      {
        "correct": "    if (i<2) continue;",
        "why": "The third arrival completes the first window.",
        "wrong": [
          {
            "text": "    if (i<=2) continue;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    if (i<1) continue;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[0,4],[1,0],[4,2],[4,2]]."
          },
          {
            "text": "    if (i===2) continue;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[0,4],[1,0],[4,2],[4,2]]."
          }
        ]
      },
      {
        "correct": "    const best = queue[0];",
        "why": "The oldest surviving candidate has the greatest severity.",
        "wrong": [
          {
            "text": "    const best = queue.at(-1)!;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[2,1],[3,2],[4,2],[5,1]]."
          },
          {
            "text": "    const best = i;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[2,1],[3,2],[4,2],[5,1]]."
          },
          {
            "text": "    const best = i-2;",
            "why": "Expected [[0,4],[1,0],[4,2],[4,2]] for [[9,\"abracadabra\"],[2,\"\"],[1,\"a\"],[1,\"ab\"],[4,\"aba\"],[3,\"bb\"]]. This version returns [[0,4],[1,0],[2,1],[3,2]]."
          }
        ]
      },
      "    out.push([best,await evaluate(rows[best][1])]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-offset-drain",
    "revision": 1,
    "title": "Drain the Offset Gap",
    "topics": [
      "Message queues",
      "Idempotency",
      "Time"
    ],
    "problem": "Metadata is a nonnegative offset. Buffer out-of-order arrivals. Starting with offset zero, emit only the contiguous prefix, in offset order. First arrival wins a duplicate even if it was already emitted. Leave anything beyond the first gap buffered. Check the offset against the cursor before consulting the buffer. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. For a positive integer TTL and chronological [tick,key] events at nonnegative integer ticks, accept a key only when it has no active lease. Each admission starts a lease for TTL ticks, excluding its expiry tick. Denials never renew leases. Return the admission count and one boolean per event.",
    "examples": [
      "await solve([[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]) → [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]]",
      "await solve([[0,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]) → [[0,[2,[true,false,true,false]]]]"
    ],
    "approach": "The cursor separates published offsets from buffered ones. Recording only the first copy makes replay harmless. One gap closure can release several rows. For each accepted payload, apply this rule. Remember an absolute deadline per key. A lookup and comparison suffice, even at an exact expiry tick.",
    "complexity": "For n rows, routing takes expected O(n) time and O(n) space. Each accepted offset enters and leaves the buffer once. Add the following cost per evaluated payload. Expected O(n) time and O(n) space.",
    "lines": [
      "function evaluate([ttl,events]: [number,number[][]]): [number,boolean[]] {",
      {
        "correct": "  const expiry = new Map<number,number>();",
        "why": "Initially every key is eligible.",
        "wrong": [
          {
            "text": "  const expiry = new Map([[0,ttl]]);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[2,[true,false,false,true,false]]],[3,[1,[false,false,true,false]]],[0,[1,[false,false,true,false]]]]."
          },
          {
            "text": "  const expiry = new Map([[1,ttl]]);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[2,[false,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]]."
          },
          {
            "text": "  const expiry = new Map([[0,Infinity]]);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[2,[true,false,false,true,false]]],[3,[0,[false,false,false,false]]],[0,[0,[false,false,false,false]]]]."
          }
        ]
      },
      {
        "correct": "  let count = 0;",
        "why": "Count admissions from zero.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[4,[true,true,false,true,false]]],[3,[3,[true,false,true,false]]],[0,[3,[true,false,true,false]]]]."
          },
          {
            "text": "  let count = -1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[2,[true,true,false,true,false]]],[3,[1,[true,false,true,false]]],[0,[1,[true,false,true,false]]]]."
          },
          {
            "text": "  let count = ttl;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[6,[true,true,false,true,false]]],[3,[4,[true,false,true,false]]],[0,[4,[true,false,true,false]]]]."
          }
        ]
      },
      "  const flags: boolean[] = [];",
      "  for (const [now,key] of events) {",
      {
        "correct": "    const end = expiry.get(key) ?? -1;",
        "why": "Only this key can suppress the current event.",
        "wrong": [
          {
            "text": "    const end = expiry.get(key) ?? ttl;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[1,[false,false,false,true,false]]],[3,[1,[false,false,true,false]]],[0,[1,[false,false,true,false]]]]."
          },
          {
            "text": "    const end = expiry.get(0) ?? -1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[4,[true,true,false,true,true]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]]."
          },
          {
            "text": "    const end = expiry.get(now) ?? -1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[5,[true,true,true,true,true]]],[3,[4,[true,true,true,true]]],[0,[4,[true,true,true,true]]]]."
          }
        ]
      },
      {
        "correct": "    const ok = now>=end;",
        "why": "At expiry the previous lease has ended.",
        "wrong": [
          {
            "text": "    const ok = now>end;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,false,true]]],[3,[1,[true,false,false,false]]],[0,[1,[true,false,false,false]]]]."
          },
          {
            "text": "    const ok = now<=end;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[0,[false,false,false,false,false]]],[3,[0,[false,false,false,false]]],[0,[0,[false,false,false,false]]]]."
          },
          {
            "text": "    const ok = now===end;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[0,[false,false,false,false,false]]],[3,[0,[false,false,false,false]]],[0,[0,[false,false,false,false]]]]."
          }
        ]
      },
      "    flags.push(ok);",
      "    if (ok) {",
      {
        "correct": "      expiry.set(key, now+ttl);",
        "why": "Renew from the actual admission time.",
        "wrong": [
          {
            "text": "      expiry.set(key, ttl);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[4,[true,true,false,true,true]]],[3,[3,[true,false,true,true]]],[0,[3,[true,false,true,true]]]]."
          },
          {
            "text": "      expiry.set(key, now);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[5,[true,true,true,true,true]]],[3,[4,[true,true,true,true]]],[0,[4,[true,true,true,true]]]]."
          },
          {
            "text": "      expiry.set(key, now+ttl+1);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,false,true]]],[3,[1,[true,false,false,false]]],[0,[1,[true,false,false,false]]]]."
          }
        ]
      },
      {
        "correct": "      count += 1;",
        "why": "Each accepted event counts once.",
        "wrong": [
          {
            "text": "      count += ttl;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[9,[true,true,false,true,false]]],[3,[4,[true,false,true,false]]],[0,[4,[true,false,true,false]]]]."
          },
          {
            "text": "      count += key;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[2,[true,true,false,true,false]]],[3,[0,[true,false,true,false]]],[0,[0,[true,false,true,false]]]]."
          },
          {
            "text": "      count = 1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[1,[true,true,false,true,false]]],[3,[1,[true,false,true,false]]],[0,[1,[true,false,true,false]]]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [count,flags];",
        "why": "Retain a decision for each event, including denials.",
        "wrong": [
          {
            "text": "  return [events.length,flags];",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[5,[true,true,false,true,false]]],[3,[4,[true,false,true,false]]],[0,[4,[true,false,true,false]]]]."
          },
          {
            "text": "  return [count,flags.reverse()];",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[false,true,false,true,true]]],[3,[2,[false,true,false,true]]],[0,[2,[false,true,false,true]]]]."
          },
          {
            "text": "  return [count,flags.filter(Boolean)];",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,true]]],[3,[2,[true,true]]],[0,[2,[true,true]]]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [number,Payload][]): Promise<Output> {",
      "  const waiting = new Map<number,number>();",
      {
        "correct": "  let next = 0;",
        "why": "The stream begins at offset zero.",
        "wrong": [
          {
            "text": "  let next = 1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]]."
          },
          {
            "text": "  let next = -1;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns []."
          },
          {
            "text": "  let next = rows.length;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns []."
          }
        ]
      },
      "  const out: Output = [];",
      "  for (const [i,[offset]] of rows.entries()) {",
      {
        "correct": "    if (offset<next || waiting.has(offset)) continue;",
        "why": "Ignore both published offsets and duplicates already buffered.",
        "wrong": [
          {
            "text": "    if (offset<=next || waiting.has(offset)) continue;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns []."
          },
          {
            "text": "    if (offset<next) continue;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[1,[0,[]]]]."
          },
          {
            "text": "    if (offset!==next) continue;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]]]."
          }
        ]
      },
      {
        "correct": "    waiting.set(offset,i);",
        "why": "Keep the row that first carried this offset.",
        "wrong": [
          {
            "text": "    waiting.set(offset,offset);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[0,[2,[true,false,true,false]]],[1,[0,[]]],[2,[3,[true,true,false,true,false]]]]."
          },
          {
            "text": "    waiting.set(offset,next);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[0,[2,[true,false,true,false]]],[1,[0,[]]],[0,[2,[true,false,true,false]]]]."
          },
          {
            "text": "    waiting.set(offset,0);",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[0,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]]."
          }
        ]
      },
      {
        "correct": "    while (waiting.has(next)) {",
        "why": "Drain for as long as the next consecutive item exists.",
        "wrong": [
          {
            "text": "    while (waiting.has(next+1) && waiting.has(next)) {",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]]]."
          },
          {
            "text": "    while (waiting.has(next) && next<i) {",
            "why": "Expected [[3,[2,[true,false,true,false]]],[2,[3,[true,true,false,true,false]]],[1,[0,[]]],[0,[2,[true,false,true,false]]]] for [[3,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[1,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[0,[2,[[0,0],[1,0],[2,0],[2,0]]]]]. This version returns [[3,[2,[true,false,true,false]]],[2,[3,[true,true,false,true,false]]],[1,[0,[]]]]."
          },
          {
            "text": "    while (waiting.has(next) && next===offset) {",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]]]."
          }
        ]
      },
      {
        "correct": "      const id = waiting.get(next)!;",
        "why": "Resolve the cursor back to the first arrival.",
        "wrong": [
          {
            "text": "      const id = next;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[0,[2,[true,false,true,false]]],[1,[0,[]]],[2,[3,[true,true,false,true,false]]]]."
          },
          {
            "text": "      const id = i;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[3,[2,[true,false,true,false]]]]."
          },
          {
            "text": "      const id = offset;",
            "why": "Expected [[2,[3,[true,true,false,true,false]]],[3,[2,[true,false,true,false]]],[0,[2,[true,false,true,false]]]] for [[2,[2,[[0,0],[1,0],[2,0],[2,0]]]],[2,[1,[]]],[0,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]],[1,[2,[[0,0],[1,0],[2,0],[2,0]]]],[0,[1,[]]],[4,[3,[[0,1],[0,0],[2,1],[3,1],[5,1]]]]]. This version returns [[0,[2,[true,false,true,false]]],[1,[0,[]]],[1,[0,[]]]]."
          }
        ]
      },
      "      waiting.delete(next++);",
      "      out.push([id,await evaluate(rows[id][1])]);",
      "    }",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        2,
        3,
        5,
        4,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        1,
        0,
        2,
        3,
        5,
        4,
        6,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-dispute-vote",
    "revision": 1,
    "title": "The Disputed Transcription",
    "topics": [
      "Quorums",
      "Voting",
      "Dynamic programming",
      "Strings"
    ],
    "problem": "Each metadata pair [scribe, spelling] casts a vote. Only a scribe’s first vote counts, even if they later change spelling. Emit the row where a spelling first reaches three distinct votes and stop immediately. Keep exact case. Reject duplicates, register the scribe, compute support, store the tally, then test for quorum. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Compute Levenshtein distance between two lowercase ASCII strings using two rows. Initialize empty-prefix costs, then for each source letter start the next row, compute substitution, deletion and insertion costs in any order, take the minimum and read the final full-prefix cell.",
    "examples": [
      "await solve([[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]) → [[3,0]]",
      "await solve([[[\"a\",\"x\"],[\"kitten\",\"sitting\"]],[[\"a\",\"y\"],[\"\",\"abc\"]],[[\"b\",\"y\"],[\"ab\",\"\"]],[[\"c\",\"y\"],[\"a\",\"a\"]]]) → []"
    ],
    "approach": "Two separate keys matter. A set enforces voter uniqueness across all spellings. A map counts support per spelling and identifies the first quorum in stream order. For each accepted payload, apply this rule. The final action is a substitution or match, deletion, or insertion. Those actions refer to the diagonal, upper and left neighbors respectively.",
    "complexity": "For n rows, routing takes expected O(n) time and O(n) space for bounded-length keys. Add the following cost per evaluated payload. O(mn+m+n) time and O(n) space for source length m and target length n.",
    "lines": [
      "function evaluate([a,b]: string[]): number {",
      {
        "correct": "  let prev = Array.from({length:b.length+1},(_,j)=>j);",
        "why": "An empty source needs one insertion per target character.",
        "wrong": [
          {
            "text": "  let prev = Array.from({length:b.length+1},(_,j)=>0);",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"\",\"abc\"]],[[\"c\",\"X\"],[\"\",\"abc\"]]]. This version returns [[2,0]]."
          },
          {
            "text": "  let prev = Array.from({length:b.length+1},(_,j)=>j+1);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,1]]."
          },
          {
            "text": "  let prev = Array.from({length:b.length+1},(_,j)=>b.length-j);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,1]]."
          }
        ]
      },
      "  for (let i=1; i<=a.length; i++) {",
      {
        "correct": "    const row = [i];",
        "why": "An empty target needs one deletion per source character.",
        "wrong": [
          {
            "text": "    const row = [0];",
            "why": "Expected [[2,2]] for [[[\"a\",\"X\"],[\"ab\",\"\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"ab\",\"\"]]]. This version returns [[2,0]]."
          },
          {
            "text": "    const row = [i-1];",
            "why": "Expected [[2,2]] for [[[\"a\",\"X\"],[\"ab\",\"\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"ab\",\"\"]]]. This version returns [[2,1]]."
          },
          {
            "text": "    const row = [a.length];",
            "why": "Expected [[2,1]] for [[[\"a\",\"X\"],[\"ab\",\"b\"]],[[\"b\",\"X\"],[\"ab\",\"b\"]],[[\"c\",\"X\"],[\"ab\",\"b\"]]]. This version returns [[2,2]]."
          }
        ]
      },
      "    for (let j=1; j<=b.length; j++) {",
      {
        "correct": "      const sub = prev[j-1]+Number(a[i-1]!==b[j-1]);",
        "why": "The diagonal consumes both characters and charges only a mismatch.",
        "wrong": [
          {
            "text": "      const sub = prev[j]+Number(a[i-1]!==b[j-1]);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,1]]."
          },
          {
            "text": "      const sub = prev[j-1]+1;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,1]]."
          },
          {
            "text": "      const sub = prev[j-1];",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"b\",\"X\"],[\"kitten\",\"sitting\"]],[[\"c\",\"X\"],[\"kitten\",\"sitting\"]]]. This version returns [[2,1]]."
          }
        ]
      },
      {
        "correct": "      const del = prev[j]+1;",
        "why": "Deleting consumes one source character from the previous row.",
        "wrong": [
          {
            "text": "      const del = prev[j];",
            "why": "Expected [[2,1]] for [[[\"a\",\"X\"],[\"abc\",\"ac\"]],[[\"b\",\"X\"],[\"abc\",\"ac\"]],[[\"c\",\"X\"],[\"abc\",\"ac\"]]]. This version returns [[2,0]]."
          },
          {
            "text": "      const del = prev[j]+2;",
            "why": "Expected [[2,1]] for [[[\"a\",\"X\"],[\"abc\",\"ac\"]],[[\"b\",\"X\"],[\"abc\",\"ac\"]],[[\"c\",\"X\"],[\"abc\",\"ac\"]]]. This version returns [[2,2]]."
          },
          {
            "text": "      const del = prev[j-1]+1;",
            "why": "Expected [[2,1]] for [[[\"a\",\"X\"],[\"abc\",\"ac\"]],[[\"b\",\"X\"],[\"abc\",\"ac\"]],[[\"c\",\"X\"],[\"abc\",\"ac\"]]]. This version returns [[2,2]]."
          }
        ]
      },
      {
        "correct": "      const ins = row[j-1]+1;",
        "why": "Inserting consumes one target character from the current row.",
        "wrong": [
          {
            "text": "      const ins = row[j-1];",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"b\",\"X\"],[\"kitten\",\"sitting\"]],[[\"c\",\"X\"],[\"kitten\",\"sitting\"]]]. This version returns [[2,2]]."
          },
          {
            "text": "      const ins = row[j-1]+2;",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"b\",\"X\"],[\"kitten\",\"sitting\"]],[[\"c\",\"X\"],[\"kitten\",\"sitting\"]]]. This version returns [[2,4]]."
          },
          {
            "text": "      const ins = prev[j]+1;",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"b\",\"X\"],[\"kitten\",\"sitting\"]],[[\"c\",\"X\"],[\"kitten\",\"sitting\"]]]. This version returns [[2,6]]."
          }
        ]
      },
      {
        "correct": "      row.push(Math.min(sub,del,ins));",
        "why": "Choose the least expensive final action.",
        "wrong": [
          {
            "text": "      row.push(Math.max(sub,del,ins));",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,2]]."
          },
          {
            "text": "      row.push(Math.min(del,ins));",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,2]]."
          },
          {
            "text": "      row.push(sub);",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"b\",\"X\"],[\"kitten\",\"sitting\"]],[[\"c\",\"X\"],[\"kitten\",\"sitting\"]]]. This version returns [[2,6]]."
          }
        ]
      },
      "    }",
      "    prev = row;",
      "  }",
      {
        "correct": "  return prev[b.length];",
        "why": "The final cell covers both complete strings.",
        "wrong": [
          {
            "text": "  return prev[0];",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,1]]."
          },
          {
            "text": "  return prev[b.length-1] ?? 0;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[3,1]]."
          },
          {
            "text": "  return Math.min(...prev);",
            "why": "Expected [[2,3]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"b\",\"X\"],[\"kitten\",\"sitting\"]],[[\"c\",\"X\"],[\"kitten\",\"sitting\"]]]. This version returns [[2,2]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[string,string],Payload][]): Promise<Output> {",
      "  const voters = new Set<string>(), tally = new Map<string,number>();",
      "  for (const [i,[[who,word],payload]] of rows.entries()) {",
      {
        "correct": "    if (voters.has(who)) continue;",
        "why": "A returning scribe cannot vote for another spelling.",
        "wrong": [
          {
            "text": "    if (voters.has(word)) continue;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[2,2]]."
          },
          {
            "text": "    if (tally.has(word)) continue;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    if (voters.has(who.toLowerCase())) continue;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"A\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"z\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]],[[\"d\",\"X\"],[\"ab\",\"b\"]]]. This version returns [[4,1]]."
          }
        ]
      },
      {
        "correct": "    voters.add(who);",
        "why": "Deduplicate exact voter identities across the entire dispute.",
        "wrong": [
          {
            "text": "    voters.add(word);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[2,2]]."
          },
          {
            "text": "    voters.add(String(i));",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[2,2]]."
          },
          {
            "text": "    voters.add(who.toLowerCase());",
            "why": "Expected [] for [[[\"A\",\"X\"],[\"kitten\",\"sitting\"]],[[\"A\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]]]. This version returns [[2,2]]."
          }
        ]
      },
      {
        "correct": "    const count = (tally.get(word) ?? 0)+1;",
        "why": "Increment the exact spelling’s counter.",
        "wrong": [
          {
            "text": "    const count = (tally.get(who) ?? 0)+1;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    const count = voters.size;",
            "why": "Expected [] for [[[\"a\",\"x\"],[\"kitten\",\"sitting\"]],[[\"a\",\"y\"],[\"\",\"abc\"]],[[\"b\",\"y\"],[\"ab\",\"\"]],[[\"c\",\"y\"],[\"a\",\"a\"]]]. This version returns [[3,0]]."
          },
          {
            "text": "    const count = (tally.get(word.toLowerCase()) ?? 0)+1;",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    tally.set(word,count);",
        "why": "Preserve the cumulative vote count for later voters.",
        "wrong": [
          {
            "text": "    tally.set(who,count);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    tally.set(word,i+1);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    tally.set(word,1);",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          }
        ]
      },
      {
        "correct": "    if (count===3) return [[i,await evaluate(payload)]];",
        "why": "Terminate on the third distinct endorsement.",
        "wrong": [
          {
            "text": "    if (count===2) return [[i,await evaluate(payload)]];",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns [[2,2]]."
          },
          {
            "text": "    if (count>3) return [[i,await evaluate(payload)]];",
            "why": "Expected [[3,0]] for [[[\"a\",\"X\"],[\"kitten\",\"sitting\"]],[[\"a\",\"X\"],[\"\",\"abc\"]],[[\"b\",\"X\"],[\"ab\",\"\"]],[[\"c\",\"X\"],[\"a\",\"a\"]]]. This version returns []."
          },
          {
            "text": "    if (voters.size===3) return [[i,await evaluate(payload)]];",
            "why": "Expected [] for [[[\"a\",\"x\"],[\"kitten\",\"sitting\"]],[[\"a\",\"y\"],[\"\",\"abc\"]],[[\"b\",\"y\"],[\"ab\",\"\"]],[[\"c\",\"y\"],[\"a\",\"a\"]]]. This version returns [[3,0]]."
          }
        ]
      },
      "  }",
      "  return [];",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        2,
        4,
        3,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        3,
        4,
        2,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        4,
        2,
        3,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        4,
        3,
        2,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-undo-archive",
    "revision": 1,
    "title": "Undo Across a Fork",
    "topics": [
      "Undo and redo",
      "Stacks",
      "Prefix sums",
      "Maps"
    ],
    "problem": "Metadata is append, undo or redo. Append adds a live row and erases the redo history. Undo moves the latest live row to redo. Redo restores the latest undone row. Ignore impossible actions. Emit the final live history from oldest to newest. Clear redo before appending. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Count the nonempty contiguous runs of integers summing to target. Overlapping runs count separately. Use a frequency map of earlier prefix sums, including the empty prefix.",
    "examples": [
      "await solve([[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]) → [[0,1]]",
      "await solve([[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"append\",[[],2]],[\"redo\",[[],-1]]]) → [[4,0]]"
    ],
    "approach": "A pair of stacks records the two sides of the editing cursor. Appending after undo starts a new branch, which invalidates every pending redo. For each accepted payload, apply this rule. Two prefixes differing by target delimit one matching run. Looking up before inserting avoids counting an empty run when target is zero.",
    "complexity": "For n rows, routing takes O(n) time and O(n) space. Add the following cost per evaluated payload. Expected O(n) time and O(n) space.",
    "lines": [
      "function evaluate([xs,target]: [number[],number]): number {",
      {
        "correct": "  const seen = new Map([[0,1]]);",
        "why": "The empty prefix occurs once and allows runs starting at zero.",
        "wrong": [
          {
            "text": "  const seen = new Map<number,number>();",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          },
          {
            "text": "  const seen = new Map([[target,1]]);",
            "why": "Expected [[0,1]] for [[\"append\",[[3,1,2],2]]]. This version returns [[0,2]]."
          },
          {
            "text": "  const seen = new Map([[0,2]]);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,2]]."
          }
        ]
      },
      {
        "correct": "  let sum = 0;",
        "why": "No elements have entered the sum.",
        "wrong": [
          {
            "text": "  let sum = 1;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          },
          {
            "text": "  let sum = -1;",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,1],[2,3]]."
          },
          {
            "text": "  let sum = xs.length;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          }
        ]
      },
      {
        "correct": "  let count = 0;",
        "why": "No nonempty matching runs exist initially.",
        "wrong": [
          {
            "text": "  let count = 1;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,2]]."
          },
          {
            "text": "  let count = -1;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          },
          {
            "text": "  let count = target;",
            "why": "Expected [[4,0]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"append\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[4,2]]."
          }
        ]
      },
      "  for (const x of xs) {",
      {
        "correct": "    sum += x;",
        "why": "Keep the signed prefix total.",
        "wrong": [
          {
            "text": "    sum -= x;",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,1],[2,2]]."
          },
          {
            "text": "    sum = x;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          },
          {
            "text": "    sum += Math.abs(x);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          }
        ]
      },
      {
        "correct": "    const needed = sum-target;",
        "why": "The current prefix minus the earlier prefix must equal target.",
        "wrong": [
          {
            "text": "    const needed = target-sum;",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,2],[2,0]]."
          },
          {
            "text": "    const needed = target;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,6]]."
          },
          {
            "text": "    const needed = x-target;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,0]]."
          }
        ]
      },
      {
        "correct": "    count += seen.get(needed) ?? 0;",
        "why": "Every matching earlier position starts a separate run.",
        "wrong": [
          {
            "text": "    count += Number(seen.has(needed));",
            "why": "Expected [[0,4]] for [[\"append\",[[0,-1,0],-1]]]. This version returns [[0,2]]."
          },
          {
            "text": "    count += seen.get(needed) ?? 1;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,5]]."
          },
          {
            "text": "    count += seen.get(sum) ?? 0;",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,1],[2,1]]."
          }
        ]
      },
      {
        "correct": "    seen.set(sum, (seen.get(sum) ?? 0)+1);",
        "why": "Count the current prefix for future endpoints only.",
        "wrong": [
          {
            "text": "    seen.set(sum, 1);",
            "why": "Expected [[0,4]] for [[\"append\",[[0,-1,0],-1]]]. This version returns [[0,2]]."
          },
          {
            "text": "    seen.set(sum, count);",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,2],[2,0]]."
          },
          {
            "text": "    seen.set(sum, seen.size);",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,2],[2,3]]."
          }
        ]
      },
      "  }",
      "  return count;",
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [string,Payload][]): Promise<Output> {",
      "  const live:number[] = [], undone:number[] = [];",
      "  for (const [i,[action]] of rows.entries()) {",
      "    if (action===\"append\") {",
      {
        "correct": "      undone.length=0;",
        "why": "A new edit discards the entire forward branch.",
        "wrong": [
          {
            "text": "      undone.pop();",
            "why": "Expected [[4,0]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"append\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[4,0],[1,2]]."
          },
          {
            "text": "      live.length=0;",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[1,2]]."
          },
          {
            "text": "      undone.push(i);",
            "why": "Expected [[4,0]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"append\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[4,0],[4,0]]."
          }
        ]
      },
      {
        "correct": "      live.push(i);",
        "why": "Preserve the identity and chronological order of new edits.",
        "wrong": [
          {
            "text": "      live.unshift(i);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[1,2]]."
          },
          {
            "text": "      live.push(live.length);",
            "why": "Expected [[4,0]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"append\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[0,1]]."
          },
          {
            "text": "      live.push(0);",
            "why": "Expected [[4,0]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"append\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[0,1]]."
          }
        ]
      },
      "    } else if (action===\"undo\") {",
      {
        "correct": "      if (live.length) undone.push(live.pop()!);",
        "why": "Transfer the newest live entry.",
        "wrong": [
          {
            "text": "      if (live.length) undone.push(live.shift()!);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[1,2]]."
          },
          {
            "text": "      if (live.length) undone.push(live.at(-1)!);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,1],[1,2],[1,2]]."
          },
          {
            "text": "      if (live.length) undone.push(i);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[0,1],[1,2],[3,0]]."
          }
        ]
      },
      "    } else if (undone.length) {",
      {
        "correct": "      live.push(undone.pop()!);",
        "why": "Restore the most recently undone entry first.",
        "wrong": [
          {
            "text": "      live.push(undone.shift()!);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[1,2]]."
          },
          {
            "text": "      live.push(undone.at(-1)!);",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[1,2],[2,2],[2,2]]."
          },
          {
            "text": "      live.push(i);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[4,0]]."
          }
        ]
      },
      "    }",
      "  }",
      "  const out: Output = [];",
      {
        "correct": "  for (const id of live) out.push([id,await evaluate(rows[id][1])]);",
        "why": "Only the current branch survives.",
        "wrong": [
          {
            "text": "  for (const id of undone) out.push([id,await evaluate(rows[id][1])]);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns [[1,2]]."
          },
          {
            "text": "  for (const id of live.reverse()) out.push([id,await evaluate(rows[id][1])]);",
            "why": "Expected [[1,2],[2,2]] for [[\"undo\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"append\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]],[\"redo\",[[],-1]]]. This version returns [[2,2],[1,2]]."
          },
          {
            "text": "  for (const id of live.slice(1)) out.push([id,await evaluate(rows[id][1])]);",
            "why": "Expected [[0,1]] for [[\"append\",[[2,-1,3,-4,5],0]],[\"append\",[[2,-1,3,-4,5],2]],[\"undo\",[[2,-1,3,-4,5],-1]],[\"undo\",[[],0]],[\"redo\",[[],2]]]. This version returns []."
          }
        ]
      },
      "  return out;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        2,
        1,
        0,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        1,
        2,
        0,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        2,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        2,
        0,
        1,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-circuit-probes",
    "revision": 1,
    "title": "Half-Open Circuit",
    "topics": [
      "Fault tolerance",
      "State machines",
      "Rate limiting",
      "Time"
    ],
    "problem": "Metadata is [tick, success] in nondecreasing nonnegative integer time. Admit requests until two consecutive admitted failures open the circuit for five ticks. Ignore blocked observations. The first admission at or beyond expiry is a probe. A failed probe opens for another five ticks, a success resets the streak. Emit admitted rows. Initialize streak before deadline and update streak before deadline. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. A bucket starts full, gains one token per tick up to its positive integer capacity, and spends one token per admission. Process requests in chronological order at nonnegative integer ticks, including ties. Admit exactly when a token is available. Return one boolean per request.",
    "examples": [
      "await solve([[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]) → [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]]",
      "await solve([[[0,false],[2,[0,0,0,1,1]]],[[1,true],[1,[]]],[[2,false],[1,[9,9,9,10]]],[[3,false],[3,[0,0,0,0,1,2,2]]],[[4,true],[2,[5,5,5,5,6,6]]]]) → [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]]]"
    ],
    "approach": "Keeping the failure streak saturated or higher while open makes each failed probe reopen immediately. Ignored traffic cannot extend the deadline or reset the streak. For each accepted payload, apply this rule. Refilling from elapsed time avoids manufacturing tokens on simultaneous requests. Clamp before charging so idle time cannot accumulate unlimited credit.",
    "complexity": "For n rows, routing takes O(n) time and O(1) auxiliary space beyond output. Add the following cost per evaluated payload. O(n) time and O(1) auxiliary space excluding decisions.",
    "lines": [
      "function evaluate([capacity,ticks]: [number,number[]]): boolean[] {",
      {
        "correct": "  let tokens = capacity;",
        "why": "Initial credit equals the full capacity.",
        "wrong": [
          {
            "text": "  let tokens = 0;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[false,false,false,true,false]],[1,[]],[3,[false,false,false,false,true,true,false]],[5,[false,false,false,true,false]]]."
          },
          {
            "text": "  let tokens = 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,true,false]],[1,[]],[3,[true,false,false,false,true,true,false]],[5,[true,false,false,true,false]]]."
          },
          {
            "text": "  let tokens = capacity-1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,true,false]],[1,[]],[3,[true,true,false,false,true,true,false]],[5,[true,false,false,true,false]]]."
          }
        ]
      },
      {
        "correct": "  let prior = 0;",
        "why": "Time starts at tick zero.",
        "wrong": [
          {
            "text": "  let prior = 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,true,false]],[1,[]],[3,[true,true,false,false,true,true,false]],[5,[true,false,false,true,false]]]."
          },
          {
            "text": "  let prior = capacity;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[false,false,false,true,false]],[1,[]],[3,[false,false,false,false,true,true,false]],[5,[false,false,false,true,false]]]."
          },
          {
            "text": "  let prior = ticks.length;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[false,false,false,false,false]],[1,[]],[3,[false,false,false,false,false,false,false]],[5,[false,false,false,false,false]]]."
          }
        ]
      },
      "  const out: boolean[] = [];",
      "  for (const now of ticks) {",
      {
        "correct": "    const elapsed = now-prior;",
        "why": "Only time since the previous observation can refill tokens.",
        "wrong": [
          {
            "text": "    const elapsed = now;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,true]],[1,[]],[3,[true,true,true,false,true,true,true]],[5,[true,true,false,true,true]]]."
          },
          {
            "text": "    const elapsed = prior-now;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,false,false]],[1,[]],[3,[true,true,true,false,false,false,false]],[5,[true,true,false,false,false]]]."
          },
          {
            "text": "    const elapsed = 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,true,true,true]],[1,[]],[3,[true,true,true,true,true,true,true]],[5,[true,true,true,true,true]]]."
          }
        ]
      },
      {
        "correct": "    tokens = Math.min(capacity,tokens+elapsed);",
        "why": "Discard stored excess before admitting this request.",
        "wrong": [
          {
            "text": "    tokens = tokens+elapsed;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,true],[1,[]]],[[2,false],[1,[9,9,9,10]]],[[3,false],[3,[0,0,0,0,1,2,2]]],[[4,true],[2,[5,5,5,5,6,6]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,true,true,true]],[3,[true,true,true,false,true,true,false]]]."
          },
          {
            "text": "    tokens = Math.max(capacity,tokens+elapsed);",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,true,true,true]],[1,[]],[3,[true,true,true,true,true,true,true]],[5,[true,true,true,true,true]]]."
          },
          {
            "text": "    tokens = Math.min(capacity,elapsed);",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[false,false,false,true,false]],[1,[]],[3,[false,false,false,false,true,true,false]],[5,[false,false,false,true,false]]]."
          }
        ]
      },
      {
        "correct": "    const ok = tokens>=1;",
        "why": "One available token suffices.",
        "wrong": [
          {
            "text": "    const ok = tokens>1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,true,false]],[1,[]],[3,[true,true,false,false,true,true,false]],[5,[true,false,false,true,false]]]."
          },
          {
            "text": "    const ok = tokens===1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[false,false,false,false,false]],[1,[]],[3,[false,false,false,false,false,false,false]],[5,[false,false,false,false,false]]]."
          },
          {
            "text": "    const ok = tokens>=0;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,true,true,false]],[1,[]],[3,[true,true,true,true,true,true,false]],[5,[true,true,true,true,false]]]."
          }
        ]
      },
      "    out.push(ok);",
      {
        "correct": "    if (ok) tokens -= 1;",
        "why": "An admission costs exactly one token.",
        "wrong": [
          {
            "text": "    if (ok) tokens += 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,true,true,true]],[1,[]],[3,[true,true,true,true,true,true,true]],[5,[true,true,true,true,true]]]."
          },
          {
            "text": "    if (ok) tokens = 0;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,true,false]],[1,[]],[3,[true,false,false,false,true,true,false]],[5,[true,false,false,true,false]]]."
          },
          {
            "text": "    if (ok) tokens -= 2;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,true,false]],[1,[]],[3,[true,true,false,false,false,true,false]],[5,[true,false,false,true,false]]]."
          }
        ]
      },
      {
        "correct": "    prior = now;",
        "why": "Advance the baseline to the observed timestamp.",
        "wrong": [
          {
            "text": "    prior = elapsed;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,true]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "    prior = now+1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,false,false]],[1,[]],[3,[true,true,false,false,false,false,false]],[5,[true,false,false,false,false]]]."
          },
          {
            "text": "    prior = prior+1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,false,false,false,false]],[1,[]],[3,[true,true,false,false,false,false,false]],[5,[true,false,false,false,false]]]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[number,boolean],Payload][]): Promise<Output> {",
      {
        "correct": "  let failures = 0;",
        "why": "A healthy circuit has seen no failures.",
        "wrong": [
          {
            "text": "  let failures = 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "  let failures = 2;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "  let failures = -1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          }
        ]
      },
      {
        "correct": "  let until = 0;",
        "why": "Tick zero is initially admissible.",
        "wrong": [
          {
            "text": "  let until = 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "  let until = 5;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "  let until = Infinity;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns []."
          }
        ]
      },
      "  const out: Output = [];",
      "  for (const [i,[[at,ok],payload]] of rows.entries()) {",
      {
        "correct": "    if (at<until) continue;",
        "why": "The cooldown excludes its right endpoint.",
        "wrong": [
          {
            "text": "    if (at<=until) continue;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "    if (at>until) continue;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]]]."
          },
          {
            "text": "    if (at+2<until) continue;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          }
        ]
      },
      {
        "correct": "    failures = ok ? 0 : failures+1;",
        "why": "A successful admission heals the circuit.",
        "wrong": [
          {
            "text": "    failures = ok ? failures : failures+1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,true],[1,[]]],[[2,false],[1,[9,9,9,10]]],[[3,false],[3,[0,0,0,0,1,2,2]]],[[4,true],[2,[5,5,5,5,6,6]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]]]."
          },
          {
            "text": "    failures = ok ? failures+1 : 0;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "    failures = ok ? 0 : 1;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          }
        ]
      },
      {
        "correct": "    if (failures>=2) until = at+5;",
        "why": "Each opening starts a fresh five-tick interval.",
        "wrong": [
          {
            "text": "    if (failures>=2) until = until+5;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "    if (failures>=2) until = at+4;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[2,[true,false,false,true]],[3,[true,true,true,false,true,true,false]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          },
          {
            "text": "    if (failures>=2) until = at+6;",
            "why": "Expected [[0,[true,true,false,true,false]],[1,[]],[3,[true,true,true,false,true,true,false]],[5,[true,true,false,true,false]]] for [[[0,false],[2,[0,0,0,1,1]]],[[1,false],[1,[]]],[[5,true],[1,[9,9,9,10]]],[[6,false],[3,[0,0,0,0,1,2,2]]],[[10,true],[2,[5,5,5,5,6,6]]],[[11,true],[2,[0,0,0,1,1]]]]. This version returns [[0,[true,true,false,true,false]],[1,[]],[4,[true,true,false,false,true,false]],[5,[true,true,false,true,false]]]."
          }
        ]
      },
      "    out.push([i,await evaluate(payload)]);",
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        1,
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      [
        0,
        1,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9,
        10,
        11
      ],
      [
        1,
        0,
        2,
        3,
        4,
        6,
        5,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-fair-credit",
    "revision": 1,
    "title": "Deficit Dispatch",
    "topics": [
      "Fairness",
      "Queues",
      "Maps",
      "Ranking"
    ],
    "problem": "Metadata is [channel, cost] where channel is 0 or 1 and cost is an integer from 1 through 3. Dispatch six rounds. Each round visit channel zero then one. Add two credits per visit and carry unused credits forward. Drain as many affordable FIFO heads as possible before switching channels. Emit in dispatch order. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Select the k most frequent integer IDs, best first. Break equal counts by smaller ID. Build a histogram, materialize its entries, sort by count then ID, trim to nonnegative k, then extract the IDs.",
    "examples": [
      "await solve([[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]) → [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]]",
      "await solve([[[1,2],[[2,-1,3,-4,5],2]],[[0,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,3],[[],2]]]) → [[1,[]],[2,[-4,-1,2,3,5]],[0,[-4,-1]],[3,[]]]"
    ],
    "approach": "Carrying a deficit allows a three-credit head to run eventually. Stopping at the first unaffordable row keeps a cheap follower from jumping the queue. For each accepted payload, apply this rule. The secondary comparator makes ties deterministic across arrival orders. Sort distinct IDs after counting.",
    "complexity": "For n rows, routing takes O(n) time and O(n) space. Store a head cursor per channel. Add the following cost per evaluated payload. Expected O(n + u log u) time with comparison sorting and O(u) space for u distinct IDs.",
    "lines": [
      "function evaluate([xs,k]: [number[],number]): number[] {",
      {
        "correct": "  const counts = new Map<number,number>();",
        "why": "Initially no ID has appeared.",
        "wrong": [
          {
            "text": "  const counts = new Map([[0,1]]);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[-4,-1]],[2,[-4,-1,0,2,3]],[3,[0]]]."
          },
          {
            "text": "  const counts = new Map([[1,1]]);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[-4,-1]],[2,[-4,-1,1,2,3]],[3,[1]]]."
          },
          {
            "text": "  const counts = new Map([[3,4]]);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[3,-4]],[2,[3,-4,-1,2,5]],[3,[3]]]."
          }
        ]
      },
      {
        "correct": "  for (const x of xs) counts.set(x, (counts.get(x) ?? 0)+1);",
        "why": "Increment only this ID from a default of zero.",
        "wrong": [
          {
            "text": "  for (const x of xs) counts.set(x, 1);",
            "why": "Expected [[0,[0,-1]]] for [[[0,1],[[0,-1,0],2]]]. This version returns [[0,[-1,0]]]."
          },
          {
            "text": "  for (const x of xs) counts.set(x, x);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[5,3]],[2,[5,3,2,-1,-4]],[3,[]]]."
          },
          {
            "text": "  for (const x of xs) counts.set(x, counts.size);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[5,-4]],[2,[5,-4,3,-1,2]],[3,[]]]."
          }
        ]
      },
      {
        "correct": "  const entries = [...counts];",
        "why": "Include every distinct ID before ranking.",
        "wrong": [
          {
            "text": "  const entries = [...counts].slice(1);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[-4,-1]],[2,[-4,-1,3,5]],[3,[]]]."
          },
          {
            "text": "  const entries = [...counts].filter(([x])=>x>0);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[2,3]],[2,[2,3,5]],[3,[]]]."
          },
          {
            "text": "  const entries = [...counts].filter(([,n])=>n>1);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[]],[2,[]],[3,[]]]."
          }
        ]
      },
      "  entries.sort(([a,n],[b,m])=>{",
      {
        "correct": "    const frequency = m-n;",
        "why": "Larger counts must sort first.",
        "wrong": [
          {
            "text": "    const frequency = n-m;",
            "why": "Expected [[0,[0,-1]]] for [[[0,1],[[0,-1,0],2]]]. This version returns [[0,[-1,0]]]."
          },
          {
            "text": "    const frequency = a-b;",
            "why": "Expected [[0,[0,-1]]] for [[[0,1],[[0,-1,0],2]]]. This version returns [[0,[-1,0]]]."
          },
          {
            "text": "    const frequency = 0;",
            "why": "Expected [[0,[0,-1]]] for [[[0,1],[[0,-1,0],2]]]. This version returns [[0,[-1,0]]]."
          }
        ]
      },
      {
        "correct": "    return frequency || a-b;",
        "why": "Use ascending IDs only when counts tie.",
        "wrong": [
          {
            "text": "    return frequency || b-a;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[5,3]],[2,[5,3,2,-1,-4]],[3,[]]]."
          },
          {
            "text": "    return frequency;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[2,-1]],[2,[2,-1,3,-4,5]],[3,[]]]."
          },
          {
            "text": "    return a-b || frequency;",
            "why": "Expected [[0,[0,-1]]] for [[[0,1],[[0,-1,0],2]]]. This version returns [[0,[-1,0]]]."
          }
        ]
      },
      "  });",
      {
        "correct": "  const winners = entries.slice(0,k);",
        "why": "Select at most k leading entries.",
        "wrong": [
          {
            "text": "  const winners = entries.slice(k);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[-4,-1,2,3,5]],[0,[2,3,5]],[2,[]],[3,[]]]."
          },
          {
            "text": "  const winners = entries.slice(0,k+1);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[-4]],[0,[-4,-1,2]],[2,[-4,-1,2,3,5]],[3,[]]]."
          },
          {
            "text": "  const winners = entries.slice(-k);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[-4,-1,2,3,5]],[0,[3,5]],[2,[-4,-1,2,3,5]],[3,[]]]."
          }
        ]
      },
      {
        "correct": "  return winners.map(([id,count])=>id);",
        "why": "Return identifiers in their ranked order.",
        "wrong": [
          {
            "text": "  return winners.map(([id,count])=>count);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[1,1]],[2,[1,1,1,1,1]],[3,[]]]."
          },
          {
            "text": "  return winners.map(([id,count])=>id+1);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[-3,0]],[2,[-3,0,3,4,6]],[3,[]]]."
          },
          {
            "text": "  return winners.map(([id,count])=>Math.abs(id));",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[4,1]],[2,[4,1,2,3,5]],[3,[]]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [[number,number],Payload][]): Promise<Output> {",
      "  const ids:number[][] = [[],[]], credit=[0,0], head=[0,0];",
      {
        "correct": "  for (const [i,[[c]]] of rows.entries()) ids[c].push(i);",
        "why": "Preserve FIFO positions separately for each channel.",
        "wrong": [
          {
            "text": "  for (const [i,[[c]]] of rows.entries()) ids[c].unshift(i);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[2,[-4,-1,2,3,5]],[3,[]],[0,[-4,-1]],[1,[]]]."
          },
          {
            "text": "  for (const [i,[[c]]] of rows.entries()) ids[c].push(c);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[1,[]],[0,[-4,-1]],[0,[-4,-1]]]."
          },
          {
            "text": "  for (const [i,[[c]]] of rows.entries()) ids[c].push(0);",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[0,[-4,-1]],[0,[-4,-1]],[0,[-4,-1]],[0,[-4,-1]]]."
          }
        ]
      },
      "  const out: Output = [];",
      "  for (let round=0;round<6;round++) {",
      {
        "correct": "    for (const c of [0,1]) {",
        "why": "Service zero first in every round.",
        "wrong": [
          {
            "text": "    for (const c of [1,0]) {",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[3,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]]]."
          },
          {
            "text": "    for (const c of [0]) {",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[0,[-4,-1]],[2,[-4,-1,2,3,5]]]."
          },
          {
            "text": "    for (const c of [1]) {",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[3,[]]]."
          }
        ]
      },
      {
        "correct": "      credit[c]+=2;",
        "why": "Add the quantum without losing unspent credits.",
        "wrong": [
          {
            "text": "      credit[c]=2;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[3,[]]]."
          },
          {
            "text": "      credit[c]++;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[-4,-1]],[3,[]],[2,[-4,-1,2,3,5]]]."
          },
          {
            "text": "      credit[0]+=2;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[0,[-4,-1]],[2,[-4,-1,2,3,5]]]."
          }
        ]
      },
      "      while (head[c]<ids[c].length) {",
      "        const i=ids[c][head[c]], cost=rows[i][0][1];",
      {
        "correct": "        if (cost>credit[c]) break;",
        "why": "Spend the exact balance when affordable, otherwise wait.",
        "wrong": [
          {
            "text": "        if (cost>=credit[c]) break;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[0,[-4,-1]],[3,[]],[2,[-4,-1,2,3,5]]]."
          },
          {
            "text": "        if (cost<credit[c]) break;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[0,[-4,-1]],[2,[-4,-1,2,3,5]]]."
          },
          {
            "text": "        if (cost>2) break;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[3,[]]]."
          }
        ]
      },
      {
        "correct": "        credit[c] -= cost;",
        "why": "Debit actual work before advancing the head.",
        "wrong": [
          {
            "text": "        credit[c] -= 1;",
            "why": "Expected [[0,[-4,-1]],[1,[]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[0,3],[[2,-1,3,-4,5],0]],[[0,3],[[2,-1,3,-4,5],5]],[[0,3],[[],2]],[[0,1],[[],0]]]. This version returns [[0,[-4,-1]],[1,[]],[2,[-4,-1,2,3,5]],[3,[]],[4,[]]]."
          },
          {
            "text": "        credit[c] -= 2;",
            "why": "Expected [[1,[]],[2,[-4,-1,2,3,5]],[0,[-4,-1]],[3,[]]] for [[[1,2],[[2,-1,3,-4,5],2]],[[0,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,3],[[],2]]]. This version returns [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]]."
          },
          {
            "text": "        credit[c] -= 0;",
            "why": "Expected [[1,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]],[3,[]]] for [[[0,3],[[2,-1,3,-4,5],2]],[[1,1],[[2,-1,3,-4,5],0]],[[0,1],[[2,-1,3,-4,5],5]],[[1,2],[[],2]]]. This version returns [[1,[]],[3,[]],[0,[-4,-1]],[2,[-4,-1,2,3,5]]]."
          }
        ]
      },
      "        head[c]++;",
      "        out.push([i,await evaluate(rows[i][1])]);",
      "      }",
      "    }",
      "  }",
      "  return out;",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-signed-routing",
    "revision": 1,
    "title": "The Shard Ring",
    "topics": [
      "Consistent hashing",
      "Binary search",
      "Graphs",
      "Shortest paths"
    ],
    "problem": "Metadata is a nonnegative integer hash below 100. Route clockwise to the first shard token at least that hash, wrapping at 100. Tokens are 7, 28, 42 and 91. During a migration only token 7 accepts reports. Emit its reports in arrival order. Use an exclusive upper search bound and test the successor after wrapping. Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. Given n>0 vertices numbered from 0 and directed edges [from,to,cost] with from < to and integer costs, find the minimum cost from 0 to n-1 or null if unreachable. Visit vertices in numeric order and relax outgoing edges when visiting their origin.",
    "examples": [
      "await solve([[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]) → [[0,-3],[1,null],[5,11],[6,-3]]",
      "await solve([[40,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[42,[2,[]]],[43,[1,[]]],[90,[3,[[0,2,1],[0,1,4],[1,2,7]]]]]) → []"
    ],
    "approach": "A lower-bound search locates the first eligible token. An insertion point past the final token wraps to index zero. Equality stays on the matching shard. For each accepted payload, apply this rule. All incoming edges originate earlier in this DAG, so a single pass finalizes each reachable distance even with negative tolls.",
    "complexity": "For n rows, routing takes O(n log k) time for k sorted tokens and O(1) auxiliary space beyond output and the token table. Add the following cost per evaluated payload. O(VE + V) time scanning all edges per vertex, O(V) space.",
    "lines": [
      "function evaluate([n,edges]: [number,number[][]]): number|null {",
      {
        "correct": "  const cost = Array<number>(n).fill(Infinity);",
        "why": "Infinity distinguishes unreachable vertices from every finite cost.",
        "wrong": [
          {
            "text": "  const cost = Array<number>(n).fill(0);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-5],[1,0],[5,0],[6,-5]]."
          },
          {
            "text": "  const cost = Array<number>(n).fill(-1);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-6],[1,-1],[5,-1],[6,-6]]."
          },
          {
            "text": "  const cost = Array<number>(n).fill(n);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,2],[5,3],[6,-3]]."
          }
        ]
      },
      {
        "correct": "  cost[0] = 0;",
        "why": "An empty path to the source costs zero.",
        "wrong": [
          {
            "text": "  cost[0] = 1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-2],[1,null],[5,12],[6,-2]]."
          },
          {
            "text": "  cost[0] = Infinity;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,null],[1,null],[5,null],[6,null]]."
          },
          {
            "text": "  cost[0] = n;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,0],[1,null],[5,14],[6,0]]."
          }
        ]
      },
      "  for (let v=0; v<n; v++) {",
      "    for (const [from,to,w] of edges) {",
      {
        "correct": "      if (from !== v) continue;",
        "why": "Relax only edges leaving the current vertex.",
        "wrong": [
          {
            "text": "      if (to !== v) continue;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,null],[1,null],[5,null],[6,null]]."
          },
          {
            "text": "      if (from === v) continue;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-10],[1,null],[5,2],[6,-10]]."
          },
          {
            "text": "      if (from > v) continue;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-8],[1,null],[5,11],[6,-8]]."
          }
        ]
      },
      {
        "correct": "      const candidate = cost[v]+w;",
        "why": "Extend the current best path by the actual toll.",
        "wrong": [
          {
            "text": "      const candidate = cost[v]-w;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-1],[1,null],[5,-11],[6,-1]]."
          },
          {
            "text": "      const candidate = w;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-5],[1,null],[5,2],[6,-5]]."
          },
          {
            "text": "      const candidate = cost[v]+1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,1],[1,null],[5,2],[6,1]]."
          }
        ]
      },
      {
        "correct": "      cost[to] = Math.min(cost[to],candidate);",
        "why": "Preserve a cheaper path discovered earlier.",
        "wrong": [
          {
            "text": "      cost[to] = candidate;",
            "why": "Expected [[0,1]] for [[7,[3,[[0,2,1],[0,1,4],[1,2,7]]]]]. This version returns [[0,11]]."
          },
          {
            "text": "      cost[to] = Math.max(cost[to],candidate);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,null],[1,null],[5,null],[6,null]]."
          },
          {
            "text": "      cost[to] = Math.min(cost[v],candidate);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-5],[1,null],[5,0],[6,-5]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  const end = cost[n-1];",
        "why": "The destination is the final vertex index.",
        "wrong": [
          {
            "text": "  const end = cost[0];",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,0],[1,0],[5,0],[6,0]]."
          },
          {
            "text": "  const end = cost[n];",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,null],[1,null],[5,null],[6,null]]."
          },
          {
            "text": "  const end = Math.min(...cost);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,0],[5,0],[6,-3]]."
          }
        ]
      },
      {
        "correct": "  return Number.isFinite(end) ? end : null;",
        "why": "Only unreachable paths lack a finite cost.",
        "wrong": [
          {
            "text": "  return end || null;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,Infinity],[5,11],[6,-3]]."
          },
          {
            "text": "  return end < 0 ? null : end;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,null],[1,Infinity],[5,11],[6,null]]."
          },
          {
            "text": "  return end;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,Infinity],[5,11],[6,-3]]."
          }
        ]
      },
      "}",
      "",
      "type Payload = Parameters<typeof evaluate>[0];",
      "type Value = Awaited<ReturnType<typeof evaluate>>;",
      "type Output = [number, Value][];",
      "async function solve(rows: [number,Payload][]): Promise<Output> {",
      "  const ring = [7,28,42,91];",
      "  const out: Output = [];",
      "  for (const [i,[hash,payload]] of rows.entries()) {",
      {
        "correct": "    let lo=0, hi=ring.length;",
        "why": "Include the insertion point beyond the final token.",
        "wrong": [
          {
            "text": "    let lo=0, hi=ring.length-1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null]]."
          },
          {
            "text": "    let lo=0, hi=1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null]]."
          },
          {
            "text": "    let lo=0, hi=0;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null],[2,0],[3,1],[4,null],[5,11],[6,-3]]."
          }
        ]
      },
      "    for (let step=0;lo<hi && step<ring.length;step++) {",
      {
        "correct": "      const mid = Math.floor((lo+hi)/2);",
        "why": "The midpoint belongs to the half-open search interval.",
        "wrong": [
          {
            "text": "      const mid = Math.floor((hi-lo)/2);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null]]."
          },
          {
            "text": "      const mid = hi;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null],[2,0],[3,1],[4,null],[5,11],[6,-3]]."
          },
          {
            "text": "      const mid = Math.ceil((lo+hi)/2);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null],[2,0],[3,1]]."
          }
        ]
      },
      {
        "correct": "      if (ring[mid]<hash) lo=mid+1;",
        "why": "Only tokens strictly below the hash can be excluded.",
        "wrong": [
          {
            "text": "      if (ring[mid]<=hash) lo=mid+1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[4,null],[5,11],[6,-3]]."
          },
          {
            "text": "      if (ring[mid]>hash) lo=mid+1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null],[2,0],[3,1],[4,null],[5,11],[6,-3]]."
          },
          {
            "text": "      if (mid<hash) lo=mid+1;",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null],[2,0],[3,1],[4,null],[5,11],[6,-3]]."
          }
        ]
      },
      "      else hi=mid;",
      "    }",
      {
        "correct": "    const target = ring[lo%ring.length];",
        "why": "A past-the-end position wraps to the first token.",
        "wrong": [
          {
            "text": "    const target = ring[lo];",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null]]."
          },
          {
            "text": "    const target = ring[(lo+1)%ring.length];",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[4,null]]."
          },
          {
            "text": "    const target = ring[0];",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null],[2,0],[3,1],[4,null],[5,11],[6,-3]]."
          }
        ]
      },
      {
        "correct": "    if (target===7) out.push([i,await evaluate(payload)]);",
        "why": "Dispatch only to the migrating shard.",
        "wrong": [
          {
            "text": "    if (target!==7) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[2,0],[3,1],[4,null]]."
          },
          {
            "text": "    if (target===91) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[4,null]]."
          },
          {
            "text": "    if (hash<=7) out.push([i,await evaluate(payload)]);",
            "why": "Expected [[0,-3],[1,null],[5,11],[6,-3]] for [[0,[3,[[0,1,2],[1,2,-5],[0,2,1]]]],[7,[2,[]]],[8,[1,[]]],[28,[3,[[0,2,1],[0,1,4],[1,2,7]]]],[91,[3,[[1,2,-4]]]],[92,[3,[[1,2,2],[0,1,9]]]],[99,[3,[[0,1,2],[1,2,-5],[0,2,1]]]]]. This version returns [[0,-3],[1,null]]."
          }
        ]
      },
      "  }",
      "  return out;",
      "}"
    ],
    "orders": [
      [
        0,
        1,
        3,
        2,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ]
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-capture-route",
    "revision": 1,
    "title": "The Sealed Route",
    "topics": [
      "Parsing",
      "Maps",
      "Null safety"
    ],
    "problem": "Match two nonempty arrays of nonempty ASCII segments [pattern,path]. A pattern segment beginning with a colon names a capture. Every other segment is literal. Equal capture names must bind equal text. Return null on failure, otherwise [literal count, bindings sorted by name in ASCII order]. Reject length mismatches before allocating bindings. Read the pattern before the path, validate literals before counting, and check old captures before writing.",
    "examples": [
      "solve([[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]) → [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]]",
      "solve([[\":x\",\":x\"],[\"a\",\"b\"]]) → null"
    ],
    "approach": "Use a Map to keep names such as __proto__ ordinary. A successful first binding constrains later occurrences. Sorting the entries makes the result independent of discovery order.",
    "complexity": "For n bounded-length segments and k names, expected O(n + k log k) time with comparison sorting and O(k) space.",
    "lines": [
      "function solve([pattern,path]:[string[],string[]]): [number,[string,string][]] | null {",
      {
        "correct": "  if (pattern.length!==path.length) return null;",
        "why": "Extra segments on either side invalidate the route.",
        "wrong": [
          {
            "text": "  if (pattern.length<path.length) return null;",
            "why": "Expected null for [[\"x\",\":a\"],[\"x\"]]. This version returns [1,[[\"a\",undefined]]]."
          },
          {
            "text": "  if (pattern.length>path.length) return null;",
            "why": "Expected null for [[\"x\"],[\"x\",\"y\"]]. This version returns [1,[]]."
          },
          {
            "text": "  if (pattern.length===path.length) return null;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          }
        ]
      },
      {
        "correct": "  const bindings = new Map<string,string>();",
        "why": "Both capture names and matched values are strings, initially unbound.",
        "wrong": [
          {
            "text": "  const bindings = new Map([[\"id\",\"\"]]);",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"abc\",\"7\"],[\"id\",\"\"],[\"z\",\"3\"]]]."
          },
          {
            "text": "  const bindings = new Map<number,string>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'string' is not assignable to parameter of type 'number'."
          },
          {
            "text": "  const bindings = new Map<string,number>();",
            "why": "TypeScript rejects this line with TS2345. Argument of type 'string' is not assignable to parameter of type 'number'."
          }
        ]
      },
      "  let literals=0;",
      {
        "correct": "  for (let i=0;i<pattern.length;i++) {",
        "why": "Every segment contributes to the match.",
        "wrong": [
          {
            "text": "  for (let i=0;i<pattern.length-1;i++) {",
            "why": "Expected null for [[\":x\",\":x\"],[\"a\",\"b\"]]. This version returns [0,[[\"x\",\"a\"]]]."
          },
          {
            "text": "  for (let i=0;i<1;i++) {",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [0,[[\"z\",\"3\"]]]."
          },
          {
            "text": "  for (let i=0;i<Math.floor(pattern.length/2);i++) {",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"z\",\"3\"]]]."
          }
        ]
      },
      {
        "correct": "    const part = pattern[i];",
        "why": "Only the current pattern segment specifies how to match.",
        "wrong": [
          {
            "text": "    const part = path[i];",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [4,[]]."
          },
          {
            "text": "    const part = pattern[0];",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          },
          {
            "text": "    const part = pattern.at(-1)!;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          }
        ]
      },
      {
        "correct": "    const value = path[i];",
        "why": "Bind the corresponding path segment verbatim.",
        "wrong": [
          {
            "text": "    const value = pattern[i];",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"abc\",\":abc\"],[\"z\",\":z\"]]]."
          },
          {
            "text": "    const value = path[0];",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          },
          {
            "text": "    const value = path.at(-1)!;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          }
        ]
      },
      {
        "correct": "    if (!part.startsWith(\":\")) {",
        "why": "A colon marks a capture only in the first position.",
        "wrong": [
          {
            "text": "    if (!part.includes(\":\")) {",
            "why": "Expected [2,[]] for [[\"a:b\",\"b\"],[\"a:b\",\"b\"]]. This version returns [1,[[\":b\",\"a:b\"]]]."
          },
          {
            "text": "    if (part.startsWith(\":\")) {",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          },
          {
            "text": "    if (part.length===1) {",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [0,[[\"abc\",\"7\"],[\"oom\",\"room\"],[\"z\",\"3\"]]]."
          }
        ]
      },
      {
        "correct": "      if (part!==value) return null;",
        "why": "Literal matching is exact and case-sensitive.",
        "wrong": [
          {
            "text": "      if (part===value) return null;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          },
          {
            "text": "      if (part.length!==value.length) return null;",
            "why": "Expected null for [[\"Ab\"],[\"ab\"]]. This version returns [1,[]]."
          },
          {
            "text": "      if (part.toLowerCase()!==value.toLowerCase()) return null;",
            "why": "Expected null for [[\"Ab\"],[\"ab\"]]. This version returns [1,[]]."
          }
        ]
      },
      {
        "correct": "      literals += 1;",
        "why": "Count one segment regardless of its text length.",
        "wrong": [
          {
            "text": "      literals += i;",
            "why": "Expected [2,[]] for [[\"a:b\",\"b\"],[\"a:b\",\"b\"]]. This version returns [1,[]]."
          },
          {
            "text": "      literals += value.length;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [4,[[\"abc\",\"7\"],[\"z\",\"3\"]]]."
          },
          {
            "text": "      literals += bindings.size;",
            "why": "Expected [2,[]] for [[\"a:b\",\"b\"],[\"a:b\",\"b\"]]. This version returns [0,[]]."
          }
        ]
      },
      "      continue;",
      "    }",
      {
        "correct": "    const name = part.slice(1);",
        "why": "Remove only the leading colon.",
        "wrong": [
          {
            "text": "    const name = part.slice(2);",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"\",\"3\"],[\"bc\",\"7\"]]]."
          },
          {
            "text": "    const name = part;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\":abc\",\"7\"],[\":z\",\"3\"]]]."
          },
          {
            "text": "    const name = part.slice(0,-1);",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\":\",\"3\"],[\":ab\",\"7\"]]]."
          }
        ]
      },
      {
        "correct": "    const previous = bindings.get(name);",
        "why": "Repeated names share a single binding.",
        "wrong": [
          {
            "text": "    const previous = bindings.get(part);",
            "why": "Expected null for [[\":x\",\":x\"],[\"a\",\"b\"]]. This version returns [0,[[\"x\",\"b\"]]]."
          },
          {
            "text": "    const previous = bindings.get(value);",
            "why": "Expected null for [[\":x\",\":x\"],[\"a\",\"b\"]]. This version returns [0,[[\"x\",\"b\"]]]."
          },
          {
            "text": "    const previous = bindings.get(String(i));",
            "why": "Expected null for [[\":x\",\":x\"],[\"a\",\"b\"]]. This version returns [0,[[\"x\",\"b\"]]]."
          }
        ]
      },
      {
        "correct": "    if (previous!==undefined && previous!==value) return null;",
        "why": "An unbound name may take any value, but a repeat must agree.",
        "wrong": [
          {
            "text": "    if (previous!==value) return null;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          },
          {
            "text": "    if (previous!==undefined) return null;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          },
          {
            "text": "    if (previous===value) return null;",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns null."
          }
        ]
      },
      "    bindings.set(name,value);",
      "  }",
      {
        "correct": "  const pairs = [...bindings].sort(([a],[b])=>a<b ? -1 : a>b ? 1 : 0);",
        "why": "Compare names by ASCII order regardless of input order or length.",
        "wrong": [
          {
            "text": "  const pairs = [...bindings].sort(([a],[b])=>a<b ? 1 : -1);",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"z\",\"3\"],[\"abc\",\"7\"]]]."
          },
          {
            "text": "  const pairs = [...bindings].sort(([a],[b])=>0);",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"z\",\"3\"],[\"abc\",\"7\"]]]."
          },
          {
            "text": "  const pairs = [...bindings].sort(([a],[b])=>a.length-b.length);",
            "why": "Expected [1,[[\"abc\",\"7\"],[\"z\",\"3\"]]] for [[\":z\",\"room\",\":abc\",\":z\"],[\"3\",\"room\",\"7\",\"3\"]]. This version returns [1,[[\"z\",\"3\"],[\"abc\",\"7\"]]]."
          }
        ]
      },
      "  return [literals,pairs];",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-inventory-journal",
    "revision": 1,
    "title": "The Reservation Journal",
    "topics": [
      "Discriminated unions",
      "Accounting",
      "Idempotency"
    ],
    "problem": "Start with 10 free units. Hold a positive integer amount under an unused ID if affordable. Rejected holds leave the ID reusable. Ship consumes an open hold. Cancel releases it. Ignore duplicate or unknown terminal events. A successfully held ID can never be reused. Return [free, shipped, open count, accepted hold count]. Initialize free before shipped. For holds, validate first, claim the ID, reserve the quantity, then debit. For terminal events confirm that the amount exists before deletion.",
    "examples": [
      "solve([{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]) → [5,0,1,2]",
      "solve([{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]) → [0,10,0,1]"
    ],
    "approach": "Separate historical IDs from currently open quantities. This prevents replay after a terminal event while allowing retries of rejected holds. Free, shipped and open quantities together always total ten.",
    "complexity": "Expected O(n) time and O(n) space for n events with bounded-length IDs.",
    "lines": [
      "type Action = {kind:\"hold\",id:string,qty:number}|{kind:\"ship\"|\"cancel\",id:string};",
      "function solve(events:Action[]): number[] {",
      {
        "correct": "  let free = 10;",
        "why": "The full stock starts available.",
        "wrong": [
          {
            "text": "  let free = 9;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [4,0,1,2]."
          },
          {
            "text": "  let free = 11;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [6,0,1,2]."
          },
          {
            "text": "  let free = 0;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [0,0,0,0]."
          }
        ]
      },
      {
        "correct": "  let shipped = 0;",
        "why": "No stock has departed.",
        "wrong": [
          {
            "text": "  let shipped = free;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,10,1,2]."
          },
          {
            "text": "  let shipped = 1;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,1,1,2]."
          },
          {
            "text": "  let shipped = -1;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,-1,1,2]."
          }
        ]
      },
      "  const used = new Set<string>(), open = new Map<string,number>();",
      "  for (const e of events) {",
      "    if (e.kind===\"hold\") {",
      {
        "correct": "      if (used.has(e.id) || e.qty>free) continue;",
        "why": "An accepted ID is permanently spent and equality is affordable.",
        "wrong": [
          {
            "text": "      if (open.has(e.id) || e.qty>free) continue;",
            "why": "Expected [10,0,0,1] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":3},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"a\",\"qty\":2}]. This version returns [8,0,1,1]."
          },
          {
            "text": "      if (used.has(e.id) || e.qty>=free) continue;",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [10,0,0,0]."
          },
          {
            "text": "      if (used.has(e.id) || e.qty>10) continue;",
            "why": "Expected [2,0,1,1] for [{\"kind\":\"hold\",\"id\":\"q\",\"qty\":8},{\"kind\":\"hold\",\"id\":\"r\",\"qty\":3}]. This version returns [-1,0,2,2]."
          }
        ]
      },
      {
        "correct": "      used.add(e.id);",
        "why": "Remember accepted identities even after close.",
        "wrong": [
          {
            "text": "      used.add(String(e.qty));",
            "why": "Expected [10,0,0,1] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":3},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"a\",\"qty\":2}]. This version returns [8,0,1,2]."
          },
          {
            "text": "      used.add(e.kind);",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,1,1]."
          },
          {
            "text": "      used.add(e.id.toUpperCase());",
            "why": "Expected [10,0,0,1] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":3},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"a\",\"qty\":2}]. This version returns [8,0,1,1]."
          }
        ]
      },
      {
        "correct": "      open.set(e.id,e.qty);",
        "why": "The pending quantity determines exactly what a terminal event moves.",
        "wrong": [
          {
            "text": "      open.set(e.id,free);",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [9,0,1,2]."
          },
          {
            "text": "      open.set(e.id,1);",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [0,0,1,2]."
          },
          {
            "text": "      open.set(e.id,free-e.qty);",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [3,0,1,2]."
          }
        ]
      },
      {
        "correct": "      free -= e.qty;",
        "why": "Reserve the entire amount immediately.",
        "wrong": [
          {
            "text": "      free -= 1;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [14,0,1,2]."
          },
          {
            "text": "      free -= open.size;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [13,0,1,2]."
          },
          {
            "text": "      free -= 0;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [16,0,1,2]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      const amount = open.get(e.id);",
        "why": "Look up only this outstanding hold.",
        "wrong": [
          {
            "text": "      const amount = open.get(e.kind);",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [4,0,1,1]."
          },
          {
            "text": "      const amount = open.get(e.id.toLowerCase());",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [0,0,1,1]."
          },
          {
            "text": "      const amount = open.size;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [0,0,1,2]."
          }
        ]
      },
      {
        "correct": "      if (amount===undefined) continue;",
        "why": "Missing IDs and replays have no effect.",
        "wrong": [
          {
            "text": "      if (amount!==undefined) continue;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [4,0,1,1]."
          },
          {
            "text": "      if (amount===1) continue;",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [NaN,10,0,1]."
          },
          {
            "text": "      if (amount===free) continue;",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [NaN,10,0,1]."
          }
        ]
      },
      {
        "correct": "      open.delete(e.id);",
        "why": "Consume the open record before moving stock.",
        "wrong": [
          {
            "text": "      open.delete(e.kind);",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,2,2]."
          },
          {
            "text": "      open.delete(String(amount));",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,2,2]."
          },
          {
            "text": "      open.delete(e.id.toUpperCase());",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,2,2]."
          }
        ]
      },
      {
        "correct": "      if (e.kind===\"cancel\") free += amount!;",
        "why": "Cancellation restores its reserved units.",
        "wrong": [
          {
            "text": "      if (e.kind===\"cancel\") free += 1;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [0,0,1,2]."
          },
          {
            "text": "      if (e.kind===\"cancel\") free += 0;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [4,0,0,1]."
          },
          {
            "text": "      if (e.kind===\"cancel\") free += shipped;",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [4,0,0,1]."
          }
        ]
      },
      {
        "correct": "      else shipped += amount!;",
        "why": "Shipping consumes the hold without returning stock.",
        "wrong": [
          {
            "text": "      else shipped += 1;",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [0,1,0,1]."
          },
          {
            "text": "      else shipped += free;",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [0,0,0,1]."
          },
          {
            "text": "      else shipped += 0;",
            "why": "Expected [0,10,0,1] for [{\"kind\":\"hold\",\"id\":\"A\",\"qty\":10},{\"kind\":\"ship\",\"id\":\"A\"},{\"kind\":\"cancel\",\"id\":\"A\"}]. This version returns [0,0,0,1]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [free,shipped,open.size,used.size];",
        "why": "Current holds and lifetime acceptances are separate counts.",
        "wrong": [
          {
            "text": "  return [free,shipped,used.size,open.size];",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,2,1]."
          },
          {
            "text": "  return [free,shipped,open.size,events.length];",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,1,4]."
          },
          {
            "text": "  return [free,shipped,10-free,used.size];",
            "why": "Expected [5,0,1,2] for [{\"kind\":\"hold\",\"id\":\"a\",\"qty\":6},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5},{\"kind\":\"cancel\",\"id\":\"a\"},{\"kind\":\"hold\",\"id\":\"b\",\"qty\":5}]. This version returns [5,0,5,2]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-wildfire-grid",
    "revision": 1,
    "title": "Fire Beneath the Citadel",
    "topics": [
      "Multi-source BFS",
      "Grids",
      "Queues"
    ],
    "problem": "A nonempty rectangular grid contains fire F, walls # and open floor dots. Each minute fire spreads one square orthogonally through floor. Return [last ignition minute, unreachable floor count, ignited floor count]. Initially burning cells count as sources only. A map without new ignitions finishes at minute zero. Seed in row-major order, testing for fire before counting floor. Read row then column bounds. On discovery mark, enqueue, update the latest minute, then increment the ignition count.",
    "examples": [
      "solve([\"F...F\"]) → [2,0,3]",
      "solve([\"FF.....\"]) → [5,0,5]"
    ],
    "approach": "All sources enter the same FIFO queue at minute zero, so the first route to any floor tile is shortest. Marking on discovery prevents duplicate arrivals from charging a tile twice.",
    "complexity": "O(rows × columns) time and space.",
    "lines": [
      "function solve(grid:string[]):number[] {",
      {
        "correct": "  const h = grid.length;",
        "why": "Height counts input rows.",
        "wrong": [
          {
            "text": "  const h = grid.length-1;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,0,0]."
          },
          {
            "text": "  const h = 1;",
            "why": "Expected [2,3,2] for [\"F#.\",\".#.\",\".#.\"]. This version returns [0,1,0]."
          },
          {
            "text": "  const h = grid[0].length;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version throws TypeError."
          }
        ]
      },
      {
        "correct": "  const w = grid[0].length;",
        "why": "Width counts cells in one row.",
        "wrong": [
          {
            "text": "  const w = grid.length;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,0,0]."
          },
          {
            "text": "  const w = 1;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,0,0]."
          },
          {
            "text": "  const w = grid[0].length-1;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [3,0,3]."
          }
        ]
      },
      "  const seen = Array.from({length:h},()=>Array<boolean>(w).fill(false));",
      "  const q:[number,number,number][] = [];",
      "  let floor=0, last=0, burned=0;",
      "  for (let r=0;r<h;r++) for (let c=0;c<w;c++) {",
      {
        "correct": "    if (grid[r][c]===\"F\") q.push([r,c,0]);",
        "why": "Seed all and only the existing fires.",
        "wrong": [
          {
            "text": "    if (grid[r][c]===\"#\") q.push([r,c,0]);",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,3,0]."
          },
          {
            "text": "    if (grid[r][c]!==\".\") q.push([r,c,0]);",
            "why": "Expected [2,3,2] for [\"F#.\",\".#.\",\".#.\"]. This version returns [1,0,5]."
          },
          {
            "text": "    if (grid[r][c]===\".\") q.push([r,c,0]);",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [1,0,3]."
          }
        ]
      },
      {
        "correct": "    if (grid[r][c]===\".\") floor += 1;",
        "why": "Every floor tile starts unburned.",
        "wrong": [
          {
            "text": "    if (grid[r][c]===\".\") floor += c;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,3,3]."
          },
          {
            "text": "    if (grid[r][c]===\".\") floor += r;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,-3,3]."
          },
          {
            "text": "    if (grid[r][c]===\".\") floor += 0;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,-3,3]."
          }
        ]
      },
      "  }",
      {
        "correct": "  const dirs = [[0,1],[0,-1],[1,0],[-1,0]];",
        "why": "Fire can cross each of the four shared edges.",
        "wrong": [
          {
            "text": "  const dirs = [[0,1],[1,0]];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [3,0,3]."
          },
          {
            "text": "  const dirs = [[0,-1],[-1,0]];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [3,0,3]."
          },
          {
            "text": "  const dirs = [[1,1],[1,-1],[-1,1],[-1,-1]];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,3,0]."
          }
        ]
      },
      "  for (let i=0;i<q.length;i++) {",
      {
        "correct": "    const [r,c,t] = q[i];",
        "why": "Process arrivals in nondecreasing minute order.",
        "wrong": [
          {
            "text": "    const [r,c,t] = q[0];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [1,2,1]."
          },
          {
            "text": "    const [r,c,t] = q.at(-1)!;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [3,0,3]."
          },
          {
            "text": "    const [r,c,t] = q[Math.floor(i/2)];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [1,1,2]."
          }
        ]
      },
      "    for (const [dr,dc] of dirs) {",
      "      const y=r+dr,x=c+dc;",
      {
        "correct": "      if (y<0 || y>=h || x<0 || x>=w) continue;",
        "why": "Both outer edges of the grid are valid cells.",
        "wrong": [
          {
            "text": "      if (y<=0 || y>=h || x<0 || x>=w) continue;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,3,0]."
          },
          {
            "text": "      if (y<0 || y>=h || x<=0 || x>=w) continue;",
            "why": "Expected [2,3,2] for [\"F#.\",\".#.\",\".#.\"]. This version returns [0,5,0]."
          },
          {
            "text": "      if (y<0 || y>=h-1 || x<0 || x>=w-1) continue;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,3,0]."
          }
        ]
      },
      {
        "correct": "      if (seen[y][x] || grid[y][x]!==\".\") continue;",
        "why": "Discover each open destination once.",
        "wrong": [
          {
            "text": "      if (seen[y][x] || grid[y][x]===\"#\") continue;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,-2,5]."
          },
          {
            "text": "      if (seen[y][x] || grid[y][x]===\"F\") continue;",
            "why": "Expected [2,3,2] for [\"F#.\",\".#.\",\".#.\"]. This version returns [4,-3,8]."
          },
          {
            "text": "      if (seen[y][x] || seen[r][c] || grid[y][x]!==\".\") continue;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [1,1,2]."
          }
        ]
      },
      "      seen[y][x]=true;",
      {
        "correct": "      q.push([y,x,t+1]);",
        "why": "Each step advances exactly one minute from its parent.",
        "wrong": [
          {
            "text": "      q.push([y,x,t]);",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [1,0,3]."
          },
          {
            "text": "      q.push([y,x,1]);",
            "why": "Expected [5,0,5] for [\"FF.....\"]. This version returns [2,0,5]."
          },
          {
            "text": "      q.push([y,x,i+1]);",
            "why": "Expected [5,0,5] for [\"FF.....\"]. This version returns [6,0,5]."
          }
        ]
      },
      {
        "correct": "      last = Math.max(last,t+1);",
        "why": "Parallel spreads share a minute.",
        "wrong": [
          {
            "text": "      last = Math.max(last,t);",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [1,0,3]."
          },
          {
            "text": "      last = last+1;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [3,0,3]."
          },
          {
            "text": "      last = Math.min(last,t+1);",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [0,0,3]."
          }
        ]
      },
      {
        "correct": "      burned += 1;",
        "why": "Count the newly discovered tile once.",
        "wrong": [
          {
            "text": "      burned += t;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,2,1]."
          },
          {
            "text": "      burned += t+1;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,-1,4]."
          },
          {
            "text": "      burned += 0;",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,3,0]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [last,floor-burned,burned];",
        "why": "Only undiscovered floor contributes to the unreachable count.",
        "wrong": [
          {
            "text": "  return [last,floor,burned];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,3,3]."
          },
          {
            "text": "  return [last,burned,burned];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,3,3]."
          },
          {
            "text": "  return [last,h*w-burned,burned];",
            "why": "Expected [2,0,3] for [\"F...F\"]. This version returns [2,2,3]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-monument-chain",
    "revision": 1,
    "title": "Trace the Monument Chain",
    "topics": [
      "Dynamic programming",
      "Reconstruction",
      "Tie breaking"
    ],
    "problem": "Given up to 50 signed heights, return original indexes of a longest strictly increasing subsequence. For equal-length predecessors keep the earliest index. Choose the earliest final index on a tie. Return [] for empty input. Initialize lengths, predecessors and the winning index in that order. For each end inspect predecessors left to right, reject invalid heights before computing a candidate, update length before the backpointer, and compare the global winner after the inner scan.",
    "examples": [
      "solve([3,1,4,2,5]) → [0,2,4]",
      "solve([5,5,4]) → [0]"
    ],
    "approach": "Every nonempty chain has a last tower. Its optimal predecessor is the endpoint of the longest shorter-height chain to its left. Strict improvements alone preserve the first tie. Backpointers reconstruct the path in reverse.",
    "complexity": "O(n²) time and O(n) space.",
    "lines": [
      "function solve(height:number[]):number[] {",
      "  const n=height.length;",
      "  if (!n) return [];",
      {
        "correct": "  const length = Array<number>(n).fill(1);",
        "why": "A single tower forms a length-one chain.",
        "wrong": [
          {
            "text": "  const length = height.slice();",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [4]."
          },
          {
            "text": "  const length = Array<number>(n).fill(2).map((_,i)=>i+1);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [4]."
          },
          {
            "text": "  const length = Array<number>(n).fill(NaN);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0]."
          }
        ]
      },
      {
        "correct": "  const prev = Array<number>(n).fill(-1);",
        "why": "Minus one terminates a chain without a predecessor.",
        "wrong": [
          {
            "text": "  const prev = Array<number>(n).fill(0);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,0,0,2,4]."
          },
          {
            "text": "  const prev = height.slice();",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,3,0,2,4]."
          },
          {
            "text": "  const prev = Array<number>(n).fill(n-1);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [2,4,0,2,4]."
          }
        ]
      },
      {
        "correct": "  let best = 0;",
        "why": "The first tower wins a tie between singletons.",
        "wrong": [
          {
            "text": "  let best = n-1;",
            "why": "Expected [0] for [5,5,4]. This version returns [2]."
          },
          {
            "text": "  let best = n;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [5]."
          },
          {
            "text": "  let best = -1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns []."
          }
        ]
      },
      "  for (let end=1;end<n;end++) {",
      {
        "correct": "    for (let j=0;j<end;j++) {",
        "why": "Every earlier position can extend into this endpoint.",
        "wrong": [
          {
            "text": "    for (let j=0;j<end-1;j++) {",
            "why": "Expected [0,1,2,3,4] for [1,2,3,4,5]. This version returns [0,2,4]."
          },
          {
            "text": "    for (let j=0;j<1;j++) {",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,2]."
          },
          {
            "text": "    for (let j=0;j<Math.min(2,end);j++) {",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,2]."
          }
        ]
      },
      {
        "correct": "      if (height[j]>=height[end]) continue;",
        "why": "Reject equal and decreasing transitions.",
        "wrong": [
          {
            "text": "      if (height[j]>height[end]) continue;",
            "why": "Expected [0] for [5,5,4]. This version returns [0,1]."
          },
          {
            "text": "      if (height[j]<=height[end]) continue;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,1]."
          },
          {
            "text": "      if (height[j]===height[end]) continue;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,1,2,3,4]."
          }
        ]
      },
      {
        "correct": "      const candidate = length[j]+1;",
        "why": "Extend the best chain ending at the predecessor by one.",
        "wrong": [
          {
            "text": "      const candidate = j+1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,3,4]."
          },
          {
            "text": "      const candidate = length[end]+1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,3,4]."
          },
          {
            "text": "      const candidate = length[j];",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0]."
          }
        ]
      },
      {
        "correct": "      if (candidate<=length[end]) continue;",
        "why": "Retain the earliest predecessor on ties and allow local improvements.",
        "wrong": [
          {
            "text": "      if (candidate<length[end]) continue;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,3,4]."
          },
          {
            "text": "      if (candidate>length[end]) continue;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0]."
          },
          {
            "text": "      if (candidate<=length[best]) continue;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,2,4]."
          }
        ]
      },
      {
        "correct": "      length[end] = candidate;",
        "why": "Store the best known length for this endpoint.",
        "wrong": [
          {
            "text": "      length[end] = length[j];",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0]."
          },
          {
            "text": "      length[end] = 1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0]."
          },
          {
            "text": "      length[end] = end+1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,4]."
          }
        ]
      },
      {
        "correct": "      prev[end] = j;",
        "why": "The chosen predecessor can skip intervening towers.",
        "wrong": [
          {
            "text": "      prev[end] = j-1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,4]."
          },
          {
            "text": "      prev[end] = end-1;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [1,2,3,4]."
          },
          {
            "text": "      prev[end] = best;",
            "why": "Expected [2,3,4] for [4,6,1,2,3]. This version returns [0,1,4]."
          }
        ]
      },
      "    }",
      {
        "correct": "    if (length[end]>length[best]) best=end;",
        "why": "Replace the global winner only for a strictly longer chain.",
        "wrong": [
          {
            "text": "    if (length[end]>=length[best]) best=end;",
            "why": "Expected [0] for [5,5,4]. This version returns [2]."
          },
          {
            "text": "    if (height[end]>height[best]) best=end;",
            "why": "Expected [2,3,4] for [4,6,1,2,3]. This version returns [0,1]."
          },
          {
            "text": "    if (length[end]<length[best]) best=end;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0]."
          }
        ]
      },
      "  }",
      "  const path:number[]=[];",
      "  for (let i=best;i>=0 && path.length<n;i=prev[i]) {",
      {
        "correct": "    path.push(i);",
        "why": "Record original indexes during the backward walk.",
        "wrong": [
          {
            "text": "    path.push(height[i]);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [3,4,5]."
          },
          {
            "text": "    path.push(prev[i]);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [-1,0,2]."
          },
          {
            "text": "    path.push(best);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [4,4,4]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return path.reverse();",
        "why": "Reverse the complete walk into input order.",
        "wrong": [
          {
            "text": "  return path;",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [4,2,0]."
          },
          {
            "text": "  return path.sort((a,b)=>b-a);",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [4,2,0]."
          },
          {
            "text": "  return path.slice(1).reverse();",
            "why": "Expected [0,2,4] for [3,1,4,2,5]. This version returns [0,2]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-lookup-cache",
    "revision": 1,
    "title": "Memoize the Oracle",
    "topics": [
      "Promises",
      "Generics",
      "Caching"
    ],
    "problem": "Resolve integer key batches one round at a time. Start all lookups in one batch before awaiting any result. The oracle increments a per-key call counter. A negative key rejects on its first actual call only. Success returns key + call number. Share pending promises and cache successes across rounds. Evict rejected promises before the next round. Return [total actual calls, ordered results per round], using null for failure. Implement the oracle, then the cache lookup, then the batch loop.",
    "examples": [
      "await solve([[-2,-2,0],[-2,0],[-2]]) → [3,[[null,null,1],[0,1],[0]]]",
      "await solve([[4,4],[],[4,7]]) → [2,[[5,5],[],[5,8]]]"
    ],
    "approach": "Cache a promise as soon as a miss starts so concurrent duplicates share it. Catch on the shared promise to evict failures before the next batch starts. Promise.all keeps each result in its request position.",
    "complexity": "Expected O(n + b) time and O(n + b) space for n requests in b batches.",
    "lines": [
      "async function solve(rounds:number[][]):Promise<[number,(number|null)[][]]> {",
      "  const calls = new Map<number,number>();",
      "  async function oracle(key:number):Promise<number> {",
      {
        "correct": "    const n = (calls.get(key) ?? 0)+1;",
        "why": "Increment this key’s actual invocation count.",
        "wrong": [
          {
            "text": "    const n = calls.size+1;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [5,[[null,null,2],[1,2],[1]]]."
          },
          {
            "text": "    const n = calls.get(key) ?? 0;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [0,[[-2,-2,0],[-2,0],[-2]]]."
          },
          {
            "text": "    const n = 1;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,null,1],[null,1],[null]]]."
          }
        ]
      },
      {
        "correct": "    calls.set(key,n);",
        "why": "Persist the attempt even when it rejects.",
        "wrong": [
          {
            "text": "    calls.set(key,1);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,null,1],[0,1],[0]]]."
          },
          {
            "text": "    calls.set(n,key);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [-2,[[null,null,1],[null,1],[null]]]."
          },
          {
            "text": "    calls.set(0,n);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [1,[[null,null,2],[null,2],[null]]]."
          }
        ]
      },
      {
        "correct": "    if (key<0 && n===1) throw new Error(\"transient\");",
        "why": "Only the first attempt for a negative key fails.",
        "wrong": [
          {
            "text": "    if (key<0) throw new Error(\"transient\");",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [4,[[null,null,1],[null,1],[null]]]."
          },
          {
            "text": "    if (key<=0 && n===1) throw new Error(\"transient\");",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [4,[[null,null,null],[0,2],[0]]]."
          },
          {
            "text": "    if (key>0 && n===1) throw new Error(\"transient\");",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[-1,-1,1],[-1,1],[-1]]]."
          }
        ]
      },
      {
        "correct": "    return key+n;",
        "why": "The return value identifies the successful invocation.",
        "wrong": [
          {
            "text": "    return key;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,null,0],[-2,0],[-2]]]."
          },
          {
            "text": "    return key-n;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,null,-1],[-4,-1],[-4]]]."
          },
          {
            "text": "    return n;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,null,1],[2,1],[2]]]."
          }
        ]
      },
      "  }",
      "  const cache = new Map<number,Promise<number|null>>();",
      "  function load(key:number):Promise<number|null> {",
      {
        "correct": "    const hit = cache.get(key);",
        "why": "Look up the exact signed key.",
        "wrong": [
          {
            "text": "    const hit = cache.get(Math.abs(key));",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [5,[[null,0,1],[1,1],[2]]]."
          },
          {
            "text": "    const hit = cache.get(0);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,0,1],[1,1],[1]]]."
          },
          {
            "text": "    const hit = cache.get(key+1);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [6,[[null,0,1],[1,2],[2]]]."
          }
        ]
      },
      "    if (hit) return hit;",
      "    const pending = oracle(key).catch(()=>{",
      {
        "correct": "      cache.delete(key);",
        "why": "Permit a later retry for the failed key.",
        "wrong": [
          {
            "text": "      cache.delete(Math.abs(key));",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,null,1],[null,1],[null]]]."
          },
          {
            "text": "      cache.delete(0);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,null,1],[null,2],[null]]]."
          },
          {
            "text": "      cache.delete(key+1);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,null,1],[null,1],[null]]]."
          }
        ]
      },
      {
        "correct": "      return null;",
        "why": "Null is distinct from every numeric success.",
        "wrong": [
          {
            "text": "      return 0;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[0,0,1],[0,1],[0]]]."
          },
          {
            "text": "      return key;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[-2,-2,1],[0,1],[0]]]."
          },
          {
            "text": "      return -1;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[-1,-1,1],[0,1],[0]]]."
          }
        ]
      },
      "    });",
      {
        "correct": "    cache.set(key,pending);",
        "why": "Publish the pending promise immediately for same-batch duplicates.",
        "wrong": [
          {
            "text": "    cache.set(Math.abs(key),pending);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [5,[[null,0,1],[1,1],[2]]]."
          },
          {
            "text": "    cache.set(0,pending);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [4,[[null,0,0],[1,1],[2]]]."
          },
          {
            "text": "    cache.set(key+1,pending);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [6,[[null,0,1],[1,2],[2]]]."
          }
        ]
      },
      "    return pending;",
      "  }",
      "  const out:(number|null)[][]=[];",
      {
        "correct": "  for (const batch of rounds) {",
        "why": "Run every round in its original order.",
        "wrong": [
          {
            "text": "  for (const batch of rounds.slice(1)) {",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,1],[0]]]."
          },
          {
            "text": "  for (const batch of rounds.slice().reverse()) {",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null],[0,1],[0,0,1]]]."
          },
          {
            "text": "  for (const batch of rounds.slice(0,1)) {",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,null,1]]]."
          }
        ]
      },
      {
        "correct": "    const jobs = batch.map(load);",
        "why": "Start one lookup per position, keeping duplicate positions.",
        "wrong": [
          {
            "text": "    const jobs = [...new Set(batch)].map(load);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[null,1],[0,1],[0]]]."
          },
          {
            "text": "    const jobs = batch.slice(1).map(load);",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,1],[1],[]]]."
          },
          {
            "text": "    const jobs = batch.map(k=>load(Math.abs(k)));",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[3,3,1],[3,1],[3]]]."
          }
        ]
      },
      {
        "correct": "    out.push(await Promise.all(jobs));",
        "why": "Preserve each batch and every result in request order.",
        "wrong": [
          {
            "text": "    out.unshift(await Promise.all(jobs));",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[0],[0,1],[null,null,1]]]."
          },
          {
            "text": "    out.push((await Promise.all(jobs)).reverse());",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[1,null,null],[1,0],[0]]]."
          },
          {
            "text": "    out.push((await Promise.all(jobs)).filter(x=>x!==null));",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [3,[[1],[0,1],[0]]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  const total = [...calls.values()].reduce((a,b)=>a+b,0);",
        "why": "Sum actual invocations including failed attempts.",
        "wrong": [
          {
            "text": "  const total = calls.size;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [2,[[null,null,1],[0,1],[0]]]."
          },
          {
            "text": "  const total = rounds.length;",
            "why": "Expected [2,[[5,5],[],[5,8]]] for [[4,4],[],[4,7]]. This version returns [3,[[5,5],[],[5,8]]]."
          },
          {
            "text": "  const total = rounds.flat().length;",
            "why": "Expected [3,[[null,null,1],[0,1],[0]]] for [[-2,-2,0],[-2,0],[-2]]. This version returns [6,[[null,null,1],[0,1],[0]]]."
          }
        ]
      },
      "  return [total,out];",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-overlap-clock",
    "revision": 1,
    "title": "The Occupancy Clock",
    "topics": [
      "Sweep line",
      "Intervals",
      "Aggregation"
    ],
    "problem": "Each integer pair [start,end] is a half-open visit with start < end. Return [maximum simultaneous visitors, total duration at that maximum, first tick at that maximum]. Return [0,0,null] for empty input. Add arrivals before departures in the event map, then scan adjacent distinct timestamps. Apply the net change before measuring the interval. On a new peak assign count, duration and first tick in that order.",
    "examples": [
      "solve([[1,4],[2,4],[4,9],[5,8]]) → [2,5,2]",
      "solve([[2,12],[2,12],[12,15]]) → [2,10,2]"
    ],
    "approach": "Combining equal-time deltas avoids a false spike when visitors exchange places. Each pair of consecutive timestamps spans a constant occupancy. A new peak invalidates accumulated duration. A tied peak adds time without moving the first occurrence.",
    "complexity": "Expected O(n + k log k) time and O(k) space for n visits and k distinct endpoints with comparison sorting.",
    "lines": [
      "function solve(visits:[number,number][]):[number,number,number|null] {",
      "  const delta = new Map<number,number>();",
      "  for (const [a,b] of visits) {",
      {
        "correct": "    delta.set(a,(delta.get(a) ?? 0)+1);",
        "why": "Accumulate all arrivals at their shared tick.",
        "wrong": [
          {
            "text": "    delta.set(a,1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [4,3,5]."
          },
          {
            "text": "    delta.set(a,(delta.get(a) ?? 0)-1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [0,0,null]."
          },
          {
            "text": "    delta.set(a,(delta.get(b) ?? 0)+1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [3,3,5]."
          }
        ]
      },
      {
        "correct": "    delta.set(b,(delta.get(b) ?? 0)-1);",
        "why": "Departures subtract from that tick’s existing net change.",
        "wrong": [
          {
            "text": "    delta.set(b,-1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [3,3,5]."
          },
          {
            "text": "    delta.set(b,(delta.get(b) ?? 0)+1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [7,1,8]."
          },
          {
            "text": "    delta.set(b,(delta.get(a) ?? 0)-1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [4,4,5]."
          }
        ]
      },
      "  }",
      {
        "correct": "  const times = [...delta.keys()];",
        "why": "Sweep each distinct endpoint exactly once.",
        "wrong": [
          {
            "text": "  const times = [...delta.values()];",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [0,0,null]."
          },
          {
            "text": "  const times = [...delta.keys()].slice(1);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [1,5,2]."
          },
          {
            "text": "  const times = visits.map(v=>v[0]);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,2,2]."
          }
        ]
      },
      {
        "correct": "  times.sort((a,b)=>a-b);",
        "why": "Numeric time order matters across multiple digits and negative ticks.",
        "wrong": [
          {
            "text": "  times.sort((a,b)=>b-a);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [0,0,null]."
          },
          {
            "text": "  times.sort(()=>0);",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [1,13,1]."
          },
          {
            "text": "  times.sort((a,b)=>String(a)<String(b) ? -1 : 1);",
            "why": "Expected [2,10,2] for [[2,12],[2,12],[12,15]]. This version returns [0,0,null]."
          }
        ]
      },
      "  let active=0,peak=0,duration=0,first:number|null=null;",
      {
        "correct": "  for (let i=0;i<times.length-1;i++) {",
        "why": "Measure each interval that has a right endpoint.",
        "wrong": [
          {
            "text": "  for (let i=0;i<times.length-2;i++) {",
            "why": "Expected [1,4,0] for [[0,1],[2,5]]. This version returns [1,1,0]."
          },
          {
            "text": "  for (let i=0;i<1;i++) {",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [1,1,1]."
          },
          {
            "text": "  for (let i=0;i<Math.floor(times.length/2);i++) {",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,2,2]."
          }
        ]
      },
      "    const t=times[i];",
      {
        "correct": "    active += delta.get(t)!;",
        "why": "Occupancy changes immediately at the left boundary.",
        "wrong": [
          {
            "text": "    active += delta.get(times[i+1])!;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [1,2,1]."
          },
          {
            "text": "    active += 1;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [5,1,8]."
          },
          {
            "text": "    active += -delta.get(t)!;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [0,0,null]."
          }
        ]
      },
      {
        "correct": "    const span = times[i+1]-t;",
        "why": "The half-open duration is the difference between endpoints.",
        "wrong": [
          {
            "text": "    const span = times[i+1]-t+1;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,7,2]."
          },
          {
            "text": "    const span = times[i+1];",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,12,2]."
          },
          {
            "text": "    const span = 1;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,2,2]."
          }
        ]
      },
      {
        "correct": "    if (active>peak) {",
        "why": "A strict improvement starts a fresh peak.",
        "wrong": [
          {
            "text": "    if (active>=peak) {",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,3,5]."
          },
          {
            "text": "    if (active<peak) {",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [0,0,null]."
          },
          {
            "text": "    if (active>0) {",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [1,1,8]."
          }
        ]
      },
      {
        "correct": "      peak = active;",
        "why": "Several simultaneous arrivals can jump more than one level.",
        "wrong": [
          {
            "text": "      peak = peak+1;",
            "why": "Expected [2,10,2] for [[2,12],[2,12],[12,15]]. This version returns [1,13,2]."
          },
          {
            "text": "      peak = span;",
            "why": "Expected [2,10,2] for [[2,12],[2,12],[12,15]]. This version returns [10,10,2]."
          },
          {
            "text": "      peak = i;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [3,3,5]."
          }
        ]
      },
      {
        "correct": "      duration = span;",
        "why": "Discard the time spent at every lower maximum.",
        "wrong": [
          {
            "text": "      duration = duration+span;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,6,2]."
          },
          {
            "text": "      duration = 0;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,3,2]."
          },
          {
            "text": "      duration = active;",
            "why": "Expected [2,10,2] for [[2,12],[2,12],[12,15]]. This version returns [2,2,2]."
          }
        ]
      },
      {
        "correct": "      first = t;",
        "why": "The new maximum starts at the current left boundary.",
        "wrong": [
          {
            "text": "      first = times[i+1];",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,5,4]."
          },
          {
            "text": "      first = i;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,5,1]."
          },
          {
            "text": "      first = times[0];",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,5,1]."
          }
        ]
      },
      {
        "correct": "    } else if (active===peak) duration += span;",
        "why": "A disconnected interval at the same peak also contributes its whole length.",
        "wrong": [
          {
            "text": "    } else if (active===peak) duration += 1;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,3,2]."
          },
          {
            "text": "    } else if (active===peak) duration += active;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,4,2]."
          },
          {
            "text": "    } else if (active===peak) duration += 0;",
            "why": "Expected [2,5,2] for [[1,4],[2,4],[4,9],[5,8]]. This version returns [2,2,2]."
          }
        ]
      },
      "  }",
      "  return [peak,duration,first];",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-rune-lanes",
    "revision": 1,
    "title": "The Rune Lane Codec",
    "topics": [
      "Unicode",
      "Compression",
      "Invariants"
    ],
    "problem": "Encode a string of Unicode scalar values into runs of at most three equal code points. Return [code point count, UTF-16 offset after the longest encoded run, runs]. Each run is [symbol, count, UTF-16 start]. Earliest run wins equal lengths. Empty input returns [0,0,[]]. Read the previous run before choosing whether to merge. On each symbol advance offset, increment the point count, then read the run length. On improvement store the length before the end offset.",
    "examples": [
      "solve(\"a🐉🐉b\") → [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]",
      "solve(\"aaaabbb\") → [7,3,[[\"a\",3,0],[\"a\",1,3],[\"b\",3,4]]]"
    ],
    "approach": "String iteration yields whole code points. A supplementary character still advances the UTF-16 offset by two. Splitting on a fourth repeat keeps every stored count within the codec limit.",
    "complexity": "O(n) time and O(n) space for n code points.",
    "lines": [
      "type Run = [string,number,number];",
      "function solve(text:string):[number,number,Run[]] {",
      "  const runs:Run[]=[];",
      "  let offset=0,count=0,best=0,end=0;",
      {
        "correct": "  for (const ch of text) {",
        "why": "Direct iteration preserves repeated supplementary characters as whole points.",
        "wrong": [
          {
            "text": "  for (const ch of text.split(\"\")) {",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [6,1,[[\"a\",1,0],[\"\\ud83d\",1,1],[\"\\udc09\",1,2],[\"\\ud83d\",1,3],[\"\\udc09\",1,4],[\"b\",1,5]]]."
          },
          {
            "text": "  for (const ch of new Set(text)) {",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [3,1,[[\"a\",1,0],[\"🐉\",1,1],[\"b\",1,3]]]."
          },
          {
            "text": "  for (const ch of Array.from(text).reverse()) {",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"b\",1,0],[\"🐉\",2,1],[\"a\",1,5]]]."
          }
        ]
      },
      {
        "correct": "    const previous = runs.at(-1);",
        "why": "A symbol can extend only the immediately preceding run.",
        "wrong": [
          {
            "text": "    const previous = runs[0];",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,1,[[\"a\",1,0],[\"🐉\",1,1],[\"🐉\",1,3],[\"b\",1,5]]]."
          },
          {
            "text": "    const previous = runs.at(-2);",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,1,[[\"a\",1,0],[\"🐉\",1,1],[\"🐉\",1,3],[\"b\",1,5]]]."
          },
          {
            "text": "    const previous = runs[1];",
            "why": "Expected [7,3,[[\"a\",3,0],[\"a\",1,3],[\"b\",3,4]]] for \"aaaabbb\". This version returns [7,4,[[\"a\",1,0],[\"a\",3,1],[\"b\",1,4],[\"b\",1,5],[\"b\",1,6]]]."
          }
        ]
      },
      {
        "correct": "    if (previous && previous[0]===ch && previous[1]<3) {",
        "why": "Only a matching symbol below the cap may extend a run.",
        "wrong": [
          {
            "text": "    if (previous && previous[0]===ch && previous[1]<=3) {",
            "why": "Expected [7,3,[[\"a\",3,0],[\"a\",1,3],[\"b\",3,4]]] for \"aaaabbb\". This version returns [7,4,[[\"a\",4,0],[\"b\",3,4]]]."
          },
          {
            "text": "    if (previous && previous[0]===ch) {",
            "why": "Expected [7,3,[[\"a\",3,0],[\"a\",1,3],[\"b\",3,4]]] for \"aaaabbb\". This version returns [7,4,[[\"a\",4,0],[\"b\",3,4]]]."
          },
          {
            "text": "    if (previous && previous[1]<3) {",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"a\",3,0],[\"b\",1,5]]]."
          }
        ]
      },
      {
        "correct": "      previous[1] += 1;",
        "why": "One more scalar contributes one count.",
        "wrong": [
          {
            "text": "      previous[1] += ch.length;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"a\",1,0],[\"🐉\",3,1],[\"b\",1,5]]]."
          },
          {
            "text": "      previous[1] += 2;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"a\",1,0],[\"🐉\",3,1],[\"b\",1,5]]]."
          },
          {
            "text": "      previous[1] += 0;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,1,[[\"a\",1,0],[\"🐉\",1,1],[\"b\",1,5]]]."
          }
        ]
      },
      "    } else {",
      {
        "correct": "      runs.push([ch,1,offset]);",
        "why": "A fresh run begins at the current UTF-16 cursor.",
        "wrong": [
          {
            "text": "      runs.push([ch,1,count]);",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,3]]]."
          },
          {
            "text": "      runs.push([ch,0,offset]);",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"a\",0,0],[\"🐉\",1,1],[\"b\",0,5]]]."
          },
          {
            "text": "      runs.push([ch,1,offset+ch.length]);",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,5,[[\"a\",1,1],[\"🐉\",2,3],[\"b\",1,6]]]."
          }
        ]
      },
      "    }",
      {
        "correct": "    offset += ch.length;",
        "why": "UTF-16 width differs between basic and supplementary characters.",
        "wrong": [
          {
            "text": "    offset += 1;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,3,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,3]]]."
          },
          {
            "text": "    offset += ch.codePointAt(0)!;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,256115,[[\"a\",1,0],[\"🐉\",2,97],[\"b\",1,256115]]]."
          },
          {
            "text": "    offset += 2;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,6,[[\"a\",1,0],[\"🐉\",2,2],[\"b\",1,6]]]."
          }
        ]
      },
      {
        "correct": "    count += 1;",
        "why": "Count symbols independently of their encoded width.",
        "wrong": [
          {
            "text": "    count += ch.length;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [6,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "    count += runs.length;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [8,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "    count += 0;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [0,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          }
        ]
      },
      {
        "correct": "    const length = runs.at(-1)![1];",
        "why": "Read the updated run length after either branch.",
        "wrong": [
          {
            "text": "    const length = runs[0][1];",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,1,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "    const length = runs.length;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,6,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "    const length = ch.length;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,3,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          }
        ]
      },
      {
        "correct": "    if (length>best) {",
        "why": "Update both winning fields when a run first exceeds the previous record.",
        "wrong": [
          {
            "text": "    if (length>=best) {",
            "why": "Expected [7,3,[[\"a\",3,0],[\"a\",1,3],[\"b\",3,4]]] for \"aaaabbb\". This version returns [7,7,[[\"a\",3,0],[\"a\",1,3],[\"b\",3,4]]]."
          },
          {
            "text": "    if (length<best) {",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,0,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "    if (length===3) {",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,0,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          }
        ]
      },
      {
        "correct": "      best = length;",
        "why": "The best score measures run length in code points.",
        "wrong": [
          {
            "text": "      best = offset;",
            "why": "Expected [5,7,[[\"x\",1,0],[\"🐉\",3,1],[\"🐉\",1,7]]] for \"x🐉🐉🐉🐉\". This version returns [5,5,[[\"x\",1,0],[\"🐉\",3,1],[\"🐉\",1,7]]]."
          },
          {
            "text": "      best = 3;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,1,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "      best = 0;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,6,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          }
        ]
      },
      {
        "correct": "      end = offset;",
        "why": "The advanced cursor is the exclusive end.",
        "wrong": [
          {
            "text": "      end = count;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,3,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "      end = offset-ch.length;",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,3,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "      end = runs.at(-1)![2];",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,1,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          }
        ]
      },
      "    }",
      "  }",
      {
        "correct": "  return [count,end,runs];",
        "why": "Return the total point count followed by the winning UTF-16 boundary.",
        "wrong": [
          {
            "text": "  return [end,count,runs];",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [5,4,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "  return [offset,end,runs];",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [6,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          },
          {
            "text": "  return [count,best,runs];",
            "why": "Expected [4,5,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]] for \"a🐉🐉b\". This version returns [4,2,[[\"a\",1,0],[\"🐉\",2,1],[\"b\",1,5]]]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-patch-decoder",
    "revision": 1,
    "title": "The Untrusted Patch Stream",
    "topics": [
      "Unknown",
      "Type guards",
      "Partial updates"
    ],
    "problem": "Process JSON values in order. Accept an object only when its version is a positive integer strictly above the latest accepted version, it has a name field, and name is null or a nonblank string. Ignore extra fields. Null clears the name. Trim accepted strings. Return [latest version, current name, accepted count], initially [0,null,0]. Complete each check before starting the next. Check shape, version, then name. Commit version, name and acceptance count in that order.",
    "examples": [
      "solve([{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]) → [5,\"Li\",2]",
      "solve([{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]) → [3,null,2]"
    ],
    "approach": "Refine unknown values before reading fields. TypeScript needs a numeric type guard even when checking integer status. Invalid newer patches must leave the version available for a later valid update.",
    "complexity": "O(n + s) time and O(m) auxiliary space for n values, total inspected string length s and longest inspected string m.",
    "lines": [
      "function solve(stream:unknown[]):[number,string|null,number] {",
      "  let version=0, accepted=0, name:string|null=null;",
      "  for (const raw of stream) {",
      {
        "correct": "    if (typeof raw!==\"object\" || raw===null || Array.isArray(raw)) continue;",
        "why": "Exclude primitives, null and arrays before inspecting an object.",
        "wrong": [
          {
            "text": "    if (typeof raw!==\"object\" || Array.isArray(raw)) continue;",
            "why": "TypeScript rejects this line with TS18047. 'raw' is possibly 'null'."
          },
          {
            "text": "    if (raw===null || raw===undefined) continue;",
            "why": "TypeScript rejects this line with TS2638. Type '{}' may represent a primitive value, which is not permitted as the right operand of the 'in' operator."
          },
          {
            "text": "    if (typeof raw!==\"object\" || raw===null || !Array.isArray(raw)) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,null,0]."
          }
        ]
      },
      {
        "correct": "    if (!(\"version\" in raw)) continue;",
        "why": "Narrow to objects exposing the version field.",
        "wrong": [
          {
            "text": "    if (!(\"id\" in raw)) continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'version' does not exist on type 'object & Record<\"id\", unknown>'."
          },
          {
            "text": "    if (!(\"version\" in raw && \"id\" in raw)) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,null,0]."
          },
          {
            "text": "    if (!(\"name\" in raw)) continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'version' does not exist on type 'object & Record<\"name\", unknown>'."
          }
        ]
      },
      {
        "correct": "    const v = raw.version;",
        "why": "Preserve the original value so a string cannot pass by coercion.",
        "wrong": [
          {
            "text": "    const v = Number(raw.version);",
            "why": "Expected [0,null,0] for [null,[],5,{\"name\":\"x\"},{\"version\":\"1\",\"name\":\"x\"},{\"version\":2.5,\"name\":\"y\"},{\"version\":4,\"name\":false}]. This version returns [1,\"x\",1]."
          },
          {
            "text": "    const v = String(raw.version) as unknown;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,null,0]."
          },
          {
            "text": "    const v = [raw.version] as unknown;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,null,0]."
          }
        ]
      },
      {
        "correct": "    if (typeof v!==\"number\" || !Number.isInteger(v)) continue;",
        "why": "Require both a numeric runtime type and a whole value.",
        "wrong": [
          {
            "text": "    if (typeof v!==\"number\") continue;",
            "why": "Expected [0,null,0] for [null,[],5,{\"name\":\"x\"},{\"version\":\"1\",\"name\":\"x\"},{\"version\":2.5,\"name\":\"y\"},{\"version\":4,\"name\":false}]. This version returns [2.5,\"y\",1]."
          },
          {
            "text": "    if (!Number.isInteger(v)) continue;",
            "why": "TypeScript rejects this line with TS18046. 'v' is of type 'unknown'."
          },
          {
            "text": "    if (typeof v!==\"number\" || v%2!==0) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [4,\"Ada\",1]."
          }
        ]
      },
      {
        "correct": "    if (v<=version) continue;",
        "why": "Gaps are legal, replays and older versions are stale.",
        "wrong": [
          {
            "text": "    if (v<version) continue;",
            "why": "Expected [3,null,2] for [{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]. This version returns [3,\"B\",3]."
          },
          {
            "text": "    if (v<=0) continue;",
            "why": "Expected [3,null,2] for [{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]. This version returns [3,\"B\",3]."
          },
          {
            "text": "    if (v!==version+1) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,null,0]."
          }
        ]
      },
      {
        "correct": "    if (!(\"name\" in raw)) continue;",
        "why": "A present null carries different meaning from an absent field.",
        "wrong": [
          {
            "text": "    if (!(\"label\" in raw)) continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'name' does not exist on type 'object & Record<\"version\", unknown> & Record<\"label\", unknown>'."
          },
          {
            "text": "    if (!(\"name\" in raw && \"id\" in raw)) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,null,0]."
          },
          {
            "text": "    if (!(\"version\" in raw)) continue;",
            "why": "TypeScript rejects this line with TS2339. Property 'name' does not exist on type 'object & Record<\"version\", unknown>'."
          }
        ]
      },
      {
        "correct": "    const value = raw.name;",
        "why": "Keep null, empty strings and invalid primitives distinct.",
        "wrong": [
          {
            "text": "    const value = String(raw.name) as unknown;",
            "why": "Expected [3,null,2] for [{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]. This version returns [3,\"null\",2]."
          },
          {
            "text": "    const value = (raw.name ?? \"\") as unknown;",
            "why": "Expected [3,null,2] for [{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]. This version returns [3,\"B\",2]."
          },
          {
            "text": "    const value = (raw.name || null) as unknown;",
            "why": "Expected [0,null,0] for [null,[],5,{\"name\":\"x\"},{\"version\":\"1\",\"name\":\"x\"},{\"version\":2.5,\"name\":\"y\"},{\"version\":4,\"name\":false}]. This version returns [4,null,1]."
          }
        ]
      },
      {
        "correct": "    if (value!==null && (typeof value!==\"string\" || value.trim()===\"\")) continue;",
        "why": "Reject whitespace-only names before changing state.",
        "wrong": [
          {
            "text": "    if (value!==null && (typeof value!==\"string\")) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,\"\",2]."
          },
          {
            "text": "    if (value!==null && (typeof value!==\"string\" || value===\"\")) continue;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,\"\",2]."
          },
          {
            "text": "    if (value!==null && (value.trim()===\"\")) continue;",
            "why": "TypeScript rejects this line with TS18048. 'value' is possibly 'undefined'."
          }
        ]
      },
      {
        "correct": "    version = v;",
        "why": "The accepted version may jump.",
        "wrong": [
          {
            "text": "    version = version+1;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [2,\"Li\",2]."
          },
          {
            "text": "    version = accepted;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [1,\"Li\",2]."
          },
          {
            "text": "    version = 0;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [0,\"Li\",2]."
          }
        ]
      },
      {
        "correct": "    name = value===null ? null : value.trim();",
        "why": "A null clears explicitly and trimming preserves case.",
        "wrong": [
          {
            "text": "    name = value;",
            "why": "Expected [7,\"North\",1] for [{\"version\":0,\"name\":\"x\"},{\"version\":7,\"name\":\" North \"},{\"version\":3,\"name\":\"old\"},{\"version\":8,\"name\":\"\"},{\"version\":9}]. This version returns [7,\" North \",1]."
          },
          {
            "text": "    name = value===null ? name : value.trim();",
            "why": "Expected [3,null,2] for [{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]. This version returns [3,\"A\",2]."
          },
          {
            "text": "    name = value===null ? null : value.toLowerCase().trim();",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,\"li\",2]."
          }
        ]
      },
      {
        "correct": "    accepted += 1;",
        "why": "Count every accepted patch including a clear.",
        "wrong": [
          {
            "text": "    accepted += version;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,\"Li\",9]."
          },
          {
            "text": "    accepted += name===null ? 0 : 1;",
            "why": "Expected [3,null,2] for [{\"version\":2,\"name\":\"A\"},{\"version\":3,\"name\":null},{\"version\":3,\"name\":\"B\"}]. This version returns [3,null,1]."
          },
          {
            "text": "    accepted += 0;",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,\"Li\",0]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return [version,name,accepted];",
        "why": "Report committed state and acceptance count.",
        "wrong": [
          {
            "text": "  return [accepted,name,version];",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [2,\"Li\",5]."
          },
          {
            "text": "  return [version,null,accepted];",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,null,2]."
          },
          {
            "text": "  return [version,name,stream.length];",
            "why": "Expected [5,\"Li\",2] for [{\"version\":4,\"name\":\" Ada \"},{\"version\":5,\"name\":\"   \"},{\"version\":5,\"name\":\"Li\"}]. This version returns [5,\"Li\",3]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-prefix-ledger",
    "revision": 1,
    "title": "The Prefix Ledger",
    "topics": [
      "Recursive types",
      "Tries",
      "Indexing"
    ],
    "problem": "Given [words,queries] of lowercase ASCII strings, answer each query with [prefix count, exact count]. Count every occurrence including duplicates and empty words. Empty prefix matches all words. Build a trie with a fresh child map at every node. On insertion count the root before walking. Install each child, descend, then increment its prefix count. Finish by counting the exact word. On lookup return zeros immediately for a missing branch.",
    "examples": [
      "solve([[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]) → [[4,0],[3,1],[2,2],[0,0],[0,0]]",
      "solve([[\"\",\"aa\",\"aaa\"],[\"\",\"a\",\"aa\",\"aa\",\"aaaa\"]]) → [[3,1],[2,0],[2,1],[2,1],[0,0]]"
    ],
    "approach": "Every inserted word passes through the root and all nodes on its spelling path. Exact matches contribute only at the terminal node. Keeping both counts lets queries stop at their endpoint without scanning descendants.",
    "complexity": "Expected O(w + q + s) time for w words, q queries and s total characters. Space is O(p + q) for p distinct prefixes and the results.",
    "lines": [
      "type Trie = {pass:number, exact:number, children:Map<string,Trie>};",
      "function solve([words,queries]:[string[],string[]]):number[][] {",
      {
        "correct": "  const fresh = ():Trie => ({pass:0,exact:0,children:new Map()});",
        "why": "A typed child map connects each letter to another trie node.",
        "wrong": [
          {
            "text": "  const fresh = ():Trie => ({pass:0,exact:0,children:new Map<number,Trie>()});",
            "why": "TypeScript rejects this line with TS2322. Type 'Map<number, Trie>' is not assignable to type 'Map<string, Trie>'.   Type 'number' is not assignable to type 'string'."
          },
          {
            "text": "  const fresh = ():Trie => ({pass:0,exact:0,children:new Map<string,number>()});",
            "why": "TypeScript rejects this line with TS2322. Type 'Map<string, number>' is not assignable to type 'Map<string, Trie>'.   Type 'number' is not assignable to type 'Trie'."
          },
          {
            "text": "  const fresh = ():Trie => ({pass:0,exact:0,children:new Set<Trie>()});",
            "why": "TypeScript rejects this line with TS2739. Type 'Set<Trie>' is missing the following properties from type 'Map<string, Trie>': get, set"
          }
        ]
      },
      "  const root=fresh();",
      {
        "correct": "  for (const word of words) {",
        "why": "Every occurrence contributes, including empty words.",
        "wrong": [
          {
            "text": "  for (const word of new Set(words)) {",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[3,0],[2,1],[1,1],[0,0],[0,0]]."
          },
          {
            "text": "  for (const word of queries) {",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[5,1],[3,1],[1,1],[1,1],[1,1]]."
          },
          {
            "text": "  for (const word of words.filter(Boolean)) {",
            "why": "Expected [[3,1],[2,0],[2,1],[2,1],[0,0]] for [[\"\",\"aa\",\"aaa\"],[\"\",\"a\",\"aa\",\"aa\",\"aaaa\"]]. This version returns [[2,0],[2,0],[2,1],[2,1],[0,0]]."
          }
        ]
      },
      "    let node=root;",
      {
        "correct": "    root.pass += 1;",
        "why": "All words share the empty prefix.",
        "wrong": [
          {
            "text": "    root.pass += word.length;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[6,0],[3,1],[2,2],[0,0],[0,0]]."
          },
          {
            "text": "    root.pass += 0;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[0,0],[3,1],[2,2],[0,0],[0,0]]."
          },
          {
            "text": "    root.pass += words.length;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[16,0],[3,1],[2,2],[0,0],[0,0]]."
          }
        ]
      },
      "    for (const ch of word) {",
      {
        "correct": "      const child:Trie = node.children.get(ch) ?? fresh();",
        "why": "Reuse the existing edge under this parent or allocate a new node.",
        "wrong": [
          {
            "text": "      const child:Trie = fresh();",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[1,0],[1,1],[0,0],[0,0]]."
          },
          {
            "text": "      const child:Trie = root.children.get(ch) ?? fresh();",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[1,1],[0,0],[0,0]]."
          },
          {
            "text": "      const child:Trie = node.children.get(word) ?? fresh();",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[1,0],[1,1],[0,0],[0,0]]."
          }
        ]
      },
      {
        "correct": "      node.children.set(ch,child);",
        "why": "Keep the exact child object that will receive the counts.",
        "wrong": [
          {
            "text": "      node.children.set(word,child);",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[0,0],[0,0],[0,0]]."
          },
          {
            "text": "      node.children.set(ch,node);",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[8,2],[8,2],[8,2],[0,0],[0,0]]."
          },
          {
            "text": "      node.children.set(ch,fresh());",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[0,0],[0,0],[0,0],[0,0]]."
          }
        ]
      },
      {
        "correct": "      node = child;",
        "why": "Descend once per character.",
        "wrong": [
          {
            "text": "      node = root;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[10,4],[0,0],[0,0],[0,0],[0,0]]."
          },
          {
            "text": "      node = fresh();",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[0,0],[0,0],[0,0],[0,0]]."
          },
          {
            "text": "      node = node;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[10,4],[0,0],[0,0],[0,0],[0,0]]."
          }
        ]
      },
      {
        "correct": "      node.pass += 1;",
        "why": "Increment each traversed prefix exactly once for this occurrence.",
        "wrong": [
          {
            "text": "      node.pass += word.length;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[5,1],[4,2],[0,0],[0,0]]."
          },
          {
            "text": "      node.pass += 0;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[0,1],[0,2],[0,0],[0,0]]."
          },
          {
            "text": "      node.pass += node.exact;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[2,1],[1,2],[0,0],[0,0]]."
          }
        ]
      },
      "    }",
      {
        "correct": "    node.exact += 1;",
        "why": "Only the terminal node records the whole word.",
        "wrong": [
          {
            "text": "    node.exact += node.pass;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[2,3],[0,0],[0,0]]."
          },
          {
            "text": "    node.exact += word.length;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[2,4],[0,0],[0,0]]."
          },
          {
            "text": "    node.exact += 0;",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,0],[2,0],[0,0],[0,0]]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return queries.map(query=>{",
        "why": "Visit every query in original order, including repeats.",
        "wrong": [
          {
            "text": "  return words.map(query=>{",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[3,1],[2,2],[2,2],[1,1]]."
          },
          {
            "text": "  return queries.slice().reverse().map(query=>{",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[0,0],[0,0],[2,2],[3,1],[4,0]]."
          },
          {
            "text": "  return [...new Set(queries)].map(query=>{",
            "why": "Expected [[3,1],[2,0],[2,1],[2,1],[0,0]] for [[\"\",\"aa\",\"aaa\"],[\"\",\"a\",\"aa\",\"aa\",\"aaaa\"]]. This version returns [[3,1],[2,0],[2,1],[0,0]]."
          }
        ]
      },
      "    let node=root;",
      "    for (const ch of query) {",
      {
        "correct": "      const child:Trie|undefined = node.children.get(ch);",
        "why": "Follow this query’s next edge from its current parent.",
        "wrong": [
          {
            "text": "      const child:Trie|undefined = root.children.get(ch);",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[1,1],[0,0],[0,0]]."
          },
          {
            "text": "      const child:Trie|undefined = node.children.get(query);",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[0,0],[0,0],[0,0]]."
          },
          {
            "text": "      const child:Trie|undefined = node.children.get(ch.toUpperCase());",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[0,0],[0,0],[0,0],[0,0]]."
          }
        ]
      },
      {
        "correct": "      if (!child) return [0,0];",
        "why": "A missing prefix rules out both kinds of match.",
        "wrong": [
          {
            "text": "      if (!child) return [node.pass,0];",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[2,2],[3,0],[4,0]]."
          },
          {
            "text": "      if (!child) return [0,node.exact];",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[2,2],[0,1],[0,0]]."
          },
          {
            "text": "      if (!child) return [];",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[3,1],[2,2],[],[]]."
          }
        ]
      },
      "      node=child;",
      "    }",
      {
        "correct": "    return [node.pass,node.exact];",
        "why": "Report all extensions first and complete words second.",
        "wrong": [
          {
            "text": "    return [node.exact,node.pass];",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[0,4],[1,3],[2,2],[0,0],[0,0]]."
          },
          {
            "text": "    return [node.pass,node.pass];",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,4],[3,3],[2,2],[0,0],[0,0]]."
          },
          {
            "text": "    return [root.pass,node.exact];",
            "why": "Expected [[4,0],[3,1],[2,2],[0,0],[0,0]] for [[\"a\",\"ab\",\"ab\",\"b\"],[\"\",\"a\",\"ab\",\"ac\",\"z\"]]. This version returns [[4,0],[4,1],[4,2],[0,0],[0,0]]."
          }
        ]
      },
      "  });",
      "}"
    ],
    "difficulty": "legendary"
  },
  {
    "id": "ts-preemptive-clock",
    "revision": 1,
    "title": "The Preemptive Clock",
    "topics": [
      "Scheduling",
      "Simulation",
      "Metrics"
    ],
    "problem": "Each job is [arrival, duration]. Both are integers. Arrival is in 0..9, duration in 1..5, with at most eight jobs. At each integer tick run one arrived unfinished job for one tick. Prefer least remaining work, then smallest input index. Return [execution trace, completion time per job, total waiting time]. Record -1 for idle ticks. Stop at the final completion. Build remaining before completion state. During execution log the choice, spend one tick, then record completion. Sum waiting time after the simulation.",
    "examples": [
      "solve([[0,4],[1,1],[2,2]]) → [[0,1,2,2,0,0,0],[7,2,4],3]",
      "solve([[2,1],[2,1]]) → [[-1,-1,0,1],[3,4],1]"
    ],
    "approach": "Reconsidering every tick permits preemption. An ascending scan with strict improvement keeps the first tie. Elapsed time from arrival to completion consists of the job’s own execution plus waiting, even across multiple interruptions.",
    "complexity": "O(nT + n) time and O(n + T) space for n jobs finishing by tick T.",
    "lines": [
      "function solve(jobs:[number,number][]):[number[],number[],number] {",
      {
        "correct": "  const left = jobs.map(j=>j[1]);",
        "why": "Each job starts with its full duration remaining.",
        "wrong": [
          {
            "text": "  const left = jobs.map(j=>j[0]);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[-1,1,2,2],[0,2,4],-4]."
          },
          {
            "text": "  const left = jobs.map(()=>1);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2],[1,2,3],-4]."
          },
          {
            "text": "  const left = jobs.map(j=>j[0]+j[1]);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,1,0,0,0,2,2,2,2],[6,3,10],9]."
          }
        ]
      },
      {
        "correct": "  const finish = jobs.map(()=>0);",
        "why": "Reserve a numeric completion slot per job.",
        "wrong": [
          {
            "text": "  const finish = jobs.map(()=>0).concat(0);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4,0],3]."
          },
          {
            "text": "  const finish = jobs.map(()=>false);",
            "why": "TypeScript rejects this line with TS2322. Type 'number' is not assignable to type 'boolean'."
          },
          {
            "text": "  const finish = jobs.map(()=>null);",
            "why": "TypeScript rejects this line with TS2322. Type 'number' is not assignable to type 'null'."
          }
        ]
      },
      "  const trace:number[]=[];",
      {
        "correct": "  for (let t=0;t<49 && left.some(x=>x>0);t++) {",
        "why": "Continue through idle gaps until every job is complete.",
        "wrong": [
          {
            "text": "  for (let t=0;t<49 && left.every(x=>x>0);t++) {",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1],[0,2,0],-8]."
          },
          {
            "text": "  for (let t=0;t<49 && t<jobs.length;t++) {",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2],[0,2,0],-8]."
          },
          {
            "text": "  for (let t=0;t<49 && left.some(x=>x>=0);t++) {",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[7,2,4],3]."
          }
        ]
      },
      {
        "correct": "    let chosen = -1;",
        "why": "The sentinel represents a tick without eligible work.",
        "wrong": [
          {
            "text": "    let chosen = 0;",
            "why": "Expected [[-1,-1,0,1],[3,4],1] for [[2,1],[2,1]]. This version returns [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0],-5]."
          },
          {
            "text": "    let chosen = jobs.length-1;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],[0,0,2],-8]."
          },
          {
            "text": "    let chosen = jobs.length;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[0,0,0],-10]."
          }
        ]
      },
      "    for (let i=0;i<jobs.length;i++) {",
      {
        "correct": "      if (jobs[i][0]>t || left[i]<=0) continue;",
        "why": "Only arrived jobs with work remaining are eligible.",
        "wrong": [
          {
            "text": "      if (jobs[i][0]>=t || left[i]<=0) continue;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[-1,0,1,2,2,0,0,0],[8,3,5],6]."
          },
          {
            "text": "      if (left[i]<=0) continue;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[1,2,2,0,0,0,0],[7,1,3],1]."
          },
          {
            "text": "      if (jobs[i][0]>t) continue;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,2,0],-8]."
          }
        ]
      },
      {
        "correct": "      if (chosen<0 || left[i]<left[chosen]) chosen=i;",
        "why": "Replace only on strictly smaller remaining work.",
        "wrong": [
          {
            "text": "      if (chosen<0 || left[i]<=left[chosen]) chosen=i;",
            "why": "Expected [[-1,-1,0,1],[3,4],1] for [[2,1],[2,1]]. This version returns [[-1,-1,1,0],[4,3],1]."
          },
          {
            "text": "      if (chosen<0 || jobs[i][1]<jobs[chosen][1]) chosen=i;",
            "why": "Expected [[0,0,0,1],[3,4],1] for [[0,3],[2,1]]. This version returns [[0,0,1,0],[4,3],1]."
          },
          {
            "text": "      if (chosen<0 || left[i]>left[chosen]) chosen=i;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,0,0,2,0,1,2],[5,6,7],8]."
          }
        ]
      },
      "    }",
      {
        "correct": "    trace.push(chosen);",
        "why": "Include the original index or the idle sentinel.",
        "wrong": [
          {
            "text": "    trace.push(t);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,3,4,5,6],[7,2,4],3]."
          },
          {
            "text": "    trace.push(chosen+1);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[1,2,3,3,1,1,1],[7,2,4],3]."
          },
          {
            "text": "    trace.push(left[chosen]);",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[4,1,2,1,3,2,1],[7,2,4],3]."
          }
        ]
      },
      "    if (chosen<0) continue;",
      {
        "correct": "    left[chosen] -= 1;",
        "why": "A single tick consumes a single unit.",
        "wrong": [
          {
            "text": "    left[chosen] -= jobs[chosen][1];",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2],[1,2,3],-4]."
          },
          {
            "text": "    left[chosen] -= t+1;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,0],[0,0,0],-10]."
          },
          {
            "text": "    left[chosen] -= 0;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0],-10]."
          }
        ]
      },
      {
        "correct": "    if (left[chosen]===0) finish[chosen] = t+1;",
        "why": "A job completes at the end of its last tick.",
        "wrong": [
          {
            "text": "    if (left[chosen]===1) finish[chosen] = t+1;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[6,0,3],-1]."
          },
          {
            "text": "    if (t===0) finish[chosen] = t+1;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[1,0,0],-9]."
          },
          {
            "text": "    if (left[chosen]>0) finish[chosen] = t+1;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[6,0,3],-1]."
          }
        ]
      },
      "  }",
      "  let waiting=0;",
      "  for (const [i,[arrival,duration]] of jobs.entries()) {",
      {
        "correct": "    const elapsed = finish[i]-arrival;",
        "why": "Turnaround excludes time before the job arrives.",
        "wrong": [
          {
            "text": "    const elapsed = finish[i];",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],6]."
          },
          {
            "text": "    const elapsed = finish[i]-arrival+1;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],6]."
          },
          {
            "text": "    const elapsed = duration-arrival;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],-3]."
          }
        ]
      },
      {
        "correct": "    waiting += elapsed-duration;",
        "why": "Remove execution from turnaround to isolate waiting.",
        "wrong": [
          {
            "text": "    waiting += elapsed;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],10]."
          },
          {
            "text": "    waiting += elapsed-arrival;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],7]."
          },
          {
            "text": "    waiting += duration-elapsed;",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],-3]."
          }
        ]
      },
      "  }",
      {
        "correct": "  return [trace,finish,waiting];",
        "why": "Keep completion times aligned with input indexes.",
        "wrong": [
          {
            "text": "  return [finish,trace,waiting];",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[7,2,4],[0,1,2,2,0,0,0],3]."
          },
          {
            "text": "  return [trace,finish,trace.length];",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[7,2,4],7]."
          },
          {
            "text": "  return [trace,finish.slice().sort(),waiting];",
            "why": "Expected [[0,1,2,2,0,0,0],[7,2,4],3] for [[0,4],[1,1],[2,2]]. This version returns [[0,1,2,2,0,0,0],[2,4,7],3]."
          }
        ]
      },
      "}"
    ],
    "difficulty": "legendary"
  }
];
