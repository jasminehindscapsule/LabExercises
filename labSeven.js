// This function returns the sum of two numbers
function sum(a, b) {}

// Test 1
if (sum(2, 4) != 6) {
  throw new Error("Test failed");
}

// Test 2
if (sum(1, -1) != 0) {
  throw new Error("Test failed");
}

// Test 3
if (sum(5.6, 3) != 8.6) {
  throw new Error("Test failed");
}

// Run the code

function sum(a, b) {
  return a + b;
}

console.log("Tests passed.");

// This function returns the difference of two numbers
function deduct(a, b) {}

// Test 1
if (deduct(3, 4) != -1) {
  throw new Error("Test failed");
}

// Test 2
if (deduct(7.8, -1) != 8.8) {
  throw new Error("Test failed");
}

// Test 3
if (deduct(0, -13) != 13) {
  throw new Error("Test failed");
}

function deduct(a, b) {
  return a - b;
}

console.log("Tests passed.");

// This function returns the product of two numbers
function multiply(a, b) {}

// Test 1
if (multiply(9, 13) != 117) {
  throw new Error("Test failed");
}

// Test 2
if (multiply(34.5, -5) != -172.5) {
  throw new Error("Test failed");
}

// Test 3
if (multiply(57, 0) != 0) {
  throw new Error("Test failed");
}

function multiply(a, b) {
  return a * b;
}

console.log("Tests passed.");

// This function returns the quotient of two numbers
function divide(a, b) {}

// Test 1
if (divide(4, 2) != 2) {
  throw new Error("Test failed");
}

// Test 2
if (divide(65, -5) != -13) {
  throw new Error("Test failed");
}

// Test 3
if (divide(3, 1.5) != 2) {
  throw new Error("Test failed");
}

function divide(a, b) {
  return a / b;
}

console.log("Tests passed.");
