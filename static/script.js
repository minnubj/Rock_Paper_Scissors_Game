
const choices = document.querySelectorAll(".choice");

const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");

const resultStatus = document.getElementById("result-status");
const resultMessage = document.getElementById("result-message");

const playerEmoji = document.getElementById("player-emoji");
const computerEmoji = document.getElementById("computer-emoji");

const resetButton = document.getElementById("reset-btn");

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

let playerScore = 0;
let computerScore = 0;

async function playGame(playerChoice) {
    choices.forEach(button => button.disabled = true);

    try {
        const response = await fetch("/play", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                choice: playerChoice
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        playerEmoji.textContent = emojis[data.player];
        computerEmoji.textContent = emojis[data.computer];

        resultMessage.textContent = data.message;

        if (data.result === "win") {
            playerScore++;
            resultStatus.textContent = "🎉 YOU WIN!";
        } else if (data.result === "lose") {
            computerScore++;
            resultStatus.textContent = "💻 COMPUTER WINS!";
        } else {
            resultStatus.textContent = "🤝 IT'S A DRAW!";
        }

        playerScoreDisplay.textContent = playerScore;
        computerScoreDisplay.textContent = computerScore;

    } catch (error) {
        resultStatus.textContent = "ERROR";
        resultMessage.textContent = error.message;

    } finally {
        choices.forEach(button => button.disabled = false);
    }
}

choices.forEach(button => {
    button.addEventListener("click", () => {
        playGame(button.dataset.choice);
    });
});

resetButton.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;

    playerScoreDisplay.textContent = "0";
    computerScoreDisplay.textContent = "0";

    playerEmoji.textContent = "❔";
    computerEmoji.textContent = "❔";

    resultStatus.textContent = "READY TO PLAY?";
    resultMessage.textContent = "Make your first move!";
});
