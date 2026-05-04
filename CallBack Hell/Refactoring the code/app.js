

h1 = document.querySelector('h1');

// function changecolor(color, delay, nextcolorchange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextcolorchange) nextcolorchange();
//         },delay);

// }

// changecolor('red', 1000, () => {
//     changecolor('blue', 1000, () => {
//         changecolor('green', 1000, () => {
//             changecolor('yellow', 1000, () => {
//                 changecolor('orange', 1000, () => {
//                     changecolor('purple', 1000, () => {
//                         changecolor('pink', 1000, () => {
//                             changecolor('cyan', 1000, () => {
//                                 changecolor('magenta', 1000, () => {
//                                     console.log('All colors changed!');
//                                 });
//                             });
//                         });
//                     });
//                 });
//             });
//         });
//     });
// });



function changecolor(color, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed to " + color);
        }, delay);
    });
}

changecolor('red', 1000)
    .then((result) => {
        console.log("color changed to red");
        return changecolor('blue', 1000);
    })
    .then((result) => {
        console.log("color changed to blue");
        return changecolor('green', 1000);
    })
    .then((result) => {
        console.log("color changed to green");
        return changecolor('yellow', 1000);
    })
    .then((result) => {
        console.log("color changed to yellow");
        return changecolor('orange', 1000);
    })
    .then((result) => {
        console.log("color changed to orange");
        return changecolor('purple', 1000);
    })
    .then((result) => {
        console.log("color changed to purple"); 
        return changecolor('pink', 1000);
    })
    .then((result) => {
        console.log("color changed to pink");
        return changecolor('cyan', 1000);
    })
    .then((result) => {
        console.log("color changed to cyan");
        return changecolor('magenta', 1000);
    })
    .then((result) => {
        console.log("color changed to magenta");
        console.log('All colors changed!');
    })
    ;
