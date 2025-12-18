// Game state variables
        let currentPlayer = 'X';
        let gameBoard = ['', '', '', '', '', '', '', '', ''];
        let gameActive = true;
        let scores = {
            X: 0,
            O: 0,
            draws: 0
        };

        // Winning combinations
        const winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
            [0, 4, 8], [2, 4, 6]             // diagonals
        ];

        // DOM elements
        const gameStatus = document.getElementById('game-status');
        const xScoreElement = document.getElementById('x-score');
        const oScoreElement = document.getElementById('o-score');
        const drawScoreElement = document.getElementById('draw-score');
        const gameBoardElement = document.getElementById('game-board');
        const resetButton = document.getElementById('reset-btn');
        const newGameButton = document.getElementById('new-game-btn');

        // Initialize the game board
        function initializeBoard() {
            gameBoardElement.innerHTML = '';
            
            for (let i = 0; i < 9; i++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.setAttribute('data-index', i);
                cell.addEventListener('click', () => handleCellClick(i));
                gameBoardElement.appendChild(cell);
            }
            
            updateGameStatus();
        }

        // Handle cell click
        function handleCellClick(index) {
            // Check if cell is empty and game is active
            if (gameBoard[index] !== '' || !gameActive) {
                return;
            }
            
            // Update game board
            gameBoard[index] = currentPlayer;
            const cell = document.querySelector(`.cell[data-index="${index}"]`);
            cell.textContent = currentPlayer;
            cell.classList.add(currentPlayer.toLowerCase());
            
            // Check for win or draw
            if (checkWin()) {
                endGame(false);
                return;
            }
            
            if (checkDraw()) {
                endGame(true);
                return;
            }
            
            // Switch player
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            updateGameStatus();
        }

        // Check for win
        function checkWin() {
            for (let condition of winningConditions) {
                const [a, b, c] = condition;
                if (
                    gameBoard[a] && 
                    gameBoard[a] === gameBoard[b] && 
                    gameBoard[a] === gameBoard[c]
                ) {
                    // Highlight winning cells
                    highlightWinningCells([a, b, c]);
                    return true;
                }
            }
            return false;
        }

        // Highlight winning cells
        function highlightWinningCells(cells) {
            cells.forEach(index => {
                const cell = document.querySelector(`.cell[data-index="${index}"]`);
                cell.classList.add('winner');
            });
        }

        // Check for draw
        function checkDraw() {
            return gameBoard.every(cell => cell !== '');
        }

        // End the game
        function endGame(isDraw) {
            gameActive = false;
            
            if (isDraw) {
                gameStatus.textContent = "Game ended in a draw!";
                scores.draws++;
                drawScoreElement.textContent = scores.draws;
            } else {
                gameStatus.textContent = `Player ${currentPlayer} wins!`;
                gameStatus.classList.add('win');
                
                scores[currentPlayer]++;
                if (currentPlayer === 'X') {
                    xScoreElement.textContent = scores.X;
                } else {
                    oScoreElement.textContent = scores.O;
                }
            }
            
            // Save scores to localStorage
            saveScores();
        }

        // Update game status
        function updateGameStatus() {
            gameStatus.textContent = `${currentPlayer}'s Turn`;
            gameStatus.className = 'status';
            
            if (currentPlayer === 'X') {
                gameStatus.classList.add('x-turn');
            } else {
                gameStatus.classList.add('o-turn');
            }
        }

        // Reset the game (keep scores)
        function resetGame() {
            gameBoard = ['', '', '', '', '', '', '', '', ''];
            gameActive = true;
            currentPlayer = 'X';
            
            // Remove all cell content and classes
            document.querySelectorAll('.cell').forEach(cell => {
                cell.textContent = '';
                cell.className = 'cell';
            });
            
            updateGameStatus();
        }

        // Start a new game (reset scores)
        function newGame() {
            resetGame();
            scores = { X: 0, O: 0, draws: 0 };
            xScoreElement.textContent = '0';
            oScoreElement.textContent = '0';
            drawScoreElement.textContent = '0';
            
            // Clear localStorage
            localStorage.removeItem('ticTacToeScores');
        }

        // Save scores to localStorage
        function saveScores() {
            localStorage.setItem('ticTacToeScores', JSON.stringify(scores));
        }

        // Load scores from localStorage
        function loadScores() {
            const savedScores = localStorage.getItem('ticTacToeScores');
            if (savedScores) {
                scores = JSON.parse(savedScores);
                xScoreElement.textContent = scores.X;
                oScoreElement.textContent = scores.O;
                drawScoreElement.textContent = scores.draws;
            }
        }

        // Add event listeners
        resetButton.addEventListener('click', resetGame);
        newGameButton.addEventListener('click', newGame);

        // Initialize the game
        window.addEventListener('DOMContentLoaded', () => {
            initializeBoard();
            loadScores();
        });

        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'r' || e.key === 'R') {
                resetGame();
            } else if (e.key === 'n' || e.key === 'N') {
                newGame();
            }
        });