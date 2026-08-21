const board = document.querySelector("#board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset-btn");

const winnerModal = document.getElementById("winner-modal");
const modalText = document.getElementById("modal-text");
const modalBtn = document.getElementById("modal-btn");
const modalContent = document.querySelector(".modal-content");

const rows = 6;
const cols = 7;

let currentPlayer = "red";
let gameOver = false;

function drawBoard() {
    board.innerHTML = "";
    for (let i = 1; i <= rows; i++) {
        for (let j = 1; j <= cols; j++) {
            let cell = document.createElement("div");
            cell.className = "cell";
            cell.dataset.row = i;
            cell.dataset.col = j;
            board.appendChild(cell);
        }
    }
}

function playGame(clickedCol) {
    if (gameOver) return;

    for (let r = rows; r >= 1; r--) {
        let targetCell = document.querySelector(`.cell[data-row="${r}"][data-col="${clickedCol}"]`);

        if (!targetCell.classList.contains("red") && !targetCell.classList.contains("yellow")) {
            targetCell.classList.add(currentPlayer);

            if (checkWin()) {
                statusText.textContent = `${currentPlayer === "red" ? "Red" : "Yellow"} Wins!`;
                statusText.className = `${currentPlayer}-turn`;
                modalText.textContent = `${currentPlayer === "red" ? "Red" : "Yellow"} Wins! 🎉`;
                modalContent.className = `modal-content ${currentPlayer}-win`;
                winnerModal.classList.remove("hidden");
                gameOver = true;
                break;
            } else if (checkDraw()) {
                statusText.textContent = "Game Draw!";
                statusText.className = "";
                modalText.textContent = "It's a Draw! 🤝";
                modalContent.className = "modal-content";
                winnerModal.classList.remove("hidden");
                gameOver = true;
                break;
            }

            if (currentPlayer === "red") {
                currentPlayer = "yellow";
                statusText.textContent = "Yellow's Turn";
                statusText.className = "yellow-turn";
            } else {
                currentPlayer = "red";
                statusText.textContent = "Red's Turn";
                statusText.className = "red-turn";
            }
            break;
        }
    }
}

drawBoard();
statusText.textContent = "Red's Turn";
statusText.className = "red-turn";

board.addEventListener("click", function(e) {
    if (e.target.classList.contains("cell")) {
        let clickedCol = e.target.dataset.col;
        playGame(clickedCol);
    }
});

function getColor(r, c) {
    let cell = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
    if (cell && cell.classList.contains("red")) return "red";
    if (cell && cell.classList.contains("yellow")) return "yellow";
    return null;
}

function checkWin() {
    for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols - 3; c++) {
            let color = getColor(r, c);
            if (color &&
                color === getColor(r, c + 1) &&
                color === getColor(r, c + 2) &&
                color === getColor(r, c + 3)
            ) return true;
        }
    }

    for (let r = 1; r <= rows - 3; r++) {
        for (let c = 1; c <= cols; c++) {
            let color = getColor(r, c);
            if (color &&
                color === getColor(r + 1, c) &&
                color === getColor(r + 2, c) &&
                color === getColor(r + 3, c)
            ) return true;
        }
    }

    for (let r = 1; r <= rows - 3; r++) {
        for (let c = 1; c <= cols - 3; c++) {
            let color = getColor(r, c);
            if (color &&
                color === getColor(r + 1, c + 1) &&
                color === getColor(r + 2, c + 2) &&
                color === getColor(r + 3, c + 3)
            ) return true;
        }
    }

    for (let r = 4; r <= rows; r++) {
        for (let c = 1; c <= cols - 3; c++) {
            let color = getColor(r, c);
            if (color &&
                color === getColor(r - 1, c + 1) &&
                color === getColor(r - 2, c + 2) &&
                color === getColor(r - 3, c + 3)
            ) return true;
        }
    }
    return false;
}

function checkDraw() {
    const allCells = document.querySelectorAll(".cell");
    for (let i = 0; i < allCells.length; i++) {
        let cell = allCells[i];
        if (!cell.classList.contains("red") && !cell.classList.contains("yellow")) {
            return false;
        }
    }
    return true;
}

function resetGame() {
    currentPlayer = "red";
    gameOver = false;
    statusText.textContent = "Red's Turn";
    statusText.className = "red-turn";
    drawBoard();
}

resetBtn.addEventListener("click", resetGame);

modalBtn.addEventListener("click", function() {
    winnerModal.classList.add("hidden");
    modalContent.className = "modal-content";
    resetGame();
});