let favorite_movie = "kantara";
let guess = prompt(`Guess my favorite movie!`);

while (guess !== favorite_movie) {
    if (guess === "quit") {
        break;
    }
    guess = prompt(`Wrong! Guess again.`);
}
if (guess === favorite_movie) {
    alert(`Correct! You guessed my favorite movie.`);
    console.log(`User guessed the correct movie: ${guess}`);
}else if (guess === "quit") {
    alert(`You quit the game. Better luck next time!`);
    console.log(`looser! You quit the game.`);
}
