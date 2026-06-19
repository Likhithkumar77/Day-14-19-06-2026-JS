// Create examples using setTimeout() and setInterval().

//setTimeout()
//Display a message after 3 seconds
setTimeout(() => {
    console.log("Hello after 3 seconds")
}, 3000)

//using function delay 
function greet(name) {
    console.log(`Helo, ${name}`)
}
setTimeout(() => {
    greet("Levis")
}, 1000)


//
const timeoutId = setTimeout(() => {
    console.log("Time will not run")
}, 3000)
clearTimeout(timeoutId)
console.log("Timeout cancelled.")



//setInterval()
setInterval(() => {
  console.log("Running every second...");
}, 1000)


//
let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log(`Count: ${count}`)

  if (count === 5) {
    clearInterval(intervalId)
    console.log("Interval stopped.")
  }
}, 1000)