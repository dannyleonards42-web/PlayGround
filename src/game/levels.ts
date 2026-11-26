/**
 * Static level data and brick definitions for NOVA BREAKER.
 * Kept free of DOM/canvas access so the layouts can be validated in tests.
 */

export const COLS = 12;

/** Rows of 12 columns. Legend: . empty | 1 light | 2 tough (2 hp) | 3 armored (3 hp) | X explosive */
export const LEVELS: readonly string[][] = [
  [
    "............",
    "111111111111",
    "111111111111",
    "222222222222",
    "111111111111",
    "111111111111",
  ],
  [
    "2.11111111.2",
    "2.22222222.2",
    "..11111111..",
    "1.....2....1",
    "113333333311",
    "1.....2....1",
  ],
  [
    "X1111111111X",
    ".2222222222.",
    "..11111111..",
    "...333333...",
    "....1111....",
    ".....11.....",
  ],
  [
    "3.2.3.3.2.3.",
    ".1.1.1.1.1.1",
    "X222222222X.",
    ".1.1.1.1.1.1",
    "3.2.3.3.2.3.",
    "..X.....X...",
  ],
  [
    "333333333331",
    "2.2.2.2.2.2.",
    "111111111111",
    "X..2.22.2..X",
    "333333333331",
    "1.1.1.1.1.1.",
  ],
];

export const BRICK_LEGEND = ".123X";

export const BRICK_STYLE: Record<
  string,
  { fill: string; glow: string; hp: number; score: number }
> = {
  "1": { fill: "#57e6ff", glow: "rgba(87,230,255,0.8)", hp: 1, score: 60 },
  "2": { fill: "#ffc65a", glow: "rgba(255,198,90,0.8)", hp: 2, score: 110 },
  "3": { fill: "#ff6b9d", glow: "rgba(255,107,157,0.8)", hp: 3, score: 200 },
  X: { fill: "#ff5f4d", glow: "rgba(255,95,77,0.95)", hp: 1, score: 150 },
};
