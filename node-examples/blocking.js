
const fs = require('fs');

console.log("1. Start of Blocking Read");

// Synchronous (Blocking) read operation
try {
    const data = fs.readFileSync('example.txt', 'utf8');
    console.log("3. File Read COMPLETE (Blocking). Length:", data.length);
} catch (err) {
    console.error("Error:", err.message);
}

console.log("4. End of Blocking Script");

// Expected Order: 1, 3, 4

