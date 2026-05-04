function hello() {
    console.log("Hello World");
    console.log("This is a after the hello function execution in hello function");
}

function demo() {
    console.log("This is a before the hello function call in demo function");
    hello();
    console.log("this is after the hello function call in demo function");
}

console.log("This is a before the demo function call in global scope");
demo();
console.log("This is a after the demo function call in global scope");