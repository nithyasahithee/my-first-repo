const fs = require('fs');

console.log("1. Start of Non-blocking Read");

// Asynchronous (Non-blocking) read operation
fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) {
        return console.error("Error:", err.message);
    }
    // This callback is executed by the Event Loop LATER
    console.log("3. File Read COMPLETE (Non-blocking). Length:", data.length);
});

console.log("2. End of Script (This runs immediately while reading!)");

// Expected Order: 1, 2, 3 (Proving the non-blocking nature)
