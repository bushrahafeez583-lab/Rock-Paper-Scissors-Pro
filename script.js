const choices = document.querySelectorAll(".choice");

const timer = document.getElementById("timer");
const result = document.getElementById("result");

const winnerIcon = document.getElementById("winnerIcon");

const userChoiceText = document.getElementById("userChoice");
const computerChoiceText = document.getElementById("computerChoice");

const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const drawScore = document.getElementById("drawScore");

const resetBtn = document.getElementById("resetBtn");

const cRock = document.getElementById("cRock");
const cPaper = document.getElementById("cPaper");
const cScissors = document.getElementById("cScissors");

let player = 0;
let computer = 0;
let draw = 0;

const allChoices = ["rock", "paper", "scissors"];

const emoji = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

choices.forEach(button => {

    button.addEventListener("click", () => {

        playGame(button.dataset.choice);

    });

});

function playGame(userChoice){

    choices.forEach(btn=>btn.disabled=true);

    clearComputerHighlight();

    document
    .querySelectorAll(".choice")
    .forEach(btn=>btn.classList.remove("active"));

    document
    .querySelector(`[data-choice="${userChoice}"]`)
    .classList.add("active");

    let count = 3;

    timer.innerHTML = count;

    const interval = setInterval(()=>{

        count--;

        if(count>0){

            timer.innerHTML=count;

        }else{

            clearInterval(interval);

            timer.innerHTML="Go!";

            setTimeout(()=>{

                finishGame(userChoice);

            },400);

        }

    },1000);

}

function finishGame(userChoice){

    const computerChoice =
        allChoices[Math.floor(Math.random()*3)];

    userChoiceText.innerHTML =
        emoji[userChoice] + " " + userChoice;

    computerChoiceText.innerHTML =
        emoji[computerChoice] + " " + computerChoice;

    if(computerChoice==="rock"){
        cRock.classList.add("computer-active");
    }

    if(computerChoice==="paper"){
        cPaper.classList.add("computer-active");
    }

    if(computerChoice==="scissors"){
        cScissors.classList.add("computer-active");
    }

    if(userChoice===computerChoice){

        draw++;

        drawScore.innerHTML=draw;

        result.innerHTML="🤝 Draw";

        result.className="draw";

        winnerIcon.innerHTML=emoji[userChoice];

    }

    else if(

        (userChoice==="rock" && computerChoice==="scissors") ||

        (userChoice==="paper" && computerChoice==="rock") ||

        (userChoice==="scissors" && computerChoice==="paper")

    ){

        player++;

        playerScore.innerHTML=player;

        result.innerHTML="🎉 You Win!";

        result.className="win";

        winnerIcon.innerHTML=emoji[userChoice];

    }

    else{

        computer++;

        computerScore.innerHTML=computer;

        result.innerHTML="💻 Computer Wins!";

        result.className="lose";

        winnerIcon.innerHTML=emoji[computerChoice];

    }

    timer.innerHTML="Start";

    choices.forEach(btn=>btn.disabled=false);

}

function clearComputerHighlight(){

    cRock.classList.remove("computer-active");
    cPaper.classList.remove("computer-active");
    cScissors.classList.remove("computer-active");

}

resetBtn.addEventListener("click",()=>{

    player=0;
    computer=0;
    draw=0;

    playerScore.innerHTML=0;
    computerScore.innerHTML=0;
    drawScore.innerHTML=0;

    timer.innerHTML="Start";

    result.innerHTML="Choose your move";
    result.className="";

    winnerIcon.innerHTML="❔";

    userChoiceText.innerHTML="-";
    computerChoiceText.innerHTML="-";

    clearComputerHighlight();

    document
    .querySelectorAll(".choice")
    .forEach(btn=>btn.classList.remove("active"));

});