const operations = require("./operations");
const formatResult = require("./formatter");
const path = require("path");

console.log("===== N2: MODULAR CALCULATOR =====");
console.log("Student: Lorren D. Rabe");
console.log("Section: IV-BSIT A");
console.log("Program:", path.basename(__filename));

const [operation, ...rawNumbers] = process.argv.slice(2);
const validOperations = ["add", "subtract", "multiply", "divide", "average"];

if (!validOperations.includes(operation)) {
    console.log("Error: Choose add, subtract, multiply, divide, or average.");
    process.exit(1);
}

const numbers = rawNumbers.map(Number);

if (numbers.length < 2 || numbers.some(number => !Number.isFinite(number))) {
    console.log("Error: Enter at least two valid numbers.");
    process.exit(1);
}

try {
    const result = operations[operation](numbers);
    console.log(formatResult(operation, numbers, Number(result.toFixed(2))));
} catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
}
