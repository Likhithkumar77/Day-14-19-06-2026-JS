console.log("Synchronous Example");

function synchronousTask() {
    console.log("Task 1");
    console.log("Task 2");
    console.log("Task 3");
}

synchronousTask();
console.log("\n Asynchronous Example");

function asynchronousTask() {
    console.log("Task 1");
    setTimeout(() => {
        console.log("Task 2 (Delayed by 2 seconds)");
    }, 2000);
    console.log("Task 3");
}
asynchronousTask();