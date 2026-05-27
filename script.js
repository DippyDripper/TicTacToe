document.addEventListener("DOMContentLoaded", () => {
  const board = ["", "", "", "", "", "", "", "", ""];
  const cells = document.querySelectorAll(".cell");
  const statusDisplay = document.getElementById("status");
  const resetButton = document.getElementById("reset");

  let gameActive = true;
  let currentPlayer = "X";

  const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function initializeGame() {
    board.fill("");
    cells.forEach((cell) => {
      cell.textContent = "";
      cell.style.backgroundColor = "white";
    });
    gameActive = true;
    currentPlayer = "X";
    statusDisplay.textContent = "Your turn (X)";
  }

  function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute("data-index"));
    if (board[clickedCellIndex] !== "" || !gameActive) {
      return;
    }

    makeMove(clickedCell, clickedCellIndex, "X");

    if (checkWin("X")) {
      endGame(false);
      return;
    } else if (isBoardFull()) {
      endGame(true);
      return;
    }

    setTimeout(() => {
      if (gameActive) {
        const bestMove = findBestMove();
        const aiCell = document.querySelector(`[data-index="${bestMove}"]`);
        makeMove(aiCell, bestMove, "O");

        if (checkWin("O")) {
          endGame(false);
        } else if (isBoardFull()) {
          endGame(true);
        }
      }
    }, 500);
  }

  function makeMove(cell, index, player) {
    board[index] = player;
    cell.textContent = player;
    cell.style.color = player === "X" ? "#2196F3" : "#F44336";

    if (player === "X") {
      statusDisplay.textContent = "AI's turn (O)";
    } else {
      statusDisplay.textContent = "Your turn (X)";
    }
  }

  function checkWin(player) {
    return winningConditions.some((condition) => {
      return condition.every((index) => {
        return board[index] === player;
      });
    });
  }

  function isBoardFull() {
    return board.every((cell) => cell !== "");
  }

  function endGame(draw) {
    gameActive = false;
    if (draw) {
      statusDisplay.textContent = "Game ended in a draw!";
    } else {
      const winner = currentPlayer === "X" ? "You win!" : "AI wins!";
      statusDisplay.textContent = winner;

      const winningCondition = winningConditions.find((condition) => {
        return condition.every((index) => {
          return board[index] === currentPlayer;
        });
      });

      if (winningCondition) {
        winningCondition.forEach((index) => {
          cells[index].style.backgroundColor = "#a5d6a7";
        });
      }
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }

  function findBestMove() {
    let bestScore = -Infinity;
    let bestMove;

    for (let i = 0; i < 9; i++) {
      if (board[i] === "") {
        board[i] = "O";
        let score = minimax(board, 0, false);
        board[i] = "";

        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }

    return bestMove;
  }

  function minimax(board, depth, isMaximizing) {
    if (checkWin("O")) return 10 - depth;
    if (checkWin("X")) return depth - 10;
    if (isBoardFull()) return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
          board[i] = "O";
          let score = minimax(board, depth + 1, false);
          board[i] = "";
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
          board[i] = "X";
          let score = minimax(board, depth + 1, true);
          board[i] = "";
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  }

  cells.forEach((cell) => {
    cell.addEventListener("click", handleCellClick);
  });

  resetButton.addEventListener("click", initializeGame);

  initializeGame();
});
