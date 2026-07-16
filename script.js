
// TASK 1 — LOOP PATTERNS
// Print 1–10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Print only even numbers from 1–10
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Printing 5 to 1
let count = 5;
while (count >= 1) {
  console.log(count);
  count--;
}
console.log("Lift off!");

// TASK 02 — REUSABLE FUNCTIONS 
// Add tax function
function addTax(price) {
  return price + price * 0.16;
}

// classify score function
function classify(score) {
  if (score >= 80) return "Distinction";
  if (score >= 70) return "Merit";
  if (score >= 60) return "Credit";
  if (score >= 50) return "Pass";
  return "Fail";
}

function greet(name) {
  return `Hello, ${name}! Welcome to The Copperbelt University!`;
}

// Call the functions
console.log(addTax(10));   
console.log(addTax(25));   
console.log(classify(81));  
console.log(classify(25));  
console.log(greet("Gift"));
console.log(greet("Carmen"));

// TASK 03 — ARROW FUNCTIONS VERSIONS
// Calculating Tax
const addTax = (price) => price + price * 0.16;

const classify = (score) => {
  if (score >= 80) return "Distinction";
  if (score >= 70) return "Merit";
  if (score >= 60) return "Credit";
  if (score >= 50) return "Pass";
  return "Fail";
};

const greet = (name) => `Hello, ${name}! Welcome to The Copperbelt University!`;

// Function Output
console.log(addTax(100) === addTax(100));       
console.log(classify(85) === classify(85));     
console.log(greet("Naomi") === greet("Naomi"));      

 // NOTES
 /*
  - addTax with arrow is cleaner since it's a single expression with an implicit return.
  - classify / greet: with multiple lines or if-statements, the regular
    function version can be easier to scan because the `function name
    header makes the purpose obvious at a glance. Arrow functions shine
    most for short, single-expression logic.
*/ 

// TASK 4 — A STUDENT PROJECT
// Student object
const student = {
  name: "Gift Kawamwilu",
  age: 22,
  year: 3,
  scores: [72, 65, 88, 91, 54],
  getAverage() {
    const total = this.scores.reduce((sum, score) => sum + score, 0);
    return total / this.scores.length;
  },
};

console.log(student.getAverage()); // prints the average score

// TASK 5 — ARRAY OF STUDENTS
// Student Objects Array
const students = [
  { name: "Gift Kawamwilu", age: 22, year: 3, scores: [72, 65, 88, 91, 54] },
  { name: "Photinah Tobani", age: 40, year: 1, scores: [80, 95, 80, 85, 100] },
  { name: "Gracious Mawere", age: 23, year: 3, scores: [90, 95, 85, 88, 92] },
  { name: "Loveness Kawamwilu", age: 20, year: 1, scores: [30, 20, 45, 35, 25] },
  { name: "Patricia Chibwe", age: 24, year: 3, scores: [55, 60, 58, 62, 65] },
];

// Average function
function getAverage(scores) {
  return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

// Print all student names
for (const s of students) {
  console.log(s.name);
}

// Students with average >= 50
const passingStudents = students.filter((s) => getAverage(s.scores) >= 50);
console.log("Passing students:", passingStudents);

// map: just their names
const studentNames = students.map((s) => s.name);
console.log("All names:", studentNames);

// TASK 06 — PUT IT TOGETHER
// Trying & Catching Errors
for (const s of students) {
  try {
    if (!s.scores || s.scores.length === 0) {
      throw new Error("No scores available");
    }
    const avg = getAverage(s.scores);
    const grade = classify(avg);
    console.log(`${s.name} (Year ${s.year}): avg = ${avg.toFixed(1)}, grade = ${grade}`);
  } catch (err) {
    console.log(`${s.name}: could not calculate grade — ${err.message}`);
  }
}

// Quick test of scores case
const emptyScoreStudent = { name: "New Student", age: 19, year: 1, scores: [] };
try {
  if (!emptyScoreStudent.scores || emptyScoreStudent.scores.length === 0) {
    throw new Error("No scores available");
  }
  const avg = getAverage(emptyScoreStudent.scores);
  console.log(avg);
} catch (err) {
  console.log(`${emptyScoreStudent.name}: could not calculate grade — ${err.message}`);
}
