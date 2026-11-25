// Q5 – Frontend Rush: Avoiding Callback Hell

// -------------------- Version 1: Nested callbacks --------------------
// Each stage waits one second, then calls the next stage.
function design(callback) {
    setTimeout(() => {
        console.log("Design completed");
        callback();
    }, 1000);
}

function build(callback) {
    setTimeout(() => {
        console.log("Build completed");
        callback();
    }, 1000);
}

function test(callback) {
    setTimeout(() => {
        console.log("Tests passed");
        callback();
    }, 1000);
}

function deploy(callback) {
    setTimeout(() => {
        console.log("Deployment completed");
        callback();
    }, 1000);
}

function celebrate(callback) {
    setTimeout(() => {
        console.log("Celebration time!");
        callback();
    }, 1000);
}

console.log("Callback version started");
design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate(() => {
                    console.log("Callback pipeline finished.");
                });
            });
        });
    });
});

// -------------------- Version 2: async/await --------------------
// Small Promise-based delay used by each stage.
function waitOneSecond(message) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(message);
            resolve();
        }, 1000);
    });
}

async function runCleanPipeline() {
    console.log("Async/await version started");

    // await pauses this async function until each Promise resolves.
    // The rest of the program can continue running; JavaScript is not blocked.
    await waitOneSecond("Design completed");
    await waitOneSecond("Build completed");
    await waitOneSecond("Tests passed");
    await waitOneSecond("Deployment completed");
    await waitOneSecond("Celebration time!");

    console.log("Async/await pipeline finished.");
}

runCleanPipeline();

// async/await improves readability because sequential asynchronous steps
// look like ordinary top-to-bottom code instead of deeply nested callbacks.
