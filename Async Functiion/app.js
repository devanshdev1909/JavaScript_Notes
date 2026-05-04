// In JavaScript, an async function is a specialized function that allows you to 
// write asynchronous, promise-based code as if it were synchronous. Introduced 
// in ES2017, it is essentially "syntactic sugar" built on top of Promises to make 
// code more readable and maintainable.


// Key Characteristics
// Automatic Promise Return: Any value returned from an async function is automatically 
//                          wrapped in a resolved Promise. If an error is thrown, it 
//                          returns a rejected Promise.

// The await Keyword: The await keyword can only be used inside async functions (or at the 
//                    top level of modules). It pauses function execution until the   
//                    Promise resolves, returning the actual value instead of the Promise 
//                    object.

// Non-Blocking: While await pauses the code inside the function, it does not block the 
//               main execution thread. The JavaScript engine can continue handling 
//               other tasks (like UI updates or events) while waiting.





// Example of an async function
async function greet() {
    throw new Error("Something went wrong!"); // This will cause the promise to be rejected
    return "Hello World";
}

greet()
    .then((result) =>{
        console.log("promise resolved "); 
        console.log( "result: " + result);
    }) // This will not execute because the promise is rejected due to the error thrown above

    .catch((error) => console.error("promise rejected with", error));
    // This will catch the error thrown in the async function and log it to the console

// make arrow function async

let hello = async () => {
    return "Hello World";
}// This is an async arrow function that returns a resolved Promise with the value "Hello World"