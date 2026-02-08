

let playerScore = document.querySelector("#player-score");
let computerScore = document.querySelector("#computer-score");
let msg = document.querySelector("#msg");
let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");

let choices = document.querySelectorAll(".choice");

let uCount = 0;
let cCount = 0;

choices.forEach(choice => {
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        console.log(choice);
        console.log("Choice Was Clicked!", userChoice);
        let compChoice = computerMove();
        checkWin(userChoice, compChoice);
    });
});

const computerMove = () => {
    let options = ["rock", "paper", "scissors"];
    let index = Math.floor(Math.random()*3);

    return options[index];
    
}

const checkWin =(userChoice, compChoice) =>{
    
        if(userChoice === compChoice){
            msg.style.background = "#8a6a9b";
            msg.innerText = "It's a Tie!"
        }

        else if(userChoice === "rock" && compChoice === "scissors" ||
                userChoice === "scissors" && compChoice === "paper" ||
                userChoice === "paper" && compChoice === "rock"){
                    uCount++;
                    playerScore.innerText = uCount;
                    msg.style.background = "green";
                    msg.innerText = "you Win!"
        }
        
        else{
            cCount++;
            computerScore.innerText = cCount;
             msg.style.background = "red";
             msg.innerText = "you Lost!"
        }

        
    }





