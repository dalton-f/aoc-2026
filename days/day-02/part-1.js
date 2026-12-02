const fs = require("fs");

const text = fs.readFileSync("days/day-02/input.txt", "utf-8").trim().split("");

const colors = "roygbv";

let position = 0;
let totalDistance = 0;

for (const instruction of text) {
  const target = colors.indexOf(instruction);

  let distance = (target - position + 6) % 6;

  if (distance === 0) distance = 6;

  totalDistance += distance;

  position = target;
}

console.log(totalDistance);
