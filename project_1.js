let uscore = document.querySelector("#user-score");
let cscore = document.querySelector("#comp-score");
let msg = document.querySelector("#msg");

let userScore = 0;
let compScore = 0;

let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissor = document.querySelector("#scissor");

function compInput(){
    const options = ["rock","paper","scissor"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

function startGame(userInput){
    const comp = compInput();
    if(userInput===comp){
        console.log(`Its a Tie! Both chose ${userInput}`);
        msg.innerText = "Tie";
        msg.style.backgroundColor = "#081b31";
    }
    else if(
        userInput === "rock" && comp === "scissor" ||
        userInput === "paper" && comp === "rock" ||
        userInput === "scissor" && comp === "paper"
    ){
        userScore++;
        console.log(`You Won!`);
        console.log(`Your choice ${userInput}| comp choice ${comp}`)
        console.log(`your score ${userScore} comp score ${compScore}`);
        uscore.innerText = userScore;
        msg.innerText = "You Won";
        msg.style.backgroundColor = "Green";
    }
    else{
        compScore++;
        console.log(`Comp Won!`);
        console.log(`Your choice ${userInput}| comp choice ${comp}`)
        console.log(`your score ${userScore} comp score ${compScore}`);
        cscore.innerText = compScore;
        msg.innerText = "Comp Won";
        msg.style.backgroundColor = "Red";
    }
};

rock.onclick = () => startGame("rock");
paper.onclick = () => startGame("paper");
scissor.onclick = () => startGame("scissor");