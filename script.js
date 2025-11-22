const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],   // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8],   // Columns
    [0, 4, 8], [2, 4, 6]               // Diagonals
];

statusText.textContent = `${currentPlayer}'s Turn`;

cells.forEach(cell => cell.addEventListener("click", cellClicked));
restartBtn.addEventListener("click", restartGame);

function cellClicked() {
    const index = this.getAttribute("data-index");

    if (options[index] !== "" || !running) return;

    updateCell(this, index);
    checkWinner();
}

function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer() {
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s Turn`;
}

function checkWinner() {
    let roundWon = false;

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (options[a] === "" || options[b] === "" || options[c] === "") continue;
        if (options[a] === options[b] && options[b] === options[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `${currentPlayer} Wins! 🎉`;
        running = false;
    } else if (!options.includes("")) {
        statusText.textContent = "Draw! 😐";
    } else {
        changePlayer();
    }
}

function restartGame() {
    options.fill("");
    currentPlayer = "X";
    running = true;
    statusText.textContent = `${currentPlayer}'s Turn`;
    cells.forEach(cell => cell.textContent = "");
}