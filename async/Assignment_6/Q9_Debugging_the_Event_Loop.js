// Q9 – Debugging the Event Loop

// Predicted output order:
// 1. Script start
// 2. Script end
// 3. Promise callback
// 4. Timeout callback

console.log("Script start");

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("Script end");

// Explanation:
// Synchronous statements run first, in their written order.
// Promise.then() schedules a microtask. setTimeout() schedules a macrotask.
// After the current script finishes, JavaScript empties the microtask queue
// before it takes the next macrotask, so the Promise callback runs first.
