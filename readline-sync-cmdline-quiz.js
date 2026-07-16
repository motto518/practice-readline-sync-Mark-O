const input = require('readline-sync');
const correctAnswers = [
  "complex",
  "symbol",
  "true and false",
  "3",
  "object"
];

let name = input.question("What's your name? ");
console.log('Hello, ' + name + '! Are you ready to play a game?');
console.log("Answer the following 5 questions to test your knowledge on Values, Data Types, and Operations!");

const answer1 = input.question("1. What data type is an array?\nYour Answer: ");
const answer2 = input.question("2. What is the name of the data type that represents a unique, immutable identifier?\nYour Answer: ");
const answer3 = input.question("3. What are the two possible values for a Boolean data type? (Format your answer as: what and what )\nYour Answer: ");
const answer4 = input.question("4. What is 15-3*4? (Please enter a number)\nYour Answer: ");
const answer5 = input.question("5. What is the typeof operator for {}?\nYour Answer: ");

const userAnswers = [answer1, answer2, answer3, answer4, answer5];

let score = 0;

for (let i = 0; i < correctAnswers.length; i++) {
  let normalizedUserAnswer = userAnswers[i].toLowerCase().trim();
  
  if (normalizedUserAnswer === correctAnswers[i]) {
    score++;
  }
}

console.log("\n--- YOUR QUIZ RESULTS ---");
console.log(`1. Your answer: ${answer1} | Correct answer: Complex`);
console.log(`2. Your answer: ${answer2} | Correct answer: Symbol`);
console.log(`3. Your answer: ${answer3} | Correct answer: True and False`);
console.log(`4. Your answer: ${answer4} | Correct answer: 3`);
console.log(`5. Your answer: ${answer5} | Correct answer: Object`);

console.log("\n-------------------------");
console.log(`Final Score: You got ${score} out of 5 questions correct!`);
console.log("-------------------------");