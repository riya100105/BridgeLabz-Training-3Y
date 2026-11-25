// Q8 – Order Processing Flow: Async Retry Mechanism

function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // The order succeeds 50% of the time.
            if (Math.random() < 0.5) {
                resolve("Order submitted successfully");
            } else {
                reject(new Error("Temporary order submission error"));
            }
        }, 500);
    });
}

async function processOrder() {
    const maximumAttempts = 3;

    for (let attempt = 1; attempt <= maximumAttempts; attempt++) {
        try {
            await submitOrder();
            console.log(`Attempt ${attempt}: Success`);
            return; // Stop retrying after the first success.
        } catch (error) {
            console.log(`Attempt ${attempt}: Failed`);

            if (attempt === maximumAttempts) {
                throw new Error("Order could not be processed");
            }
        }
    }
}

processOrder()
    .then(() => console.log("Order process finished."))
    .catch(error => console.error(error.message));
