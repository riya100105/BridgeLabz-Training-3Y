// Q10 – The Final Delivery: Async Pipeline Debugger

// Every stage takes a random 1–2 seconds and may succeed or fail.
function runDeliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            // A 20% chance of failure for each stage.
            if (Math.random() < 0.2) {
                reject(new Error(stepName + " failed"));
            } else {
                console.log(successMessage);
                resolve();
            }
        }, delay);
    });
}

async function runPipeline() {
    console.log("Start Pipeline");

    try {
        // await pauses this async function until the current step settles.
        // The next step starts only after the previous step succeeds.
        await runDeliveryStep("takeOrder", "Step 1: Order taken");
        await runDeliveryStep("prepare", "Step 2: Food prepared");
        await runDeliveryStep("pack", "Step 3: Package ready");
        await runDeliveryStep("dispatch", "Step 4: Out for delivery");
        await runDeliveryStep("deliver", "Delivery completed!");

        console.log("Pipeline finished successfully.");
    } catch (error) {
        // A rejected Promise throws at its await line and transfers control here.
        // Remaining steps are skipped after a failure.
        console.error("Pipeline failed!", error.message);
    }
}

// Calling an async function starts it. Its awaited work is handled
// asynchronously by the event loop, allowing other JavaScript work to run.
runPipeline();
