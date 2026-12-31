/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");
const cellSize = 20;
const gameSpeed = 200;
const columns = canvas.width / cellSize;
const rows = canvas.height / cellSize;
const scoreElement = document.getElementById("score");
const pointsPerFood = 10;
const totalCells = rows * columns;

const startX = canvas.width / 2;
const startY = canvas.height / 2;

const initialLength = 3;
const snake = [];
const gameTitle = document.getElementById("gameTitle");
const gameOverlay = document.querySelector("#gameOverlay");
const gameMessage = document.getElementById("gameMessage");
const finalScore = document.getElementById("finalScore");
const restartMessage = document.getElementById("restartMessage");

let directionX;
let directionY;
let canChangeDirection;
let foodX;
let foodY;
let gameInterval;
let gameOver;

let foodSize = cellSize;
let pulseDirection = -2;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const key = event.key.toLowerCase();

    if (gameOver) {
        if (key === "enter") {
            startGame();
        }
        return;
    }

    if (key.startsWith("arrow")) {
        event.preventDefault();
    }
    if (!canChangeDirection) return;

    if (['arrowright', 'd'].includes(key) && directionX === 0) {
        directionX = 1;
        directionY = 0;
    } else if (['arrowleft', 'a'].includes(key) && directionX === 0) {
        directionX = -1;
        directionY = 0;
    } else if (['arrowup', 'w'].includes(key) && directionY === 0) {
        directionX = 0;
        directionY = -1;
    } else if (['arrowdown', 's'].includes(key) && directionY === 0) {
        directionX = 0;
        directionY = 1;
    } else {
        return;
    }
    canChangeDirection = false;
}

function moveSnake() {
    const newHead = {
        x: snake[0].x + directionX * cellSize,
        y: snake[0].y + directionY * cellSize
    };


    const hitWall = checkWallCollision(newHead);
    if (hitWall || checkSelfCollision(newHead)) {
        clearInterval(gameInterval);
        gameOver = true;
        showGameOver(hitWall ? "You hit the wall." : "You hit yourself.");
        return;
    }

    snake.unshift(newHead);

    if (checkFoodCollision(newHead)) {
        updateScore();

        if (checkVictory()) {
            clearInterval(gameInterval);
            gameOver = true;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawSnake();
            showVictory();

            return;
        }
        generateFood();
    } else {
        snake.pop();
        pulseFood();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSnake();
    drawFood();

    canChangeDirection = true;
}

function drawSnake() {
    for (const segment of snake) {
        ctx.fillStyle = segment === snake[0] ? "lime" : "green";
        ctx.fillRect(segment.x, segment.y, cellSize - 1, cellSize - 1);
    }
}

function checkWallCollision(head) {
    return head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height;
}

function checkSelfCollision(head) {
    return snake.slice(0, -1).some(segment => segment.x === head.x && segment.y === head.y);
}

function generateFood() {
    foodSize = cellSize;
    pulseDirection = -2;
    do {
        foodX = Math.floor(Math.random() * columns) * cellSize;
        foodY = Math.floor(Math.random() * rows) * cellSize;
    } while (snake.some(segment => segment.x === foodX && segment.y === foodY));
}

function drawFood() {
    const offset = (cellSize - foodSize) / 2;

    ctx.fillStyle = "red";
    ctx.fillRect(foodX + offset, foodY + offset, foodSize, foodSize);
}

function checkFoodCollision(head) {
    return foodX === head.x && foodY === head.y;
}

function pulseFood() {
    foodSize += pulseDirection;

    if (foodSize <= 10 || foodSize >= cellSize) {
        pulseDirection *= -1;
    }
}

function getScore() {
    return (snake.length - initialLength) * pointsPerFood;
}

function updateScore() {
    scoreElement.textContent = getScore();
}

function hideGameOver() {
    gameOverlay.classList.add('hidden');
}

function showGameOver(reason) {
    gameTitle.classList.remove('victory');
    gameTitle.textContent = "GAME OVER!";
    gameMessage.textContent = reason;
    finalScore.textContent = "Score: " + getScore();
    gameOverlay.classList.remove('hidden');
}

function checkVictory() {
    return snake.length === totalCells;
}

function showVictory() {
    gameTitle.textContent = "YOU WIN!";
    gameTitle.classList.add('victory');
    gameOverlay.classList.remove('hidden');
    gameMessage.textContent = "You filled the entire board!";
    finalScore.textContent = "Score: " + getScore();
}

function startGame() {
    clearInterval(gameInterval);

    resetGame();
    hideGameOver();

    gameTitle.classList.remove("start", "victory");
    finalScore.classList.remove("hidden");
    restartMessage.textContent = "PRESS ENTER TO RESTART";

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    generateFood();
    drawFood();
    drawSnake();
    updateScore();

    gameInterval = setInterval(moveSnake, gameSpeed);
}

function resetGame() {
    snake.length = 0;
    for (let i = 0; i < initialLength; i++) {
        snake.push(
            { x: startX - cellSize * i, y: startY }
        );
    }
    directionX = 1;
    directionY = 0;
    canChangeDirection = true;
    gameOver = false;
}

function showStartScreen() {
    gameOver = true;

    gameTitle.textContent = "READY?";
    gameTitle.classList.add("start");

    gameMessage.textContent = "Use WASD or Arrow Keys";

    finalScore.classList.add("hidden");

    restartMessage.textContent = "PRESS ENTER TO PLAY";

    gameOverlay.classList.remove("hidden");
}

showStartScreen();
