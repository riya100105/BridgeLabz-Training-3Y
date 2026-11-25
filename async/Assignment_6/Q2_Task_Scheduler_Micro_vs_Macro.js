// Q2 – Task Scheduler: Micro vs Macro Challenge

console.log("Start");

// setTimeout callbacks are macrotasks and run after the current script
// and the microtask queue have finished.
setTimeout(() => {
    console.log("setTimeout callback (macrotask)");
}, 0);

// Promise.then callbacks are microtasks. The event loop runs queued
// microtasks before moving on to the next macrotask.
Promise.resolve().then(() => {
    console.log("Promise callback (microtask)");
});

console.log("Synchronous log");
console.log("End");

// Expected order:
// Start
// Synchronous log
// End
// Promise callback (microtask)
// setTimeout callback (macrotask)
