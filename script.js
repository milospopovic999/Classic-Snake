/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");
const cellSize = 20;
const gameSpeed = 200;

let snakeX = canvas.width / 2;
let snakeY = canvas.height / 2;


function moveSnake() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snakeX += cellSize;
    drawSnake();
}

function drawSnake() {
    ctx.fillStyle = "lime";
    ctx.fillRect(snakeX, snakeY, cellSize, cellSize);
}

drawSnake();
setInterval(moveSnake, gameSpeed);
