// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 70) {
  grade = "B";
} else if (score >= 51) {
  grade = "C";
} else {
  grade = "F";
}
const result = score >= 51 ? "passed" : "not passed";
switch (grade) {
  case "A":
    console.log("Excellent result!");
    break;
  case "B":
    console.log("Good result!");
    break;

  case "C":
    console.log("Acceptable result!");
    break;

  case "F":
    console.log("You failed!");
    break;
  default:
    console.log("Try again.");
}
console.log(result);
// continue the chain here
