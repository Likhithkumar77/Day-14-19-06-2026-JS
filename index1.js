// Implement clearTimeout() and clearInterval() 

//clearTimeout()
const timeoutId = setTimeout(() => {
  console.log("This message will never appear.")
}, 5000)
clearTimeout(timeoutId)
console.log("Timeout cleared.")


//
console.log("Program started")
const timeoutIdd = setTimeout(() => {
    console.log("This message will not be displayed.");
}, 5000)
setTimeout(() => {
    clearTimeout(timeoutIdd)
    console.log("Timeout cancelled successfully.");
}, 2000)
console.log("Waiting...")



//clearInterval() 
let count = 1
const intervalId = setInterval(() => {
    console.log(`Count: ${count}`)
    if (count === 5) {
        clearInterval(intervalId)
        console.log("Interval stopped.")
    }
    count++
}, 1000)