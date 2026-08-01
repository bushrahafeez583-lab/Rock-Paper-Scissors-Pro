


const choices = document.querySelectorAll(".choice")

const timer = document.getElementById("timer");
const result = document.getElementById("result");
const winnerIcon = document.getElementById("winnerIcon")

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


let gameStarted = false;
let selectedChoice = null;

choices.forEach(btn=>{
    btn.disabled = true;
});

const allChoices = [
    "rock",
    "paper",
    "scissors"
];


const emoji = {

    rock:"✊",

    paper:"✋",

    scissors:"✌️"

};


function speak(text){

    window.speechSynthesis.cancel();

    const speech =
    new SpeechSynthesisUtterance(text);

    speech.lang="en-US";

    speech.rate=0.9;

    speech.pitch=1;

    window.speechSynthesis.speak(speech);

}


choices.forEach(button=>{

    button.addEventListener("click",()=>{

        if(!gameStarted) return;

        selectedChoice =
        button.dataset.choice;

        playGame(selectedChoice);

    });

});


timer.style.cursor="pointer";


timer.addEventListener("click",()=>{

    if(gameStarted) return;

    gameStarted = true;

    selectedChoice = null;

    result.innerHTML = "Your Turn";
    winnerIcon.innerHTML = "⏳";

        choices.forEach(btn=>{
        btn.disabled = false;
        btn.classList.remove("active");
    });

    
    cRock.disabled = true;
    cPaper.disabled = true;
    cScissors.disabled = true;

    clearComputerHighlight();

    let count = 3;

    timer.innerHTML = count;

    const userTimer = setInterval(()=>{

    
        choices.forEach(btn=>
            btn.classList.remove("active")
        );

        if(count===3){

            speak("Rock");

            document
            .querySelector('[data-choice="rock"]')
            .classList.add("active");

        }

        if(count===2){

            speak("Paper");

            document
            .querySelector('[data-choice="paper"]')
            .classList.add("active");

        }

        if(count===1){

            speak("Scissors");

            document
            .querySelector('[data-choice="scissors"]')
            .classList.add("active");

        }

        timer.innerHTML = count;

        count--;

        if(count<0){

            clearInterval(userTimer);

        
            choices.forEach(btn=>
                btn.classList.remove("active")
            );

        
            choices.forEach(btn=>
                btn.disabled = true
            );

            
            if(selectedChoice==null){

                timer.innerHTML="Time Up";

                result.innerHTML=
                "⏰ You did not choose!";

                winnerIcon.innerHTML="⌛";

                gameStarted=false;

                return;

            }

        
            computerTurn();

        }

    },1000);

});



function computerTurn(){

    result.innerHTML = "Computer Turn";

    let count = 3;

    timer.innerHTML = count;

    const computerTimer = setInterval(()=>{

        clearComputerHighlight();

        if(count===3){

            speak("Rock");

            cRock.classList.add("computer-active");

        }

        if(count===2){

            speak("Paper");

            cPaper.classList.add("computer-active");

        }

        if(count===1){

            speak("Scissors");

            cScissors.classList.add("computer-active");

        }

        timer.innerHTML = count;

        count--;

        if(count<0){

            clearInterval(computerTimer);

            clearComputerHighlight();

            const computerChoice =
            allChoices[Math.floor(Math.random()*3)];

            finishGame(selectedChoice,computerChoice);

        }

    },1000);

}

function playGame(userChoice){

    userChoiceText.innerHTML =
    emoji[userChoice] + " " + userChoice;

    document
    .querySelectorAll(".choice")
    .forEach(btn=>btn.classList.remove("active"));

    document
    .querySelector(`[data-choice="${userChoice}"]`)
    .classList.add("active");

}


function finishGame(userChoice, computerChoice){

    userChoiceText.innerHTML =
        emoji[userChoice] + " " + userChoice;

    computerChoiceText.innerHTML =
        emoji[computerChoice] + " " + computerChoice;

    clearComputerHighlight();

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

        drawScore.innerHTML = draw;

        result.innerHTML = "🤝 Draw";

        result.className = "draw";

        winnerIcon.innerHTML = emoji[userChoice];

    }

    else if(

        (userChoice==="rock" && computerChoice==="scissors") ||

        (userChoice==="paper" && computerChoice==="rock") ||

        (userChoice==="scissors" && computerChoice==="paper")

    ){

        player++;

        playerScore.innerHTML = player;

        result.innerHTML = "🎉 You Win!";

        result.className = "win";

        winnerIcon.innerHTML = emoji[userChoice];

    }

    else{

        computer++;

        computerScore.innerHTML = computer;

        result.innerHTML = "💻 Computer Wins!";

        result.className = "lose";

        winnerIcon.innerHTML = emoji[computerChoice];

    }

    timer.innerHTML = " Start";

    gameStarted = false;

    choices.forEach(btn=>{
        btn.disabled = true;
    });

}


function clearComputerHighlight(){

    cRock.classList.remove("computer-active");

    cPaper.classList.remove("computer-active");

    cScissors.classList.remove("computer-active");

}


resetBtn.addEventListener("click",()=>{

    player = 0;
    computer = 0;
    draw = 0;

    playerScore.innerHTML = 0;
    computerScore.innerHTML = 0;
    drawScore.innerHTML = 0;

    gameStarted = false;

    selectedChoice = null;

    timer.innerHTML = " Start";

    result.innerHTML = "Choose your move";

    result.className = "";

    winnerIcon.innerHTML = "❔";

    userChoiceText.innerHTML = "-";

    computerChoiceText.innerHTML = "-";

    choices.forEach(btn=>{

        btn.disabled = true;

        btn.classList.remove("active");

    });

    clearComputerHighlight();

});