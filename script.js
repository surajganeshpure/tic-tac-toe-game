const resetScoreBtn = document.getElementById("resetScoreBtn");
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

const celebration = document.getElementById("celebration");
const fireworks = document.getElementById("fireworks");

let currentPlayer = "X";
let gameActive = true;

let gameState = ["", "", "", "", "", "", "", "", ""];

let playerXScore = 0;
let playerOScore = 0;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Cell Click Event
cells.forEach((cell, index) => {

    cell.addEventListener("click", () => {

        if (gameState[index] !== "" || !gameActive) {
            return;
        }

        gameState[index] = currentPlayer;
        cell.textContent = currentPlayer;

        checkWinner();
    });

});

// Winner Checking
function checkWinner() {

    let roundWon = false;

    for (let condition of winningConditions) {

        const [a, b, c] = condition;

        if (
            gameState[a] === "" ||
            gameState[b] === "" ||
            gameState[c] === ""
        ) {
            continue;
        }

        if (
            gameState[a] === gameState[b] &&
            gameState[b] === gameState[c]
        ) {

            roundWon = true;

            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            break;
        }
    }

    if (roundWon) {

        statusText.textContent =
            `Player ${currentPlayer} Wins!`;

        gameActive = false;

        if (currentPlayer === "X") {
            playerXScore++;
            scoreX.textContent = playerXScore;
        } else {
            playerOScore++;
            scoreO.textContent = playerOScore;
        }

        startFireworks();
        playCelebrationSound();

        // First Blur, Then Popup
        celebration.style.display = "flex";
        celebration.innerHTML = "";

        setTimeout(() => {

            celebration.innerHTML = `
                <div class="celebration-text">
                    🎉 CONGRATULATIONS! 🎉
                    <br>
                    🏆 PLAYER ${currentPlayer} WINS! 🏆
                    <br>
                    🎊🎈🎉
                </div>
            `;

        }, 500);

        // Hide Everything After 4 Seconds
        setTimeout(() => {

            celebration.innerHTML = "";
            celebration.style.display = "none";

        }, 4000);

        return;
    }

    if (!gameState.includes("")) {

        statusText.textContent = "Game Draw!";
        gameActive = false;

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        `Player ${currentPlayer}'s Turn`;

}

// Restart Game
restartBtn.addEventListener("click", restartGame);

function restartGame() {

    currentPlayer = "X";
    gameActive = true;

    gameState = ["", "", "", "", "", "", "", "", ""];

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("winner");

    });

    celebration.innerHTML = "";
    celebration.style.display = "none";

}

// Birthday Fireworks
function startFireworks() {

    const colors = [
        "#ff0000",
        "#ffff00",
        "#00ff00",
        "#00ffff",
        "#ff00ff",
        "#ff9900",
        "#ffffff"
    ];

    for (let burst = 0; burst < 12; burst++) {

        setTimeout(() => {

            const centerX = Math.random() * 80 + 10;
            const centerY = Math.random() * 60 + 10;

            const color = colors[
                Math.floor(Math.random() * colors.length)
            ];

            for (let i = 0; i < 50; i++) {

                const particle = document.createElement("div");

                particle.classList.add("firework");

                particle.style.left = centerX + "%";
                particle.style.top = centerY + "%";

                particle.style.backgroundColor = color;

                particle.style.boxShadow =
                    `0 0 10px ${color}`;

                const angle = (Math.PI * 2 * i) / 50;

                const distance = Math.random() * 130 + 50;

                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;

                particle.style.setProperty("--x", x + "px");
                particle.style.setProperty("--y", y + "px");

                fireworks.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                }, 1500);

            }

        }, burst * 350);

    }

}

// Celebration Sound
// Celebration Sound
function playCelebrationSound() {

    const clapSound = new Audio("sounds/applause.mp3");

    clapSound.volume = 1.0;

    clapSound.play().catch(error => {
        console.error("Audio playback failed:", error);
    });

    // Stop Sound After 4 Seconds
    setTimeout(() => {
        clapSound.pause();
        clapSound.currentTime = 0;
    }, 4000);

}



// Reset Score
resetScoreBtn.addEventListener("click", () => {

    playerXScore = 0;
    playerOScore = 0;

    scoreX.textContent = 0;
    scoreO.textContent = 0;

    restartGame();

});