const fs = require("fs");

const text = fs
  .readFileSync("days/day-01/input.txt", "utf-8")
  .trim()
  .split("\n");

const idFrequency = {};

for (let i = 0; i < text.length; i++) {
  const id = text[i];

  idFrequency[id] = (idFrequency[id] || 0) + 1;
}

const threeMostCommonIds = Object.entries(idFrequency)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3);

const productOfThreeMostCommonIds = threeMostCommonIds.reduce(
  (total, entry) => total * entry[0],
  1,
);

console.log(productOfThreeMostCommonIds);
