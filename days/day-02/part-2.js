const fs = require("fs");

const text = fs.readFileSync("days/day-02/input.txt", "utf-8").trim().split("");

const colors = "roygbv";
const counts = {};

for (const color of text) {
  counts[color] = (counts[color] || 0) + 1;
}

let position = 0;
let totalDistance = 0;

while (text.length > 0) {
  let bestColor = null;
  let bestDistance = 0;

  for (const color of colors) {
    if (!counts[color]) continue;

    const target = colors.indexOf(color);
    const distance = (target - position + 6) % 6 || 6;

    if (distance > bestDistance) {
      bestDistance = distance;
      bestColor = color;
    }
  }

  totalDistance += bestDistance;
  position = colors.indexOf(bestColor);
  counts[bestColor]--;

  text.pop();
}

console.log(totalDistance);
