
function rollDice() {
    let rand = Math.floor(Math.random() * 6) + 1;
    if (rand === 6) {
       while (rand === 6) {
        console.log(`you rolled a ${rand} and gets to roll again!`);
        rand = Math.floor(Math.random() * 6) + 1;
        } 
    }else {
        console.log(`you rolled a ${rand}`);
    }
}
rollDice();
