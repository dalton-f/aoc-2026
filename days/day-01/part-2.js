const fs = require("fs");

const text = fs
  .readFileSync("days/day-01/input.txt", "utf-8")
  .trim()
  .split(/\r?\n/)
  .map((id) => id.trim());

const idFrequency = {};

for (let i = 0; i < text.length; i++) {
  const id = text[i];

  idFrequency[id] = (idFrequency[id] || 0) + 1;
}

const threeLeastCommonIds = Object.entries(idFrequency)
  .sort((a, b) => a[1] - b[1])
  .slice(0, 3);

const productOfThreeLeastCommonIds = threeLeastCommonIds.reduce(
  (total, entry) => total * entry[0],
  1,
);

console.log(productOfThreeLeastCommonIds);
