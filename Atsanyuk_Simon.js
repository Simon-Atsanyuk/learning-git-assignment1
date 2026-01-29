// Assignment: Product condition checker
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const numbers = [];

/**
 * Returns true if the string is a valid whole integer
 * Rejects blanks, decimals, and non-numeric strings
 */
function isIntegerString(s) {
  const trimmed = s.trim();
  if (trimmed === "") return false;
  return /^-?\d+$/.test(trimmed);
}

/**
 * Searches for a condition a * b = c where all are values in the user's list
 * Returns an object describing the match, or null if none is found
 */
function findProductCondition(arr) {
  // Need at least 3 integers to have a*b=c 
  if (arr.length < 3) return null;

  // Check all ordered pairs and see if their product matches any k != i, j.
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (j === i) continue;

      const product = arr[i] * arr[j];

      for (let k = 0; k < arr.length; k++) {
        if (k === i || k === j) continue;

        if (arr[k] === product) {
          return { a: arr[i], b: arr[j], c: arr[k] };
        }
      }
    }
  }

  return null;
}

function promptUser() {
  rl.question("Enter an integer (or 'q' to quit): ", (input) => {
    const trimmed = input.trim();

    // Quit if user enters 'q' or 'Q'
    if (trimmed.toLowerCase() === "q") {
      console.log("\nYou entered:", numbers.join(", "));

      // Handle 0 to n integers
      if (numbers.length < 3) {
        console.log("Condition was not met (need at least 3 integers to test a × b = c).");
        rl.close();
        return;
      }

      const match = findProductCondition(numbers);

      if (match) {
        console.log(`Condition is met: ${match.a} x ${match.b} = ${match.c}`);
      } else {
        console.log("Condition was not met");
      }

      rl.close();
      return;
    }

    // must be integer or q
    if (!isIntegerString(trimmed)) {
      console.log("Error: Please enter a whole integer (example: 7, -2) or 'q' to quit.");
      promptUser();
      return;
    }

    const value = Number(trimmed);

    // Safety check for extremely large integers
    if (!Number.isSafeInteger(value)) {
      console.log("Error: That integer is too large to be safely handled. Please enter a smaller integer.");
      promptUser();
      return;
    }

    numbers.push(value);
    promptUser();
  });
}

// Start
console.log("Product Condition Checker");
console.log("Enter integers one per line. Type 'q' (or 'Q') to quit.\n");

promptUser();

