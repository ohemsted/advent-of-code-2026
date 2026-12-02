import run from "aocrunner";

const parseInput = (rawInput: string) => {
  return rawInput
    .split("\n")
    .map((line) => line.split(" ").map((num) => parseInt(num, 10)));
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let counts = {};
  input.forEach(el => counts[`${el}`] = 1  + (counts[`${el}`] || 0))

  const sorted = Object.entries(counts).sort(([, a], [, b]) => b - a);

  let total = 1;
  for (let i = 0; i < 3; i++) {
    total *= parseInt(sorted[i][0], 10);
  }
  return total;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let counts = {};
  input.forEach(el => counts[`${el}`] = 1  + (counts[`${el}`] || 0))

  const sorted = Object.entries(counts).sort(([, a], [, b]) => a - b);

  let total = 1;
  for (let i = 0; i < 3; i++) {
    total *= parseInt(sorted[i][0], 10);
  }
  return total;
};

run({
  part1: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`,
        expected: 186276,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`,
        expected: 193050,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
