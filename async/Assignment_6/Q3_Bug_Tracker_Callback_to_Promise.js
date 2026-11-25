// Q3 – Bug Tracker: Callback to Promise Migration

// Promise-based replacement for the original callback function.
function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const apiFailed = Math.random() < 0.3; // Random API failure

            if (apiFailed) {
                reject(new Error("Bug tracking API request failed."));
            } else {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            }
        }, 1000);
    });
}

getBugs()
    .then(bugs => {
        console.log("Bugs fetched successfully:");
        console.table(bugs.map((bug, index) => ({
            "Bug Number": index + 1,
            "Bug Description": bug
        })));
    })
    .catch(error => {
        console.error("Unable to fetch bugs:", error.message);
    });
