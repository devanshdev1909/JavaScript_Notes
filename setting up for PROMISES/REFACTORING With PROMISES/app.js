// A Promise in JavaScript is an object representing the eventual completion (or failure) 
// of an asynchronous operation and its resulting value. It acts as a placeholder for a 
// result that is not yet known, allowing you to write cleaner, non-blocking code compared 
// to traditional callback functions. 

// 1. The Three States of a Promise :-

// A Promise is always in one of these three mutually exclusive states:

// #Pending: The initial state; the operation has started but is not yet finished.

// #Fulfilled: The operation completed successfully, and the promise now has a resulting value.

// #Rejected: The operation failed, and the promise has a reason (error) for the failure.

// Once a promise is either fulfilled or rejected, it is considered settled and its state cannot change again. 

function savetoDb(data) {
    return new Promise((resolve, reject)=> {
        let internetspeed = Math.floor(Math.random() * 100 + 1);
        if (internetspeed > 50) {
            resolve("Success: Data saved to database, due to good internet speed");
        } else {
            reject("Failure: Failed to save data to database,due to slow internet speed");
        }
    });

}
savetoDb("Devansh")
    .then((result) => {
        console.log("Data1 saved to database.Promise resolved successfully.");
        console.log(result);    
        return savetoDb("Devansh Dev")    
    })        
    .then((result) => {
        console.log("Data2 saved to database.Promise resolved successfully.");
        console.log(result);
        return savetoDb("Devansh Dev sahu")
    })
    .then((result) => {
        console.log("Data3 saved to database.Promise resolved successfully.");
        console.log(result);
    })
    .catch((error) => {
        console.log("Data failed to save to database. Promise rejected.");
        console.log(error);
        }
    );

    
    


// In this refactored code, the savetoDb function now returns a Promise. 
// The .then() method is used to handle the successful resolution of each promise, 
// while the .catch() method is used to handle any rejections that may occur during 
// the process. This approach leads to cleaner and more readable code compared to 
// nested callbacks. 

// In this example, the savetoDb function simulates saving data to a database 
// and returns a Promise.