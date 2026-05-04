// In JavaScript, the await keyword is used to pause the execution of an asynchronous 
// function until a Promise is settled (either fulfilled or rejected). It makes asynchronous 
// code read and behave more like synchronous code, improving readability and maintainability.


//Key Rules and Usage:-

// Inside async Functions: You can only use await inside functions declared with the async 
//                         keyword or at the top level of a JavaScript Module.

// Unwraps Promises: When you await a promise, the execution of the function pauses, 
//                   but the main thread is not blocked. The browser can still handle    
//                   user interactions or other scripts.

// Returns the Value: Once the promise resolves, await returns the fulfilled value. 
//                    If the promise is rejected, it throws the rejected value as an 
//                    exception. 




function getNumber() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const randomNum = Math.floor(Math.random() * 10);
            console.log("Generated number:", randomNum);
            resolve();// This will resolve the promise after 
                     //logging the generated random number to the console
        }, 1000);
    });
}

async function main() {
    console.log("Before awaiting getNumber");
    await getNumber(); 
    await getNumber();
    await getNumber();
    console.log("After awaiting getNumber three times");
    // The above code will generate a random number three times, each after a delay of 
    // 1 second, and log it to the console. The main function will wait for each getNumber 
    // call to complete before proceeding to the next one, demonstrating the use of the 
    // await keyword to handle asynchronous operations in a sequential manner.
}

main();
