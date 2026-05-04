let h1 = document.querySelector("h1");

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            let num = Math.floor(Math.random() * 5)+1;
            console.log(`Random number: ${num}`);
            if(num > 3){
                reject(`Failed to change color to ${color}`); 
                // Reject the promise if the random number is greater than 3(we create an error condition)
            }
            h1.style.color = color;
            console.log(`Color changed to ${color}`);
            resolve();
        }, delay);
    });
}

async function changeColors() {
    try{
        await changeColor("red", 1000);
    await changeColor("green", 1000);
    await changeColor("blue", 1000);
    await changeColor("orange", 1000);
    await changeColor("purple", 1000);
    await changeColor("pink", 1000);
    await changeColor("yellow", 1000);
    await changeColor("cyan", 1000);
    await changeColor("magenta", 1000);
    await changeColor("black", 1000);
    console.log("All colors changed!");
    }
    catch(error){
        console.log(`Error: ${error}`);
    }

    let a = 5;
    console.log(`Value of a: ${a}`); // This will execute even if there is an 
                                     //error in changing colors

}

changeColors();