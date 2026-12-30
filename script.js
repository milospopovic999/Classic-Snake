/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");
const cellSize = 20;
const gameSpeed = 200;


let snakeX = canvas.width / 2;
let snakeY = canvas.height / 2;
let directionX = 1;
let directionY = 0;
let canChangeDirection = true;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const key = event.key.toLowerCase();
    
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
    snakeX += directionX * cellSize;
    snakeY += directionY * cellSize;

    if (checkCollision()){
        clearInterval(gameInterval);
        alert("Game over");
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    canChangeDirection = true;
}

function drawSnake() {
    ctx.fillStyle = "lime";
    ctx.fillRect(snakeX, snakeY, cellSize, cellSize);
}

function checkCollision() {
    return snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height;
}

drawSnake();
const gameInterval = setInterval(moveSnake, gameSpeed);
