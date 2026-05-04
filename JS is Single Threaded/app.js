// JavaScript being single-threaded means it has only one call stack and can execute exactly
// one command at a time in a single sequence. This design ensures that your code runs in a
// predictable, linear order without the complexities of managing multiple threads 
// (like race conditions or deadlocks). However, JavaScript can still handle asynchronous 
// operations (like fetching data from an API or reading files) using mechanisms like 
// callbacks, promises, and async/await, allowing it to perform non-blocking operations 
// while maintaining its single-threaded nature.


// Example of asynchronous operation in JavaScript

setTimeout(() => {
    console.log("This will be logged after 2 seconds");
}, 2000);

console.log("This will be logged immediately");

// In this example, the setTimeout function is asynchronous. It schedules the callback to be 
// executed after 2 seconds, allowing the console.log("This will be logged immediately") 
// to execute right away without waiting for the timeout to complete. This demonstrates how 
// JavaScript can handle asynchronous operations while still being single-threaded. 

