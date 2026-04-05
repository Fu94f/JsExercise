// EXERCISE 1: Guess the random number
//Create a function guessNumberGame that generates a random number between 1 and 10.
//The function should repeatedly prompt the user to guess the number until the correct number is guessed.
//Use a while loop to keep asking the user for input until they guess correctly.
//Provide feedback if the guess is too high or too low.

/*
function guessNumberGame(){
    const number = Math.floor(Math.random()*10 +1);
    let guess= null; 

    while( guess!==number){
        guess = parseFloat(prompt("Guess a number between 1 and 10!"));

        if(number<guess){
            console.log("Too high! Try again");
        }else if (number>guess){
            console.log("To low! Try again!");
        }else {
            console.log("Congrats!You won!");
        }
    };
}

guessNumberGame();*/