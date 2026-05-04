const max = prompt(`Enter the maximum number for the guessing game:`);
const num = Math.floor(Math.random() * max) + 1;
let guess = prompt(`Guess a number between 1 and ${max}!`);

while (true) {
    if (guess == "quit") {
        console.log(`looser! You quit the game.`);
        break;
    }
    if (guess == num) {
        alert(`Correct! You guessed the number.`);
        console.log(`User guessed the correct number: ${guess}`);
        break;
    }
    if (guess < num) {
        guess = prompt(`Too low! Guess again.`);
    }
    else {
        guess = prompt(`Too high! Guess again.`);
    }
}

 