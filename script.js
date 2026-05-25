let gameNum=25;

let userNum = prompt("Guess the game number:");
console.log(userNum);
while(userNum != gameNum){
 userNum=prompt("You entered wrong numb .Guess again:");
}
console.log("congratulations , you did guess the correct Num");