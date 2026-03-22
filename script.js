let playerScore = 0;
let computerScore = 0;

// Icon mapping for display
const choiceIcons = {
    rock: '<i class="fas fa-hand-rock"></i>',
    paper: '<i class="fas fa-hand-paper"></i>',
    scissors: '<i class="fas fa-hand-peace"></i>'
};

function playGame(playerChoice) {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    let computerChoice = choices[randomIndex];
    
    // Update display with icons
    document.getElementById("playerChoice").innerHTML = `<i class="fas fa-user"></i> Your choice: ${choiceIcons[playerChoice]} ${playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1)}`;
    document.getElementById("computerChoice").innerHTML = `<i class="fas fa-laptop"></i>Computer chose: ${choiceIcons[computerChoice]} ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)}`;
    
    let result = "";
    let resultClass = "";
    let winAnimation = false;
    
    if (playerChoice === computerChoice) {
        result = "It's a Draw!";
        resultClass = "draw";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You Win!🎉🎉🎉";
        resultClass = "win";
        playerScore++;
        winAnimation = true;
    } else {
        result = "Computer Wins! 💻";
        resultClass = "lose";
        computerScore++;
    }
    
    const resultElement = document.getElementById("result");
    resultElement.innerHTML = result;
    
    // Apply color based on result
    resultElement.style.color = resultClass === "win" ? "#4caf50" : resultClass === "lose" ? "#f44336" : "#ff9800";
    
    // Update scores
    document.getElementById("playerScore").innerText = playerScore;
    document.getElementById("computerScore").innerText = computerScore;
    
    // Add win animation to score
    if (winAnimation) {
        const playerScoreSpan = document.getElementById("playerScore");
        playerScoreSpan.style.transform = "scale(1.2)";
        setTimeout(() => {
            playerScoreSpan.style.transform = "scale(1)";
        }, 200);
    } else if (resultClass === "lose") {
        const computerScoreSpan = document.getElementById("computerScore");
        computerScoreSpan.style.transform = "scale(1.2)";
        setTimeout(() => {
            computerScoreSpan.style.transform = "scale(1)";
        }, 200);
    }
    
    // Add pulse animation to result
    resultElement.classList.add("win-animation");
    setTimeout(() => {
        resultElement.classList.remove("win-animation");
    }, 500);
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    
    document.getElementById("playerScore").innerText = "0";
    document.getElementById("computerScore").innerText = "0";
    document.getElementById("playerChoice").innerHTML = `<i class="fas fa-user"></i> Your choice: —`;
    document.getElementById("computerChoice").innerHTML = `<i class="fas fa-robot"></i> Computer chose: —`;
    document.getElementById("result").innerHTML = " Make your move";
    document.getElementById("result").style.color = "#3f352e";
    
    // Reset animation
    const gameContainer = document.querySelector(".game-container");
    gameContainer.style.transform = "scale(0.98)";
    setTimeout(() => {
        gameContainer.style.transform = "scale(1)";
    }, 200);
}

// Dark mode detection (if your site has it)
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}
