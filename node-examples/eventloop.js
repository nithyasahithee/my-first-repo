// Import the Node.js File System module
const fs = require("fs");

console.log("A. Synchronous Code Start");

// 1. Timers Phase
setTimeout(() => {
  console.log("D. setTimeout Callback (Timer)");
}, 0);

// 2. I/O Phase (Poll Phase)
fs.readFile("example.txt", "utf8", (err, data) => {
  console.log("E. I/O Callback (Poll Phase)");
});

// 3. Microtasks Queue (Highest Priority)
process.nextTick(() => {
  console.log("B. process.nextTick Callback (Microtask - Highest Priority)");
});

Promise.resolve().then(() => {
  console.log("C. Promise.then Callback (Microtask - High Priority)");
});

console.log("F. Synchronous Code End");

// Expected Order: 
// A → F → B → C → D → E
