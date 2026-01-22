const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const numbers = [];

function isIntegerString(s) {
  const trimmed = s.trim();
  if (trimmed === "") return false;
  return /^-?\d+$/.test(trimmed);
}

function mean(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum / arr.length;
}

function median(arr) {
  const sorted = arr.slice().sort((a, b) => a - b);
  const n = sorted.length;
  const mid = Math.floor(n / 2);

  if (n % 2 === 1) {
    return sorted[mid];
  } else {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
}

function promptUser() {
  rl.question("Enter an integer (or 'q' to quit): ", (input) => {
    const trimmed = input.trim();

    if (trimmed.toLowerCase() === "q") {
      if (numbers.length === 0) {
        console.log("No numbers were entered, so mean and median cannot be calculated.");
        rl.close();
        return;
      }

      const avg = mean(numbers);
      const med = median(numbers);

      console.log("\nYou entered:", numbers.join(", "));
      console.log("Count:", numbers.length);
      console.log("Mean:", avg);
      console.log("Median:", med);

      rl.close();
      return;
    }

    if (!isIntegerString(trimmed)) {
      console.log("Invalid input. Please enter a whole integer (example: 7, -2) or 'q' to quit.");
      promptUser();
      return;
    }

    const value = Number(trimmed);

    if (!Number.isSafeInteger(value)) {
      console.log("That number is too large in magnitude to be safely handled. Please enter a smaller integer.");
      promptUser();
      return;
    }

    numbers.push(value);
    promptUser();
  });
}

rl.on("close", () => {
  process.exit(0);
});

console.log("Mean/Median Calculator");
console.log("Type integers one per line. Type 'q' to quit and see results.\n");

promptUser();
