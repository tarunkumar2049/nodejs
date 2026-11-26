import Sum from "./sum.js";
import fs from "node:fs/promises";

// console.log("object");
// const a = 10;
// const b = 20;
// console.log("add", Sum(a, b));
// console.log("sub", a - b);
// console.log("mul", a * b);
// console.log("div", a / b);
// console.log("mod", a % b);
// console.log(data);

async function read() {
  try {
    const data1 = await fs.readFile("Github.txt", "utf8");
    console.log(data1);
  } catch (error) {
    console.log("ERROR", error);
  }
}
// read();

async function readFiles() {
  try {
    console.log('1. Starting to read files...');
    const data2 = await fs.readFile('Github.txt', 'utf8');
    console.log('2. Files read successfully!');
    console.log(data2);
  } catch (error) {
    console.error('Error reading files:', error.message);
  }
}
readFiles()