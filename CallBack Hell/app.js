// Callback Hell, also known as the Pyramid of Doom, is a common anti-pattern 
// in JavaScript where multiple nested callbacks are used to handle sequential 
// asynchronous operations. This results in code that expands horizontally 
// rather than vertically, making it extremely difficult to read, maintain, 
// and debug.

// Example of Callback Hell

h1 = document.querySelector('h1');

function changecolor(color, delay, nextcolorchange) {
    setTimeout(() => {
        h1.style.color = color;
        if (nextcolorchange) nextcolorchange();
        },delay);

}

changecolor('red', 1000, () => {
    changecolor('blue', 1000, () => {
        changecolor('green', 1000, () => {
            changecolor('yellow', 1000, () => {
                changecolor('orange', 1000, () => {
                    changecolor('purple', 1000, () => {
                        changecolor('pink', 1000, () => {
                            changecolor('cyan', 1000, () => {
                                changecolor('magenta', 1000, () => {
                                    console.log('All colors changed!');
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});

// In this example, we have a function `changecolor` that changes the color of an `<h1>` 
// element after a specified delay. We then call this function multiple times in a nested 
// manner to change the color sequentially. This results in deeply nested callbacks,
// making the code difficult to read and maintain.



